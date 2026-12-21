'use client'
import {useState} from 'react'
import {work} from '@/data/work'
import catalog from '@/data/public.json'
const {index}=catalog
export default function Work({prefix=''}:{prefix?:string}){
 const [query,set]=useState(''),[status,select]=useState(''),[tech,filter]=useState('')
 const list=work.filter(w=>w.path.startsWith(prefix))
 const options=Array.from(new Set(list.flatMap(w=>w.platform.split(' · '))))
 const matches=(s:string)=>s.toLowerCase().includes(query.trim().toLowerCase())
 const results=list.filter(w=>matches([w.title,w.platform,w.summary,w.detail].join(' '))&&(!status||w.status===status)&&w.platform.includes(tech))
 return <>
 <div className="controls"><input type="search" aria-label="Search work" placeholder="Search work" value={query} onChange={e=>set(e.target.value)}/>
 <select aria-label="Availability" value={status} onChange={e=>select(e.target.value)}><option value="">All stages</option>{Array.from(new Set(list.map(w=>w.status))).map(v=><option key={v}>{v}</option>)}</select>
 <select aria-label="Platform or technology" value={tech} onChange={e=>filter(e.target.value)}><option value="">All platforms</option>{options.map(v=><option key={v}>{v}</option>)}</select><button onClick={()=>{set('');filter('');select('')}}>Reset</button></div>
 <p role="status">{results.length?results.length+' projects':'No projects match. Reset filters to see everything.'}</p>
 <div className="gridwork">{results.map(w=><a key={w.id} className="tile" href={w.path}><small className="kicker">{w.status}</small><h3>{w.title} ↗</h3><p>{w.summary}</p><small>{w.platform}</small></a>)}</div>
 {!prefix&&<><h2>Public repositories</h2><p>Search by name, topic or programming language above. The stage and platform filters apply to case studies.</p>
 {index.filter(r=>matches([r.name,r.description,...r.topics,...r.languages].join(' '))).map(r=><details key={r.id}><summary>{r.name} · {r.archived?'Archived':r.fork?'Fork':r.name==='rafayshhh'?'Profile':r.id===1462993591?'Site':r.languages[0]||'Repository'}</summary><p>{r.description}</p><a href={r.url}>Open on GitHub ↗</a></details>)}</>}
 </>
}
