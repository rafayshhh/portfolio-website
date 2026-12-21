// Run against a local production build with node scripts/check-site.mjs
import {readdirSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const base=process.env.CHECK_ORIGIN||'http://127.0.0.1:3000'
async function get(path){
 const res=await fetch(base+path,{redirect:'manual'})
 assert.equal(res.status,200,path)
 return res
}
const [feed,map,blog]=await Promise.all(['/feed.xml','/sitemap.xml','/blog'].map(async path=>(await get(path)).text()))
const records=readdirSync('content/blog').filter(f=>f.endsWith('.json')).map(f=>JSON.parse(readFileSync('content/blog/'+f,'utf8'))).filter(p=>!p.draft)
assert(records.length>=40)
const bodies=new Set()
const products=new Map()
for(const p of records){
 const path='/blog/'+p.slug
 for(const html of [map,feed,blog])assert(html.includes(path),path)
 const html=await (await get(path)).text()
 assert.equal(html.match(/<h1[ >]/g)?.length,1,path)
 assert(html.includes('rel="canonical"')&&html.includes('property="og:image"'),path)
 const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]))
 assert(schemas.some(s=>s['@type']==='BlogPosting'&&s.headline===p.title&&s.mainEntityOfPage.endsWith(path)),path)
 const href=html.match(/data-guide="[^"]+" href="([^"#]+)/)?.[1]
 assert(href?.startsWith('/'),path)
 if(!products.has(href))products.set(href,await (await get(href)).text())
 assert(products.get(href).includes(path),path)
 for(const para of p.body){assert(!bodies.has(para));bodies.add(para)}
 const cover=await get('/art/'+p.slug)
 const bytes=Buffer.from(await cover.arrayBuffer())
 assert(cover.headers.get('content-type')?.startsWith('image/png')&&bytes.readUInt32BE(16)===1200&&bytes.readUInt32BE(20)===630,path)
 console.log('OK',path)
}
assert.equal((await fetch(base+'/blog/unknown-guide-check')).status,404)
console.log(records.length,'guides and',products.size,'linked products verified')
