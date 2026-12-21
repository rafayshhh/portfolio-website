import {ImageResponse} from 'next/og'
import {posts} from '@/lib/posts'
import {work} from '@/data/work'

function Plate({kind,color,slug}:{kind:string;color:string;slug:string}){
 const ink='#17191a'
 const letters=kind==='Typography'
 const chess=kind==='Chess'
 const math=kind==='Math'
 const roof=/roof|schematic|shulker|builder|printer|doorway|ghost/.test(slug)
 const health=/health|heart|mob/.test(slug)
 const desk=['Desktop','Engineering','Research'].includes(kind)
 const values=health?[10,8,5,2]:[3,6,9,12]
 return <svg width="352" height="352" viewBox="0 0 352 352">
 <rect width="352" height="352" fill={color} rx="28"/>
 {chess?<g>{Array.from({length:64},(_,i)=><rect key={i} x={32+36*(i%8)} y={32+36*Math.floor(i/8)} width="36" height="36" fill={(i+Math.floor(i/8))%2?ink:'#ffffff'}/>)}
 <path d="M302 194 L194 302" stroke="#fe3526" strokeWidth="9"/>{[194,230,266,302].map(x=><circle key={x} cx={x} cy={496-x} r="11" fill="#fe3526"/>)}</g>:
 math?<g><path d="M24 200H328 M176 24V328" stroke={ink} strokeWidth="3"/>
 {slug.includes('sin')?<path d="M24 200C74 34 126 34 176 200S278 366 328 200" stroke={ink} strokeWidth="9" fill="none"/>:<path d="M32 40Q176 552 320 40" stroke={ink} strokeWidth="9" fill="none"/>}</g>:
 letters?<g><path d="M24 76H328M24 260H328M24 292H328" stroke="#fff" strokeWidth="3"/><path d="M45 260L106 76L167 260M68 196H144" stroke={ink} strokeWidth="13" fill="none"/><path d="M190 260L245 94L300 260M202 210H286" stroke={ink} strokeWidth="34" fill="none"/></g>:
 desk?<g>{[0,1,2].map(i=><g key={i}><rect x={54+i*28} y={80-i*16} width="184" height="220" rx="12" fill={i===2?'white':color} stroke={ink} strokeWidth="5"/><path d={'M'+(75+i*28)+' '+(117-i*16)+'h114v10h-114z'} fill={ink}/></g>)}<path d="M134 122h126M134 144h102M134 166h112M134 188h72" stroke={ink} strokeWidth="6"/><circle cx="251" cy="234" r="41" fill={color} stroke={ink} strokeWidth="7"/><path d="M280 263L323 306" stroke={ink} strokeWidth="12"/></g>:
 health?<g>{values.flatMap((n,j)=>Array.from({length:10},(_,i)=><rect key={j*10+i} x={29+i*30} y={87+j*46} width="24" height="33" fill={i<n?ink:'#fff'} rx="5"/>))}</g>:
 <g>{Array.from({length:81},(_,i)=>{
 const x=i%9,y=Math.floor(i/9)
 const visible=roof?y===Math.abs(4-x)+1||y>4&&(x===1||x===7):kind==='Bedwars'?Math.abs(x-4)<=y/3:y<2||Math.abs(x-4)>Math.min(2,y-2)||y===8
 return visible?<rect key={i} x={32+x*32} y={32+y*32} width="30" height="30" rx="3" fill={ink} opacity={.6+.1*((i*7+slug.length)%5)}/>:null
 })}{!roof&&kind!=='Bedwars'&&<circle cx="176" cy="174" r="19" fill="#fff"/>}</g>}
 </svg>
}
export async function GET(_:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params
 const p=posts.find(q=>q.slug===slug),w=work.find(q=>q.slug===slug)
 if(!p&&!w)return new Response(null,{status:404})
 const labels=p?.diagram??[w?.platform,w?.status]
 const colors=['#ffc380','#98e5cc','#ffa99e','#b6caff']
 const color=colors[slug.length%4]
 const kind=p?.category??(slug==='64trace'?'Chess':slug==='kreate-typography'?'Typography':slug.includes('calculator')?'Math':w?.path.startsWith('/minecraft')?'Minecraft':'Desktop')
 const title=p?.title??w?.title??''
 return new ImageResponse(<div style={{display:'flex',flexDirection:'column',width:'100%',height:'100%',padding:'54px 62px',background:'#131313',color:'white',justifyContent:'space-between'}}>
 <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}><div style={{display:'flex',flexDirection:'column',width:675}}>
 <div style={{display:'flex',color,fontSize:28,marginBottom:38}}>RafayShhh / {p?.category??'Work'}</div>
 <div style={{display:'flex',fontSize:title.length>65?48:56,letterSpacing:-2,lineHeight:1.1}}>{title}</div></div>
 <Plate kind={kind} color={color} slug={slug}/></div>
 <div style={{display:'flex',alignItems:'center'}}>{labels.map((v,i)=><div key={i} style={{display:'flex',alignItems:'center'}}>{i>0&&<div style={{display:'flex',fontSize:34,padding:'0 12px'}}>→</div>}<div style={{display:'flex',background:i===labels.length-1?color:'#303030',color:i===labels.length-1?'#151515':'white',padding:'19px 24px',fontSize:27,borderRadius:14}}>{v}</div></div>)}</div></div>,{width:1200,height:630,headers:{'Cache-Control':'public, s-maxage=86400, stale-while-revalidate=604800'}})
}
export const dynamic='force-static'
export const dynamicParams=false
export function generateStaticParams(){
 return [...posts,...work].map(({slug})=>({slug}))
}
