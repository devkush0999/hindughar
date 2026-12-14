import fs from 'node:fs'
import assert from 'node:assert/strict'
import SwaggerParser from '@apidevtools/swagger-parser'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'
const load = path => JSON.parse(fs.readFileSync(path,'utf8'))
const spec = load('openapi.json')
const examples = load('examples.json')
await SwaggerParser.validate('openapi.json')
const ajv = new Ajv({strict:false})
addFormats(ajv)
const ids = new Set()
let requests=0
for (const [path, methods] of Object.entries(spec.paths)) {
  for (const [method, operation] of Object.entries(methods)) {
    const key = operation.operationId
    assert(!ids.has(key))
    ids.add(key)
    const e = examples[key]
    assert.equal(e.method,method.toUpperCase())
    const url = new URL(e.url)
    let concrete = path
    for(const p of operation.parameters){
      if(p.in==='path')concrete=concrete.replace('{'+p.name+'}',p.schema.example)
      if(p.required && p.in==='query')assert(url.searchParams.has(p.name))
      if(p.required && p.in==='header')assert(e.headers[p.name])
      assert(ajv.validate(p.schema,p.schema.example),key)
    }
    assert.equal(url.origin+url.pathname,(operation.servers||spec.servers)[0].url+concrete)
    const check=(item,example)=>{
      const model=item.content['application/json']
      assert.deepEqual(model.example,example,key)
      assert(ajv.validate(model.schema,example),key+': '+ajv.errorsText())
      assert(!ajv.validate(model.schema,{...example,unexpectedField:true}),key)
    }
    if(operation.requestBody){check(operation.requestBody,e.body);requests++}
    check(operation.responses['200'],e.success)
  }
}
for(const item of Object.values(spec.components.responses)){
  const {schema,example}=item.content['application/json']
  assert(ajv.validate(schema,example))
}
assert.equal(ids.size,Object.keys(examples).length)
console.log(ids.size,'operations,', requests,'JSON bodies,',Object.keys(spec.paths).length,'paths passed')
