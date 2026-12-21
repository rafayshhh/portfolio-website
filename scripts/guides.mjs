import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const seen=new Set()
let count=0
for(const file of readdirSync('content/blog').filter(f=>f.endsWith('.json'))){
 const p=JSON.parse(readFileSync('content/blog/'+file))
 if(p.draft)continue
 assert(p.draft===false&&p.slug+'.json'===file&&/^[a-z0-9-]+$/.test(p.slug))
 assert(p.author==='Muhammad Abdul Rafay'&&Date.parse(p.date)<=Date.now())
 assert(p.body.length===p.headings.length&&p.body.length>=2&&p.table.length>=3&&p.product&&p.alt)
 assert(p.evidence.length&&p.evidence.every(s=>new URL(s).protocol==='https:'))
 for(const key of [p.title,p.slug,p.summary,p.diagram.join(),...p.body]){assert(key&&!seen.has(key),key);seen.add(key)}
 count++
}
console.log(count,'public guides')
if(process.argv.includes('--release'))assert(count>=40)
