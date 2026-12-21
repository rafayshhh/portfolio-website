'use client'
import {useState} from 'react'
type Entry={slug:string;title:string;summary:string;category:string}
export function Archive({items}:{items:Entry[]}){
 const [query,search]=useState(''),[topic,choose]=useState('')
 const filtered=items.filter(p=>(!topic||p.category===topic)&&(p.title+' '+p.summary).toLowerCase().includes(query.toLowerCase().trim()))
 return <><div className="controls"><input type="search" aria-label="Search field guides" placeholder="Search field guides" value={query} onChange={e=>search(e.target.value)}/><select aria-label="Subject" value={topic} onChange={e=>choose(e.target.value)}><option value="">All subjects</option>{Array.from(new Set(items.map(p=>p.category))).map(c=><option key={c}>{c}</option>)}</select>
 <button onClick={()=>{search('');choose('')}}>Clear</button></div>
 <p role="status">{filtered.length?filtered.length+' guides':'No matching guide. Try another subject or clear the search.'}</p>
 <div className="gridwork">{filtered.map(p=><a className="tile" key={p.slug} href={'/blog/'+p.slug}><small className="kicker">{p.category}</small><h2 style={{fontSize:'1.5em'}}>{p.title}</h2><p>{p.summary}</p></a>)}</div></>
}
export function Copy({value,label='Copy link'}:{value:string;label?:string}){
 const [status,set]=useState('')
 return <><button onClick={async()=>{try{await navigator.clipboard.writeText(value);set('Copied')}catch{set(value)}}}>{label}</button><span role="status" style={{overflowWrap:'anywhere'}}>{status}</span></>
}
