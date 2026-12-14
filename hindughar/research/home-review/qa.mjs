import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true})
try{
const p=await b.newPage()
await p.goto(new URL('index.html',import.meta.url).href)
for(const width of [360,1200]){
await p.setViewportSize({width,height:900})
for(const btn of await p.locator('button').all()){
await btn.click()
await p.evaluate(()=>Promise.all(Array.from(document.images).map(i=>i.decode())))
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
}}
await p.locator('.cta').click()
await p.locator('.hero').waitFor({timeout:2500})
console.log('Comparison passed')
}finally{await b.close()}
