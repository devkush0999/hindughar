WITH fields AS (
SELECT c.relname AS relation, a.attname AS col, a.attnum AS pos,
 format_type(a.atttypid,a.atttypmod) AS datatype,
 CASE WHEN a.attnotnull THEN 'required' ELSE 'optional' END AS presence,
 CASE WHEN a.attidentity<>'' THEN 'identity' ELSE pg_get_expr(ad.adbin,ad.adrelid) END AS initial,
 (SELECT string_agg(pg_get_constraintdef(k.oid), ' / ' ORDER BY k.conname)
 FROM pg_constraint k WHERE k.conrelid=c.oid AND a.attnum=ANY(k.conkey) AND k.contype IN ('p','f','u')) AS keys
FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
JOIN pg_attribute a ON a.attrelid=c.oid AND a.attnum>0 AND NOT a.attisdropped
LEFT JOIN pg_attrdef ad ON ad.adrelid=c.oid AND ad.adnum=a.attnum
WHERE n.nspname='hg' AND c.relkind='r')
SELECT relation,pos,col,datatype,presence,initial,keys FROM fields ORDER BY relation,pos;
