import assert from 'node:assert/strict'
import data from '../src/data/public.json' with {type:'json'}
const {index,builds}=data
const rows=new Set()
for(const b of builds){
 const key=b.game+b.loader
 assert(!rows.has(key))
 rows.add(key)
 assert(b.jar?.endsWith('.jar')&&b.jar.startsWith('https://github.com/rafayshhh/shhh-brightness-toggle/releases/download/'))
 assert.equal(decodeURIComponent(b.jar.split('/').at(-2)),decodeURIComponent(b.page.split('/').pop()))
 assert(Number(b.java)>=8)
}
for(const l of ['Fabric','Forge','NeoForge'])assert(rows.has('1.21.1'+l))
assert(!rows.has('1.8.9Fabric')&&rows.has('1.8.9Forge')&&!rows.has('26.4Forge'))
for(const size of [8,16,32]){
 const asset=index.find(r=>r.id===1492051915).releases.flatMap(v=>v.assets).find(a=>a.file.includes('.'+size+'x'+size+'.')&&a.file.endsWith('.zip'))
 assert(asset?.digest.startsWith('sha256:')&&asset.url.endsWith(asset.file))
}
