import Key from '@/components/Key'
import {work,full} from '@/data/work'
import {posts} from '@/lib/posts'
import Link from 'next/link'
import Image from 'next/image'
export const metadata={title:{absolute:'RafayShhh — Apps and Minecraft mods by Muhammad Abdul Rafay'},description:'Light up a miniature mine, find a compatible Fullbright release and explore my apps, Minecraft mods and field guides.',alternates:{canonical:'/'}}
export default function Home(){
 return <><Key/><div className="studio frame">
 <div className="kicker">Selected work</div>
 {work.slice(1,4).map((w,i)=><Link key={w.id} href={w.path} className={'story story'+i}>
 <div><small>{w.platform}</small><h2>{w.title}</h2><p>{w.summary}</p><strong>Explore project ↗</strong></div>
 {i===0?<span className="knight" aria-hidden>♞</span>:<Image width={680} height={380} src={i===1?'/images/apps/kreate-typography/promo-showcase-wide.jpg':'/images/minecraft/mods/shhh-builder/banner.jpg'} alt={w.title+' preview'}/>}
 </Link>)}
 <h2>Releases</h2>
 {work.filter(w=>w.status==='Released'&&w.path.startsWith('/minecraft')).map(w=><Link className="row" key={w.path} href={w.path}><strong>{w.title}</strong><span>{w.path===full?'Find my build':w.tag} ↗</span></Link>)}
 <h2>Field guides</h2>{posts.slice(0,4).map(p=><Link className="row" key={p.slug} href={'/blog/'+p.slug}>{p.title}<span>↗</span></Link>)}
 <h2>Hi, I’m Rafay.</h2><p>I make tools for small, familiar problems, from finding a missing block to seeing where a chess game turned.</p>
 <div className="controls"><Link href="/about">About me</Link><Link className="primary" href="/contact">Get in touch ↗</Link></div></div></>
}
