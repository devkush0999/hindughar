package directory

import (
	"context"
	"errors"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Postgres struct{ Pool *pgxpool.Pool }

func (p Postgres) Event(ctx context.Context, id string) (Event, error) {
	const query = `
		SELECT e.public_id, e.temple_id::text, e.temple_name, e.version, e.state,
		       e.title, e.venue, e.category, to_char(e.local_day, 'YYYY-MM-DD'),
		       e.starts_at, e.ends_at, prev.starts_at, e.reason, e.source, e.confirmed_at
		FROM hg.public_events e
		JOIN hg.occurrences o ON o.public_id = e.public_id
		LEFT JOIN hg.revisions prev ON prev.occurrence_id = o.id AND prev.version = e.version - 1
		WHERE e.public_id = $1`
	var e Event
	err := p.Pool.QueryRow(ctx, query, id).Scan(
		&e.PublicID, &e.TempleID, &e.TempleName, &e.Version, &e.State, &e.Title, &e.Venue,
		&e.Category, &e.LocalDay, &e.StartsAt, &e.EndsAt, &e.PreviousStart, &e.Reason, &e.Source, &e.ConfirmedAt,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return Event{}, ErrNotFound
	}
	return e, err
}

func (p Postgres) Temple(ctx context.Context, id string) (Temple, error) {
	const query = `
		SELECT t.id::text, t.name, t.district_id::text, t.locality_id::text, t.landmark,
		       t.checked_at,
		       CASE WHEN jsonb_typeof(t.timings) = 'string' AND t.checked_at IS NOT NULL
		             AND char_length(t.timings #>> '{}') BETWEEN 1 AND 500
		            THEN t.timings #>> '{}' END,
		       t.status = 'active' AND EXISTS (
		         SELECT 1 FROM hg.claims c
		         WHERE c.temple_id = t.id AND c.status = 'approved' AND c.recheck_at > now()
		       )
		FROM hg.temples t
		WHERE t.id = $1::uuid AND t.status IN ('active', 'frozen')`
	var t Temple
	err := p.Pool.QueryRow(ctx, query, id).Scan(
		&t.ID, &t.Name, &t.DistrictID, &t.LocalityID, &t.Landmark, &t.CheckedAt, &t.Timings, &t.Verified,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return Temple{}, ErrNotFound
	}
	return t, err
}
