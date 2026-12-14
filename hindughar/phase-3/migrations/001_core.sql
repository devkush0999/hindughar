BEGIN;
CREATE EXTENSION IF NOT EXISTS btree_gist WITH SCHEMA public;
CREATE SCHEMA hg;
SET LOCAL search_path=hg,public;
CREATE DOMAIN label AS text CHECK (btrim(VALUE) <> '' AND char_length(VALUE)<=512);
CREATE DOMAIN digest32 AS bytea CHECK (octet_length(VALUE)=32);
CREATE TABLE accounts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), phone_key digest32 UNIQUE, phone_cipher bytea,
 state text NOT NULL DEFAULT 'active' CHECK(state IN ('active','restricted','closed')),
 created_at timestamptz NOT NULL DEFAULT now(),
 CHECK ((state='closed' AND phone_key IS NULL AND phone_cipher IS NULL) OR
 (state<>'closed' AND phone_key IS NOT NULL AND phone_cipher IS NOT NULL))
);
CREATE TABLE staff (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), subject label UNIQUE NOT NULL,
 active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE challenges (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), phone_key digest32 NOT NULL, purpose label NOT NULL,
 verifier digest32 NOT NULL, sent_at timestamptz NOT NULL DEFAULT now(), expires_at timestamptz NOT NULL,
 failures smallint NOT NULL DEFAULT 0 CHECK(failures BETWEEN 0 AND 5), closed_at timestamptz,
 CHECK(expires_at>sent_at)
);
CREATE UNIQUE INDEX challenge_open ON challenges(phone_key,purpose) WHERE closed_at IS NULL;
CREATE INDEX challenge_rate ON challenges(phone_key,sent_at DESC);
CREATE TABLE sessions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), account_id uuid REFERENCES accounts, staff_id uuid REFERENCES staff,
 secret_digest digest32 UNIQUE NOT NULL, verified_at timestamptz NOT NULL, expires_at timestamptz NOT NULL,
 revoked_at timestamptz, CHECK(num_nonnulls(account_id,staff_id)=1 AND expires_at>verified_at)
);
CREATE INDEX session_account ON sessions(account_id) WHERE revoked_at IS NULL;
CREATE INDEX session_staff ON sessions(staff_id) WHERE revoked_at IS NULL;
CREATE TABLE districts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug label UNIQUE NOT NULL, state_name label NOT NULL, name label NOT NULL
);
CREATE TABLE localities (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), district_id uuid NOT NULL REFERENCES districts, name label NOT NULL,
 UNIQUE(district_id,id)
);
CREATE TABLE temples (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), district_id uuid NOT NULL REFERENCES districts, locality_id uuid NOT NULL,
 name label NOT NULL, landmark label, status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','frozen','hidden','merged')),
 canonical_id uuid REFERENCES temples, checked_at timestamptz, timings jsonb,
 FOREIGN KEY(district_id,locality_id) REFERENCES localities(district_id,id),
 CHECK ((status='merged')=(canonical_id IS NOT NULL) AND canonical_id IS DISTINCT FROM id)
);
CREATE INDEX temple_scope ON temples(district_id,locality_id,status);
CREATE TABLE aliases (
 temple_id uuid REFERENCES temples, normalized label, PRIMARY KEY(temple_id,normalized)
);
CREATE INDEX alias_prefix ON aliases(normalized text_pattern_ops,temple_id);
CREATE TABLE staff_scopes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), staff_id uuid NOT NULL REFERENCES staff,
 district_id uuid NOT NULL REFERENCES districts, role text NOT NULL CHECK(role IN ('reviewer','admin','analyst','auditor')),
 expires_at timestamptz NOT NULL, revoked_at timestamptz
);
CREATE UNIQUE INDEX staff_current ON staff_scopes(staff_id,district_id,role) WHERE revoked_at IS NULL;
CREATE TABLE claims (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), temple_id uuid NOT NULL REFERENCES temples, applicant uuid NOT NULL REFERENCES accounts,
 backup uuid NOT NULL REFERENCES accounts, trust_name label NOT NULL, proof_ref label NOT NULL,
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','returned','approved','rejected','frozen')),
 reviewer uuid REFERENCES staff, callback_at timestamptz, recheck_at timestamptz, reason label,
 CHECK(applicant<>backup), CHECK(status<>'approved' OR
 (reviewer IS NOT NULL AND callback_at IS NOT NULL AND recheck_at IS NOT NULL AND recheck_at>callback_at)),
 UNIQUE(id,temple_id)
);
CREATE INDEX claim_queue ON claims(status,temple_id);
CREATE TABLE assignments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), account_id uuid NOT NULL REFERENCES accounts, temple_id uuid NOT NULL REFERENCES temples,
 claim_id uuid NOT NULL, role text NOT NULL CHECK(role IN ('owner','editor','publisher','venue')),
 accepted_at timestamptz, expires_at timestamptz NOT NULL, revoked_at timestamptz,
 FOREIGN KEY(claim_id,temple_id) REFERENCES claims(id,temple_id), CHECK(expires_at>accepted_at)
);
CREATE UNIQUE INDEX assignment_current ON assignments(temple_id,account_id,role) WHERE revoked_at IS NULL;
CREATE INDEX actor_scope ON assignments(account_id,temple_id);
CREATE TABLE cases (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), district_id uuid REFERENCES districts,
 kind text NOT NULL CHECK(kind IN ('report','suggestion','support','privacy','duplicate','removal','safety')),
 subject_ref uuid, observed_version int, details_cipher bytea, applicant uuid REFERENCES accounts,
 owner_id uuid REFERENCES staff, second_reviewer uuid REFERENCES staff, resolution label,
 state text NOT NULL DEFAULT 'received' CHECK(state IN ('received','assigned','escalated','resolved','dismissed')),
 created_at timestamptz NOT NULL DEFAULT now(), CHECK(owner_id<>second_reviewer),
 CHECK(state NOT IN ('resolved','dismissed') OR resolution IS NOT NULL),
 CHECK(kind<>'duplicate' OR state<>'resolved' OR (owner_id IS NOT NULL AND second_reviewer IS NOT NULL))
);
CREATE INDEX case_queue ON cases(district_id,state,created_at);
CREATE TABLE audit (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, actor_ref uuid NOT NULL, scope_ref uuid NOT NULL,
 action label NOT NULL, subject_ref uuid NOT NULL, reason_code label NOT NULL, safe_diff jsonb,
 recorded_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
CREATE INDEX audit_subject ON audit(subject_ref,recorded_at DESC);
CREATE FUNCTION immutable_row() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'append-only %',TG_TABLE_NAME USING ERRCODE='55000'; END $$;
CREATE TRIGGER audit_append BEFORE UPDATE OR DELETE ON audit FOR EACH ROW EXECUTE FUNCTION immutable_row();
CREATE TABLE receipts (
 principal_key digest32, scope_key label, action label, request_key uuid, payload_key digest32 NOT NULL,
 result_id uuid NOT NULL, result_version int, expires_at timestamptz NOT NULL,
 PRIMARY KEY(principal_key,scope_key,action,request_key)
);
CREATE INDEX receipt_cleanup ON receipts(expires_at);
COMMIT;
