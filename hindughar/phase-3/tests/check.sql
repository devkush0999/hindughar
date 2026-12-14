\set ON_ERROR_STOP on
SET search_path=hg,public;
BEGIN;
DO $$
DECLARE a uuid:=gen_random_uuid(); d uuid:=gen_random_uuid(); l uuid:=gen_random_uuid(); t uuid:=gen_random_uuid();
 e uuid:=gen_random_uuid(); i uuid:=gen_random_uuid(); s uuid:=gen_random_uuid(); g uuid:=gen_random_uuid(); x uuid:=gen_random_uuid();
BEGIN
 INSERT INTO accounts(id,phone_key,phone_cipher) VALUES(a,decode(repeat('01',32),'hex'),'x');
 INSERT INTO districts VALUES(d,'test-district','UP','Test');
 INSERT INTO localities VALUES(l,d,'Example');
 INSERT INTO temples(id,district_id,locality_id,name,status) VALUES(t,d,l,'Temple','active');
 INSERT INTO occurrences(id,temple_id) VALUES(e,t);
 INSERT INTO revisions VALUES(e,1,'confirmed','Event','Hall','music','2027-01-16','2027-01-16 18:00+05:30',NULL,NULL,'office',a);
 INSERT INTO revisions VALUES(e,2,'changed','Event','Hall','music','2027-01-16','2027-01-16 17:00+05:30',NULL,'earlier','office',a);
 IF (SELECT count(*) FROM public_events WHERE version=2 AND starts_at='2027-01-16 17:00+05:30')<>1 THEN RAISE EXCEPTION 'public correction'; END IF;
 BEGIN
 INSERT INTO revisions VALUES(e,3,'changed','Event','Hall','music','2027-01-16','2027-01-17 00:01+05:30',NULL,'day','office',a);
 RAISE EXCEPTION 'bad day allowed'; EXCEPTION WHEN check_violation THEN NULL; END;
 INSERT INTO revisions VALUES(e,3,'cancelled','Event','Hall','music','2027-01-16',NULL,NULL,'rain','office',a);
 BEGIN
 INSERT INTO revisions VALUES(e,4,'changed','Event','Hall','music','2027-01-17',NULL,NULL,'again','office',a);
 RAISE EXCEPTION 'cancelled revived'; EXCEPTION WHEN check_violation THEN NULL; END;
 IF (SELECT count(*) FROM outbox WHERE occurrence_id=e)<>3 THEN RAISE EXCEPTION 'outbox'; END IF;
 UPDATE occurrences SET withheld_at=now() WHERE id=e;
 IF EXISTS(SELECT FROM public_events WHERE temple_id=t) THEN RAISE EXCEPTION 'withheld exposed'; END IF;
 BEGIN UPDATE revisions SET title='wrong' WHERE occurrence_id=e; RAISE EXCEPTION 'mutated'; EXCEPTION WHEN sqlstate '55000' THEN NULL; END;
 INSERT INTO spaces VALUES(s,t,'Hall');
 INSERT INTO invitations(id,host_id) VALUES(i,a);
 INSERT INTO invite_versions(invite_id,generation,space_id,starts_at,expires_at) VALUES(i,1,s,now(),now()+interval '1 day');
 BEGIN INSERT INTO guests(invite_id,generation,account_id,reply,replied_at) VALUES(i,1,a,true,now());
 RAISE EXCEPTION 'unapproved reply'; EXCEPTION WHEN check_violation THEN NULL; END;
 INSERT INTO installations(id,secret_digest) VALUES(x,decode(repeat('02',32),'hex'));
 INSERT INTO deliveries(installation_id,kind,occurrence_id,version,due_at,expires_at) VALUES(x,'change',e,3,now(),now()+interval '1 hour');
 BEGIN INSERT INTO deliveries(installation_id,kind,occurrence_id,version,due_at,expires_at) VALUES(x,'change',e,3,now(),now()+interval '1 hour');
 RAISE EXCEPTION 'duplicate'; EXCEPTION WHEN unique_violation THEN NULL; END;
 BEGIN INSERT INTO saves VALUES(x,e,2,now()); RAISE EXCEPTION 'bad lead'; EXCEPTION WHEN check_violation THEN NULL; END;
END $$;
SET CONSTRAINTS ALL IMMEDIATE;
ROLLBACK;
\echo Constraint checks passed

