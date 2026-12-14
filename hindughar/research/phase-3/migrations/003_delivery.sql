BEGIN;
SET LOCAL search_path=hg,public;
CREATE TABLE installations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), secret_digest digest32 NOT NULL UNIQUE,
 endpoint_cipher bytea, endpoint_key digest32 UNIQUE, muted boolean NOT NULL DEFAULT false, disabled_at timestamptz,
 CHECK((endpoint_key IS NULL)=(endpoint_cipher IS NULL))
);
CREATE TABLE follows (
 installation_id uuid REFERENCES installations, temple_id uuid REFERENCES temples,
 mode text NOT NULL CHECK(mode IN ('silent','changes','digest')), effective_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(installation_id,temple_id)
);
CREATE INDEX follow_fanout ON follows(temple_id,installation_id) WHERE mode<>'silent';
CREATE TABLE saves (
 installation_id uuid REFERENCES installations, occurrence_id uuid REFERENCES occurrences,
 lead_hours smallint CHECK(lead_hours IN (1,24,48)), trigger_at timestamptz,
 generation uuid NOT NULL DEFAULT gen_random_uuid(), effective_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(installation_id,occurrence_id), CHECK((lead_hours IS NULL)=(trigger_at IS NULL))
);
CREATE INDEX save_fanout ON saves(occurrence_id,installation_id) WHERE lead_hours IS NOT NULL;
CREATE INDEX reminder_due ON saves(trigger_at) WHERE trigger_at IS NOT NULL;
CREATE TABLE outbox (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 occurrence_id uuid NOT NULL, version int NOT NULL, cursor_id uuid,
 available_at timestamptz NOT NULL DEFAULT now(), lease_token uuid, lease_until timestamptz,
 attempts int NOT NULL DEFAULT 0 CHECK(attempts>=0), finished_at timestamptz, failed_at timestamptz,
 FOREIGN KEY(occurrence_id,version) REFERENCES revisions, UNIQUE(occurrence_id,version),
 CHECK((lease_token IS NULL)=(lease_until IS NULL)), CHECK(num_nonnulls(finished_at,failed_at)<=1)
);
CREATE INDEX change_ready ON outbox(available_at,id) WHERE finished_at IS NULL AND failed_at IS NULL;
CREATE FUNCTION queue_revision() RETURNS trigger LANGUAGE plpgsql SET search_path=pg_catalog,hg AS $$
BEGIN INSERT INTO outbox(occurrence_id,version) VALUES(NEW.occurrence_id,NEW.version); RETURN NEW; END $$;
CREATE TRIGGER queue_change AFTER INSERT ON revisions FOR EACH ROW EXECUTE FUNCTION queue_revision();
CREATE TABLE deliveries (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, installation_id uuid NOT NULL REFERENCES installations,
 kind text NOT NULL CHECK(kind IN ('change','reminder','digest')), occurrence_id uuid, version int,
 schedule_generation uuid, digest_day date, due_at timestamptz NOT NULL, expires_at timestamptz NOT NULL,
 state text NOT NULL DEFAULT 'ready' CHECK(state IN ('ready','leased','accepted','discarded','failed')),
 lease_token uuid, lease_until timestamptz, attempts int NOT NULL DEFAULT 0 CHECK(attempts>=0),
 read_at timestamptz, FOREIGN KEY(occurrence_id,version) REFERENCES revisions MATCH FULL,
 CHECK(expires_at>due_at), CHECK((state='leased')=(lease_token IS NOT NULL) AND (lease_token IS NULL)=(lease_until IS NULL)),
 CHECK((kind='digest')=(digest_day IS NOT NULL) AND (kind='digest')=(occurrence_id IS NULL)
 AND (kind='reminder')=(schedule_generation IS NOT NULL)),
 UNIQUE NULLS NOT DISTINCT(installation_id,kind,occurrence_id,version,schedule_generation,digest_day)
);
CREATE INDEX delivery_ready ON deliveries(due_at,id) WHERE state='ready';
CREATE INDEX delivery_recovery ON deliveries(lease_until) WHERE state='leased';
CREATE INDEX inbox ON deliveries(installation_id,due_at DESC);
CREATE TABLE delivery_attempts (
 delivery_id bigint REFERENCES deliveries, attempt int CHECK(attempt>0), result_code label NOT NULL,
 attempted_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(delivery_id,attempt)
);
CREATE TABLE panel (
 household_key digest32 PRIMARY KEY, temple_id uuid NOT NULL REFERENCES temples,
 enrolled_on date NOT NULL, withdrawn_on date, CHECK(withdrawn_on>=enrolled_on)
);
CREATE TABLE observations (
 household_key digest32 REFERENCES panel, occurrence_ref uuid, phase text CHECK(phase IN ('baseline','pilot')),
 local_day date NOT NULL, cutoff timestamptz NOT NULL, timely boolean, acted boolean, comparable boolean NOT NULL,
 PRIMARY KEY(household_key,occurrence_ref,phase)
);
CREATE TABLE weekly_metrics (
 temple_id uuid REFERENCES temples, week_start date, actual int, listed int, corrections int,
 privacy_incidents int, festival boolean, PRIMARY KEY(temple_id,week_start),
 CHECK(actual>=0 AND listed>=0 AND corrections>=0 AND privacy_incidents>=0),
 CHECK(listed IS NULL OR (actual IS NOT NULL AND listed<=actual))
);
COMMIT;
