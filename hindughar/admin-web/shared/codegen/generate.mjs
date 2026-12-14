import { readFile, writeFile } from 'node:fs/promises';
import openapiTS, { astToString } from 'openapi-typescript';

const source = new URL('../../../research/phase-4/openapi.json', import.meta.url);
const spec = JSON.parse(await readFile(source, 'utf8'));
const routes = {};
for (const [path, methods] of Object.entries(spec.paths)) {
  for (const [method, op] of Object.entries(methods)) {
    if (!op.operationId || routes[op.operationId]) throw new Error('Missing or duplicate operation ID');
    routes[op.operationId] = {
      method: method.toUpperCase(), path, actor: op['x-actor'],
      staff: path.startsWith('/staff/'),
    };
  }
}
const banner = '// Generated from research/phase-4/openapi.json by npm run api:generate.\n';
const files = {
  'schema.ts': astToString(await openapiTS(spec, { alphabetize: true })),
  'routes.ts': 'export const routes = ' + JSON.stringify(routes, null, 2) + ' as const;\n',
};
for (const [file, content] of Object.entries(files)) {
  const target = new URL('../types/src/' + file, import.meta.url);
  const generated = (banner + content).replace(/[ \t]+$/gm,'');
  if (process.argv.includes('--check')) {
    if (await readFile(target, 'utf8') !== generated) throw new Error('Run npm run api:generate');
  } else {
    await writeFile(target, generated);
  }
}
console.log(Object.keys(routes).length, 'OpenAPI operations');
