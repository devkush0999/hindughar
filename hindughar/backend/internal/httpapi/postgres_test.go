package httpapi_test

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"log/slog"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"hindughar.com/backend/internal/directory"
	"hindughar.com/backend/internal/httpapi"
)

type missingRepository struct{}

func (missingRepository) Event(context.Context, string) (directory.Event, error) {
	return directory.Event{}, directory.ErrNotFound
}

func (missingRepository) Temple(context.Context, string) (directory.Temple, error) {
	return directory.Temple{}, directory.ErrNotFound
}

func TestErrorContract(t *testing.T) {
	api := httpapi.New(directory.NewService(missingRepository{}), func(context.Context) error {
		return errors.New("database secret")
	}, slog.New(slog.NewTextHandler(io.Discard, nil)))
	for _, tc := range []struct {
		path   string
		status int
		code   string
	}{
		{"/api/v1/public/temples/bad", 422, "VALIDATION_FAILED"},
		{"/api/v1/public/events/A100", 404, "UNAVAILABLE"},
		{"/readyz", 503, "TEMPORARY_FAILURE"},
	} {
		w := httptest.NewRecorder()
		api.ServeHTTP(w, httptest.NewRequest("GET", tc.path, nil))
		var body map[string]string
		if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
			t.Fatal(err)
		}
		if w.Code != tc.status || body["code"] != tc.code || body["requestId"] == "" ||
			body["requestId"] != w.Header().Get("X-Request-ID") || w.Header().Get("Cache-Control") != "no-store" ||
			strings.Contains(w.Body.String(), "database secret") {
			t.Fatalf("%s returned %d %s", tc.path, w.Code, w.Body.String())
		}
	}
}

func TestPublicReadsOnMigratedPostgres(t *testing.T) {
	dsn := os.Getenv("HG_TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("set HG_TEST_DATABASE_URL to a disposable migrated database")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	pool, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer pool.Close()
	run := func(sql string) {
		t.Helper()
		if _, err := pool.Exec(ctx, sql); err != nil {
			t.Fatal(err)
		}
	}
	run(`
		BEGIN;
		INSERT INTO hg.districts VALUES ('00000000-0000-4000-8000-000000000201','test-ayodhya','UP','Ayodhya');
		INSERT INTO hg.localities VALUES ('00000000-0000-4000-8000-000000000202','00000000-0000-4000-8000-000000000201','Ghat');
		INSERT INTO hg.temples(id,district_id,locality_id,name,status,checked_at,timings)
		VALUES ('00000000-0000-4000-8000-000000000203','00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000202','मंदिर','active',now(),'"06:30"');
		INSERT INTO hg.accounts(id,phone_key,phone_cipher)
		VALUES ('00000000-0000-4000-8000-000000000204',decode(repeat('e1',32),'hex'),'fixture');
		INSERT INTO hg.occurrences(id,public_id,temple_id)
		VALUES ('00000000-0000-4000-8000-000000000205','TEST-EVENT-1','00000000-0000-4000-8000-000000000203');
		INSERT INTO hg.revisions(occurrence_id,version,state,title,venue,category,local_day,starts_at,reason,source,publisher)
		VALUES ('00000000-0000-4000-8000-000000000205',1,'confirmed','भजन','प्रांगण','music','2027-01-16','2027-01-16T18:00:00+05:30',NULL,'Committee','00000000-0000-4000-8000-000000000204'),
		('00000000-0000-4000-8000-000000000205',2,'changed','भजन','प्रांगण','music','2027-01-16','2027-01-16T17:00:00+05:30','Updated','Committee','00000000-0000-4000-8000-000000000204');
		COMMIT;
	`)
	api := httpapi.New(directory.NewService(directory.Postgres{Pool: pool}), pool.Ping, slog.Default())
	read := func(path string, status int, target any) {
		t.Helper()
		w := httptest.NewRecorder()
		api.ServeHTTP(w, httptest.NewRequest("GET", path, nil))
		if w.Code != status {
			t.Fatalf("%s returned %d: %s", path, w.Code, w.Body.String())
		}
		if target != nil {
			if err := json.Unmarshal(w.Body.Bytes(), target); err != nil {
				t.Fatal(err)
			}
		}
	}
	const eventPath = "/api/v1/public/events/TEST-EVENT-1"
	const templePath = "/api/v1/public/temples/00000000-0000-4000-8000-000000000203"
	var event directory.Event
	read(eventPath, 200, &event)
	if event.Version != 2 || event.LocalDay != "2027-01-16" || event.PreviousStart == nil || event.StartsAt == nil ||
		event.PreviousStart.Sub(*event.StartsAt) != time.Hour || event.ShareURL != "https://hindughar.com/e/TEST-EVENT-1" {
		t.Fatalf("incorrect current revision: %+v", event)
	}
	var temple directory.Temple
	read(templePath, 200, &temple)
	if temple.Verified || temple.Timings == nil || *temple.Timings != "06:30" {
		t.Fatalf("incorrect temple response: %+v", temple)
	}
	run(`INSERT INTO hg.revisions(occurrence_id,version,state,title,venue,category,local_day,starts_at,reason,source,publisher)
		VALUES ('00000000-0000-4000-8000-000000000205',3,'cancelled','भजन','प्रांगण','music','2027-01-16','2027-01-16T17:00:00+05:30','Rain','Committee','00000000-0000-4000-8000-000000000204')`)
	event = directory.Event{}
	read(eventPath, 200, &event)
	if event.State != "cancelled" || event.StartsAt != nil || event.PreviousStart == nil {
		t.Fatalf("incorrect cancellation: %+v", event)
	}
	run(`UPDATE hg.temples SET status='hidden' WHERE id='00000000-0000-4000-8000-000000000203'`)
	read(templePath, 404, nil)
	read(eventPath, 404, nil)
	run(`UPDATE hg.temples SET status='active' WHERE id='00000000-0000-4000-8000-000000000203';
		UPDATE hg.occurrences SET withheld_at=now() WHERE public_id='TEST-EVENT-1'`)
	read(eventPath, 404, nil)
}
