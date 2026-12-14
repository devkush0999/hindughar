BEGIN;
SET LOCAL search_path=hg,public;
CREATE TABLE drafts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), temple_id uuid NOT NULL REFERENCES temples, author uuid NOT NULL REFERENCES accounts,
 version int NOT NULL DEFAULT 1 CHECK(version>0), body jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE occurrences (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), public_id label NOT NULL UNIQUE DEFAULT gen_random_uuid()::text,
 temple_id uuid NOT NULL REFERENCES temples, draft_id uuid UNIQUE REFERENCES drafts,
 current_version int NOT NULL DEFAULT 1 CHECK(current_version>0), withheld_at timestamptz,
 UNIQUE(id,temple_id)
);
CREATE INDEX occurrence_temple ON occurrences(temple_id,id);
CREATE TABLE revisions (
 occurrence_id uuid REFERENCES occurrences, version int CHECK(version>0),
 state text NOT NULL CHECK(state IN ('confirmed','changed','cancelled')),
 title label NOT NULL, venue label NOT NULL, category label NOT NULL, local_day date NOT NULL,
 starts_at timestamptz, ends_at timestamptz, reason label, source label NOT NULL,
 publisher uuid NOT NULL REFERENCES accounts, confirmed_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(occurrence_id,version),
 CHECK((version=1 AND state='confirmed') OR (version>1 AND state<>'confirmed' AND reason IS NOT NULL)),
 CHECK(starts_at IS NULL OR (starts_at AT TIME ZONE 'Asia/Kolkata')::date=local_day),
 CHECK(ends_at IS NULL OR (starts_at IS NOT NULL AND ends_at>starts_at))
);
ALTER TABLE occurrences ADD FOREIGN KEY(id,current_version) REFERENCES revisions(occurrence_id,version) DEFERRABLE INITIALLY DEFERRED;
CREATE INDEX revision_calendar ON revisions(local_day,starts_at,occurrence_id);
CREATE INDEX revision_future ON revisions(starts_at,occurrence_id) WHERE starts_at IS NOT NULL AND state<>'cancelled';
CREATE FUNCTION advance_revision() RETURNS trigger LANGUAGE plpgsql SET search_path=pg_catalog,hg AS $$
DECLARE v int;
BEGIN
 SELECT current_version INTO STRICT v FROM occurrences WHERE id=NEW.occurrence_id FOR UPDATE;
 IF NEW.version=1 THEN RETURN NEW; END IF;
 IF NEW.version<>v+1 OR NOT EXISTS(SELECT 1 FROM revisions WHERE occurrence_id=NEW.occurrence_id AND version=v AND state<>'cancelled')
 THEN RAISE EXCEPTION 'stale or terminal revision' USING ERRCODE='23514'; END IF;
 UPDATE occurrences SET current_version=NEW.version WHERE id=NEW.occurrence_id;
 RETURN NEW;
END $$;
CREATE TRIGGER advance AFTER INSERT ON revisions FOR EACH ROW EXECUTE FUNCTION advance_revision();
CREATE TRIGGER revision_append BEFORE UPDATE OR DELETE ON revisions FOR EACH ROW EXECUTE FUNCTION immutable_row();
CREATE FUNCTION guard_pointer() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
 IF TG_OP='INSERT' THEN
  IF NEW.current_version<>1 THEN RAISE EXCEPTION 'initial version must be 1'; END IF;
 ELSIF NEW.id<>OLD.id OR NEW.public_id<>OLD.public_id OR NEW.temple_id<>OLD.temple_id OR
 (NEW.current_version<>OLD.current_version AND (pg_trigger_depth()<2 OR NEW.current_version<>OLD.current_version+1))
 THEN RAISE EXCEPTION 'immutable identity or pointer'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER pointer_guard BEFORE INSERT OR UPDATE ON occurrences FOR EACH ROW EXECUTE FUNCTION guard_pointer();
CREATE VIEW public_events AS
 SELECT o.public_id,o.temple_id,t.district_id,t.locality_id,t.name AS temple_name,r.version,r.state,
 r.title,r.venue,r.category,r.local_day,r.starts_at,r.ends_at,r.reason,r.source,r.confirmed_at
 FROM occurrences o JOIN temples t ON t.id=o.temple_id JOIN revisions r ON (r.occurrence_id,r.version)=(o.id,o.current_version)
 WHERE o.withheld_at IS NULL AND t.status IN ('active','frozen');
CREATE TABLE spaces (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), temple_id uuid NOT NULL REFERENCES temples, name label NOT NULL,
 UNIQUE(temple_id,name)
);
CREATE TABLE invitations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), host_id uuid NOT NULL REFERENCES accounts,
 generation int NOT NULL DEFAULT 1 CHECK(generation>0), closed_at timestamptz
);
CREATE TABLE invite_versions (
 invite_id uuid REFERENCES invitations, generation int CHECK(generation>0), space_id uuid NOT NULL REFERENCES spaces,
 mode text NOT NULL DEFAULT 'private' CHECK(mode IN ('private','link','public','venue')),
 content_cipher bytea, booking_cipher bytea, starts_at timestamptz NOT NULL, ends_at timestamptz,
 expires_at timestamptz NOT NULL, consent_at timestamptz, link_digest digest32 UNIQUE,
 occurrence_id uuid UNIQUE REFERENCES occurrences, state text NOT NULL DEFAULT 'draft'
 CHECK(state IN ('draft','submitted','returned','confirmed','live','revoked','expired')),
 reviewed_by uuid REFERENCES accounts, closed_at timestamptz, purged_at timestamptz,
 PRIMARY KEY(invite_id,generation), CHECK(ends_at>starts_at),
 CHECK(expires_at>coalesce(ends_at,starts_at)),
 CHECK(occurrence_id IS NULL OR mode='public'),
 CHECK(link_digest IS NULL OR (mode IN ('private','link') AND state='live')),
 CHECK(state NOT IN ('confirmed','live') OR (reviewed_by IS NOT NULL AND ends_at IS NOT NULL)),
 CHECK(state<>'live' OR (mode<>'venue' AND
 (mode='private' OR consent_at IS NOT NULL) AND
 (occurrence_id IS NOT NULL OR link_digest IS NOT NULL))),
 CHECK(state NOT IN ('submitted','confirmed','live') OR booking_cipher IS NOT NULL),
 CHECK((state IN ('revoked','expired'))=(closed_at IS NOT NULL)),
 EXCLUDE USING gist (space_id WITH =, tstzrange(starts_at,ends_at,'[)') WITH &&)
 WHERE (state IN ('confirmed','live'))
);
ALTER TABLE invitations ADD FOREIGN KEY(id,generation) REFERENCES invite_versions(invite_id,generation) DEFERRABLE INITIALLY DEFERRED;
CREATE UNIQUE INDEX one_open_invite ON invite_versions(invite_id) WHERE closed_at IS NULL;
CREATE INDEX invite_expiry ON invite_versions(expires_at) WHERE closed_at IS NULL;
CREATE INDEX host_invites ON invitations(host_id);
CREATE TABLE guests (
 invite_id uuid, generation int, account_id uuid REFERENCES accounts, name_cipher bytea,
 decision text NOT NULL DEFAULT 'pending' CHECK(decision IN ('pending','approved','denied','revoked')),
 reply boolean, decided_at timestamptz, replied_at timestamptz,
 PRIMARY KEY(invite_id,generation,account_id),
 FOREIGN KEY(invite_id,generation) REFERENCES invite_versions,
 CHECK((decision='pending')=(decided_at IS NULL)), CHECK(reply IS NULL OR decision='approved'),
 CHECK((reply IS NULL)=(replied_at IS NULL))
);
CREATE INDEX guest_account ON guests(account_id);
CREATE TABLE media (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), temple_id uuid NOT NULL REFERENCES temples, object_key label NOT NULL UNIQUE,
 rights_ref label NOT NULL, approved_at timestamptz, expires_at timestamptz, withdrawn_at timestamptz
);
COMMIT;
