import {readFileSync,writeFileSync} from 'node:fs'
import {setTimeout as pause} from 'node:timers/promises'
const owner='rafayshhh', api='https://api.github.com/', local=process.env.FIXTURES
async function read(path,file,raw=false){
 if(local){
  const data=readFileSync(local+'/'+file,'utf8')
  return raw?data:JSON.parse(data)
 }
 for(let attempt=0;;attempt++){
  try{
   const res=await fetch(raw?'https://raw.githubusercontent.com/'+owner+'/'+path:api+path,{signal:AbortSignal.timeout(15000),headers:process.env.GITHUB_TOKEN&&!raw?{Authorization:'Bearer '+process.env.GITHUB_TOKEN}:{}})
   if([403,404,451].includes(res.status)&&file!=='repos')return null
   if(!res.ok)throw Error(String(res.status))
   return raw?await res.text():await res.json()
  }catch(error){if(attempt===2)throw error;await pause(1500*2**attempt)}
 }
}
async function pages(path,file){
 const rows=[]
 for(let i=1;;i++){
  const page=await read(path+'?per_page=100&page='+i,file+(i===1?'':i))
  if(!page)return null
  if(!Array.isArray(page))throw Error('Invalid page')
  rows.push(...page)
  if(page.length<100)return rows
 }
}
const repos=await pages('users/'+owner+'/repos','repos')
if(!repos)throw Error('Public inventory unavailable')
const index=[],builds=[]
for(const r of repos.sort((a,b)=>a.id-b.id)){
 if(r.private!==false||r.visibility!=='public'||r.owner.login!==owner)continue
 const name=r.name,url='https://github.com/'+owner+'/'+name
 if(!/^[\w.-]+$/.test(name)||r.html_url!==url||!Number.isSafeInteger(r.id)||index.some(x=>x.id===r.id))throw Error('Unexpected repository')
 const base='repos/'+owner+'/'+name+'/'
 const langs=await read(base+'languages',name+'languages')
 const versions=await pages(base+'releases',name+'releases')
 if(!langs||!versions)continue
 const releases=versions.filter(v=>!v.draft&&!v.prerelease&&v.published_at).map(v=>({
  tag:v.tag_name,date:v.published_at,assets:v.assets.filter(a=>a.state==='uploaded'&&a.browser_download_url.startsWith(url+'/releases/download/')).map(a=>({file:a.name,url:a.browser_download_url,downloads:a.download_count,digest:a.digest}))
 }))
 index.push({id:r.id,name,url,description:r.description,topics:r.topics,languages:Object.keys(langs),stars:r.stargazers_count,forks:r.forks_count,license:r.license?.spdx_id??null,archived:r.archived,fork:r.fork,activity:r.pushed_at,releases})
 if(name==='shhh-brightness-toggle'){
  const doc=await read(name+'/main/README.md',name+'.txt',true)
  for(const line of (doc||'').split('\n').filter(x=>/^\| \d+\./.test(x))){
   const [,game,...cols]=line.split('|').map(x=>x.trim())
   for(const [i,loader] of ['Fabric','Forge','NeoForge'].entries()){
    const m=cols[i].match(/^\[([\d.]+)\]\((.+)\)$/)
    if(!m)continue
    const [,version,page]=m
    if(!page.startsWith(url+'/releases/tag/'))throw Error('Unexpected release')
    const tag=decodeURIComponent(page.split('/').pop())
    const asset=releases.find(v=>v.tag===tag)?.assets.find(a=>/\.jar$/.test(a.file)&&!/(sources|dev|javadoc)\.jar$/.test(a.file))
    builds.push({game,loader,java:cols[3],version,page,jar:asset?.url??null})
   }
  }
  if(!builds.length||new Set(builds.map(x=>x.game+x.loader)).size!==builds.length)throw Error('Invalid release matrix')
 }
}
writeFileSync('src/data/public.json',JSON.stringify({index,builds},null,1)+'\n')
