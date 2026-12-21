'use client'
import {useState} from 'react'
import {TypeLab,Plot,Lodge,Chess,Hearts,Desk,Packs} from './Experiments'
function Loads(){
 const [count,set]=useState(1729),[size,choose]=useState(64)
 const slots=Math.ceil(count/size)
 return <><label>Items <input type="number" min="0" max="1000000" value={count} onChange={e=>set(Math.min(1000000,Math.max(0,Math.floor(+e.target.value))))}/></label>
 <label>Stack limit <select value={size} onChange={e=>choose(+e.target.value)}>{[1,16,64].map(n=><option key={n}>{n}</option>)}</select></label>
 <output>{slots} slots · {Math.ceil(slots/27)} empty boxes</output></>
}
export function Figure({slug,product}:{slug:string;product:number}){
 const demo=slug==='stacks-and-shulker-loads'?<Loads/>:product===0&&slug!=='chess-yearly-recap'?<Chess/>:product===1470105135?<TypeLab/>:product===1463336611&&['sin-30-angle-mode','quadratic-graph-table'].includes(slug)?<Plot/>:product===1492051915&&['bedwars-resolution','compare-team-wool','verify-bedwars-zip'].includes(slug)?<Packs/>:product===1462822141||product===1463377643?<Lodge printer={product===1463377643}/>:product===1468800413||product===1469993533?<Hearts mob={product===1469993533}/>: [1463333630,1466732463,1476800167].includes(product)?<Desk id={product}/>:null
 return demo?<aside className="panel" data-demo={slug}><div className="kicker">Try the web example</div>{demo}</aside>:null
}
