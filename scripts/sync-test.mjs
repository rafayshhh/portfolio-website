import {execFileSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import assert from 'node:assert/strict'
const cwd=mkdtempSync(join(tmpdir(),'portfolio-sync-'))
const put=(file,data)=>writeFileSync(join(cwd,file),JSON.stringify(data))
const run=()=>execFileSync(process.execPath,[resolve('scripts/sync.mjs')],{cwd,env:{FIXTURES:cwd},stdio:'pipe'})
const read=()=>JSON.parse(readFileSync(join(cwd,'src/data/public.json')))
function repo(id,name='example'+id){
 put(name+'languages',{});put(name+'releases',[])
 return {id,name,owner:{login:'rafayshhh'},visibility:'public',private:false,archived:id===4,fork:id===3,html_url:'https://github.com/rafayshhh/'+name}
}
try{
 mkdirSync(join(cwd,'src/data'),{recursive:true})
 const first=Array.from({length:100},(_,i)=>repo(i+1))
 put('repos',first);put('repos2',[repo(101)])
 run();const snapshot=read();assert.equal(snapshot.index.length,101);run();assert.deepEqual(read(),snapshot)
 put('repos',[repo(1,'rename'),{...repo(2),private:true},repo(3),repo(4)])
 run();const result=read();assert.equal(result.index.length,3);assert.equal(result.index[0].name,'rename')
 assert(result.index[1].fork&&result.index[2].archived)
 put('repos',[repo(1),repo(1)]);assert.throws(run)
 put('repos',{message:'outage'});assert.throws(run);assert.deepEqual(read(),result)
 console.log('Pagination, rename, visibility, forks, archives, duplicates and failed refresh verified')
}finally{rmSync(cwd,{recursive:true,force:true})}
