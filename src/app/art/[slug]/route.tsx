import {ImageResponse} from 'next/og'
import {posts} from '@/lib/posts'
import {work} from '@/data/work'
export async function GET(_:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params
 const p=posts.find(q=>q.slug===slug),w=work.find(q=>q.slug===slug)
 if(!p&&!w)return new Response(null,{status:404})
 const labels=p?.diagram??[w?.platform,w?.status]
 const colors=['#ffc380','#98e5cc','#ffa99e','#b6caff']
 const color=colors[slug.length%4]
 return new ImageResponse(<div style={{display:'flex',flexDirection:'column',width:'100%',height:'100%',padding:66,background:'#131313',color:'white',justifyContent:'space-between'}}>
 <div style={{display:'flex',color,fontSize:30}}>RafayShhh / {p?.category??'Work'}</div>
 <div style={{display:'flex',fontSize:62,letterSpacing:-2,lineHeight:1.08,maxWidth:1060}}>{p?.title??w?.title}</div>
 <div style={{display:'flex',alignItems:'center'}}>{labels.map((v,i)=><div key={i} style={{display:'flex',alignItems:'center'}}>{i>0&&<div style={{display:'flex',fontSize:40,padding:'0 12px'}}>→</div>}<div style={{display:'flex',background:i===labels.length-1?color:'#303030',color:i===labels.length-1?'#151515':'white',padding:'22px 28px',fontSize:30,borderRadius:16}}>{v}</div></div>)}</div></div>,{width:1200,height:630})
}
