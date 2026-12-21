'use client'
import {useState} from 'react'
import catalog from '@/data/public.json'
const {builds}=catalog

export default function Finder(){
 const [game,select]=useState('')
 const [loader,choose]=useState('')
 const rows=builds.filter(row=>row.game===game)
 const active=rows.find(row=>row.loader===loader)
 const versions=Array.from(new Set(builds.map(b=>b.game)))
 return <section id="builds" className="panel">
 <h2>Find my build</h2>
 <p>Match both fields to your launcher profile. Close the game and put the JAR in that profile’s <code>mods</code> folder.</p>
 <div className="controls">
 <label>Minecraft <input list="versions" placeholder="1.21.1" value={game} onChange={e=>{select(e.target.value.trim());choose('')}}/></label>
 <datalist id="versions">{versions.map(v=><option key={v}>{v}</option>)}</datalist>
 <label>Loader <select value={loader} onChange={e=>{const loader=e.target.value;choose(loader);if(rows.some(r=>r.loader===loader))document.dispatchEvent(new CustomEvent('build-selected',{detail:{loader,game}}))}}><option value="">Select…</option>{['Fabric','Forge','NeoForge'].map(l=><option key={l} disabled={!rows.some(r=>r.loader===l)}>{l}</option>)}</select></label>
 <button onClick={()=>{select('');choose('')}}>Reset</button></div>
 <div role="status">{active?<p>Java {active.java} · {loader==='Fabric'?'Add matching Fabric API':loader+' loader'} · <a href={active.page}>Release {active.version}</a> {active.jar&&<a className="primary" href={active.jar}>Download JAR</a>}</p>:game?rows.length?'Available for '+rows.map(r=>r.loader).join(', '):'No matching release. Check the exact game version.':'Fabric builds require Fabric API for the same game version.'}</div>
 <details><summary>All {builds.length} builds across {versions.length} game versions</summary>
 <div className="scroll"><table><thead><tr>{['Minecraft','Loader','Java','Release','Asset'].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>
 {builds.map(b=><tr key={b.game+b.loader}><td>{b.game}</td><td>{b.loader}</td><td>{b.java}</td><td><a href={b.page}>{b.version}</a></td><td>{b.jar?<a href={b.jar}>JAR</a>:'See release'}</td></tr>)}
 </tbody></table></div></details></section>
}
