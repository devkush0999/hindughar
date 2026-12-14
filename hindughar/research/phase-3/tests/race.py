"""Run ONLY in a fresh, disposable hg_test_* database. Leaves synthetic fixtures."""
import os, subprocess, time
if not os.environ.get('PGDATABASE','').startswith('hg_test_'):
    raise SystemExit('Set PGDATABASE to a fresh hg_test_* database')
args=['psql','-XqAt','-v','ON_ERROR_STOP=1','-v','VERBOSITY=verbose']
prefix="SET search_path=hg,public; SET statement_timeout='10s'; "
def sql(q):
    return subprocess.check_output(args,input=prefix+q,text=True).strip()
def uid():
    return sql('SELECT gen_random_uuid()')
a,b,d,l,t,s,e= [uid() for _ in range(7)]
sql(f"""
INSERT INTO accounts(id,phone_key,phone_cipher) VALUES
('{a}',decode(repeat('03',32),'hex'),'x'),('{b}',decode(repeat('04',32),'hex'),'x');
INSERT INTO districts VALUES('{d}','fixture','UP','Demo');
INSERT INTO localities VALUES('{l}','{d}','Local');
INSERT INTO temples(id,district_id,locality_id,name,status) VALUES('{t}','{d}','{l}','Demo','active');
INSERT INTO spaces VALUES('{s}','{t}','Hall');
BEGIN;
INSERT INTO occurrences(id,temple_id) VALUES('{e}','{t}');
INSERT INTO revisions VALUES('{e}',1,'confirmed','Demo','Hall','music','2027-01-16',NULL,NULL,NULL,'office','{a}');
COMMIT;""")
def slot(start,end):
    i=uid()
    return f"""INSERT INTO invitations(id,host_id) VALUES('{i}','{a}');
    INSERT INTO invite_versions(invite_id,generation,space_id,booking_cipher,starts_at,ends_at,expires_at,state,reviewed_by)
    VALUES('{i}',1,'{s}','x','2027-01-16 {start}:00+05:30','2027-01-16 {end}:00+05:30','2027-01-18 00:00+05:30','confirmed','{b}');"""
def race(first,second,code):
    with subprocess.Popen(args,stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True) as p:
        p.stdin.write(prefix+"BEGIN; "+first+" SELECT 'ready';\n")
        p.stdin.flush()
        assert p.stdout.readline().strip()=='ready'
        with subprocess.Popen(args,stdin=subprocess.PIPE,stderr=subprocess.PIPE,text=True) as q:
            q.stdin.write(prefix+"BEGIN; "+second+" COMMIT;\n")
            q.stdin.flush()
            blocked=False
            for _ in range(40):
                if sql("SELECT EXISTS(SELECT FROM pg_stat_activity WHERE datname=current_database() AND wait_event_type='Lock')")=='t':
                    blocked=True
                    break
                time.sleep(.05)
            p.communicate('COMMIT;\n',timeout=12)
            _,err=q.communicate(timeout=12)
            assert blocked and p.returncode==0 and q.returncode!=0 and code in err,err
            print('Observed lock and expected conflict',code)
race(slot(16,17),slot(16,18),'23P01')
sql('BEGIN; '+slot(17,18)+' COMMIT;')
assert sql('SELECT count(*) FROM invite_versions')=='2'
def edit(reason):
    return f"INSERT INTO revisions VALUES('{e}',2,'changed','Demo','Hall','music','2027-01-16',NULL,NULL,'{reason}','office','{a}');"
race(edit('first'),edit('second'),'23505')
assert sql('SELECT reason FROM public_events')=='first'
assert sql('SELECT count(*) FROM outbox')=='2'
print('Adjacent slot, winning revision and outbox count verified')
