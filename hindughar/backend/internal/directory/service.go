package directory

import (
	"context"
	"errors"
	"regexp"
	"time"
)

var (
	ErrInvalidID = errors.New("invalid identifier")
	ErrNotFound  = errors.New("public record unavailable")
	eventID      = regexp.MustCompile(`^[A-Za-z0-9_-]{1,80}$`)
	templeID     = regexp.MustCompile(`(?i)^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$`)
)

type Event struct {
	PublicID      string     `json:"publicId"`
	TempleID      string     `json:"templeId"`
	TempleName    string     `json:"templeName"`
	Version       int32      `json:"version"`
	State         string     `json:"state"`
	Title         string     `json:"title"`
	Venue         string     `json:"venue"`
	Category      string     `json:"category"`
	LocalDay      string     `json:"localDay"`
	StartsAt      *time.Time `json:"startsAt,omitempty"`
	EndsAt        *time.Time `json:"endsAt,omitempty"`
	PreviousStart *time.Time `json:"previousStart,omitempty"`
	Reason        *string    `json:"reason,omitempty"`
	Source        string     `json:"source"`
	ConfirmedAt   time.Time  `json:"confirmedAt"`
	ShareURL      string     `json:"shareUrl"`
}

type Temple struct {
	ID         string     `json:"id"`
	Name       string     `json:"name"`
	DistrictID string     `json:"districtId"`
	LocalityID string     `json:"localityId"`
	Landmark   *string    `json:"landmark,omitempty"`
	CheckedAt  *time.Time `json:"checkedAt,omitempty"`
	Timings    *string    `json:"timings,omitempty"`
	Verified   bool       `json:"verified"`
}

type Repository interface {
	Event(context.Context, string) (Event, error)
	Temple(context.Context, string) (Temple, error)
}

type Service struct{ repo Repository }

func NewService(repo Repository) Service { return Service{repo: repo} }

func (s Service) Event(ctx context.Context, id string) (Event, error) {
	if !eventID.MatchString(id) {
		return Event{}, ErrInvalidID
	}
	event, err := s.repo.Event(ctx, id)
	if err != nil {
		return Event{}, err
	}
	event.ShareURL = "https://hindughar.com/e/" + event.PublicID
	if event.State == "cancelled" {
		// Keep prior time as history. Clients must never treat it as an active slot.
		event.StartsAt = nil
		event.EndsAt = nil
	}
	return event, nil
}

func (s Service) Temple(ctx context.Context, id string) (Temple, error) {
	if !templeID.MatchString(id) {
		return Temple{}, ErrInvalidID
	}
	return s.repo.Temple(ctx, id)
}
