package httpapi

import (
	"context"
	"crypto/rand"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"time"

	"hindughar.com/backend/internal/directory"
)

func New(service directory.Service, ping func(context.Context) error, logger *slog.Logger) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})
	mux.HandleFunc("GET /readyz", endpoint(func(ctx context.Context, _ *http.Request) (any, error) {
		return map[string]string{"status": "ready"}, ping(ctx)
	}, logger))
	mux.HandleFunc("GET /api/v1/public/events/{publicId}", endpoint(func(ctx context.Context, r *http.Request) (any, error) {
		return service.Event(ctx, r.PathValue("publicId"))
	}, logger))
	mux.HandleFunc("GET /api/v1/public/temples/{templeId}", endpoint(func(ctx context.Context, r *http.Request) (any, error) {
		return service.Temple(ctx, r.PathValue("templeId"))
	}, logger))
	return mux
}

func endpoint(read func(context.Context, *http.Request) (any, error), logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var random [16]byte
		rand.Read(random[:])
		random[6] = random[6]&0x0f | 0x40
		random[8] = random[8]&0x3f | 0x80
		requestID := fmt.Sprintf("%x-%x-%x-%x-%x", random[:4], random[4:6], random[6:8], random[8:10], random[10:])
		w.Header().Set("X-Request-ID", requestID)
		ctx, cancel := context.WithTimeout(r.Context(), 3*time.Second)
		defer cancel()
		value, err := read(ctx, r)
		if err == nil {
			writeJSON(w, http.StatusOK, value)
			return
		}
		status, code := http.StatusServiceUnavailable, "TEMPORARY_FAILURE"
		switch {
		case errors.Is(err, directory.ErrInvalidID):
			status, code = http.StatusUnprocessableEntity, "VALIDATION_FAILED"
		case errors.Is(err, directory.ErrNotFound):
			status, code = http.StatusNotFound, "UNAVAILABLE"
		default:
			logger.Warn("public read failed", "request_id", requestID, "error_type", fmt.Sprintf("%T", err))
		}
		writeJSON(w, status, map[string]string{"code": code, "message": "Request could not be completed", "requestId": requestID})
	}
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(value)
}
