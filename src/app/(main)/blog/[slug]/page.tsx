import {Figure} from '@/components/Figures'
import '@/components/cases.css'
import {notFound} from 'next/navigation'
import {posts,related,destination,article,schema} from '@/lib/posts'
import {origin,full} from '@/data/work'
import {Copy} from '@/components/Archive'
import Finder from '@/components/Finder'
import Image from 'next/image'
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return posts.map(p=>({slug:p.slug}))}
async function find(props:Props){const {slug}=await props.params;return posts.find(p=>p.slug===slug)??notFound()}
export async function generateMetadata(props:Props){
 const p=await find(props),images=[{url:'/art/'+p.slug,width:1200,height:630,alt:p.alt}]
 return {title:p.title,description:p.summary,alternates:{canonical:article(p)},openGraph:{type:'article',title:p.title,description:p.summary,url:article(p),publishedTime:p.date,images},twitter:{card:'summary_large_image',title:p.title,description:p.summary,images}}
}
export default async function Guide(props:Props){
 const p=await find(props),w=destination(p),url=article(p)
 return <article className="studio frame journal">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:schema({'@type':'BlogPosting',headline:p.title,description:p.summary,author:{'@type':'Person',name:p.author,url:origin+'/about'},datePublished:p.date,mainEntityOfPage:url,image:origin+'/art/'+p.slug})}}/>
 <Link href="/blog">Field guides</Link> / {p.category}
 <h1>{p.title}</h1><div>By <Link href="/about">{p.author}</Link> · <time>{p.date}</time> · {Math.ceil(p.body.join(' ').split(/\s+/).length/200)} min read</div>
 <p>{p.summary}</p>
 <Image unoptimized src={'/art/'+p.slug} alt={p.alt} width={1200} height={630} priority/>
 <nav className="controls" aria-label="Contents">{p.headings.map((h,i)=><a key={h} href={'#section-'+i}>{h}</a>)}</nav>
 {p.body.map((text,i)=><section key={i}><h2 id={'section-'+i}>{p.headings[i]}</h2>{text.split('\n').map(line=><p key={line}>{line}</p>)}
 {i===0&&<div className="scroll"><table><thead><tr>{p.table[0].map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{p.table.slice(1).map(row=><tr key={row[0]}>{row.map((c,k)=><td key={k}>{c}</td>)}</tr>)}</tbody></table></div>}
 {i===1&&<p><a data-guide={p.slug} href={w.path+(w.path===full?'#builds':'')}>{w.path===full?'Find your Fullbright build':'Explore '+w.title} →</a></p>}</section>)}
 {p.slug==="pgn-tags-and-result"&&<a download href="/examples/diagonal.pgn">Download the four-ply PGN</a>}
 <Figure product={w.id} slug={p.slug}/>
 {p.slug==='fullbright-launcher-profile'&&<Finder/>}
 <h2>Sources</h2><ul>{p.evidence.map(s=><li key={s}><a href={s}>{new URL(s).hostname} · {decodeURIComponent(new URL(s).pathname.split('/').filter(Boolean).slice(-2).join(' / '))}</a></li>)}</ul>
 <div className="controls"><Copy value={url}/></div>
 <h2>Keep reading</h2>{related(p).map(q=><p key={q.slug}><a href={'/blog/'+q.slug}>{q.title}</a></p>)}
 </article>
}

import Link from 'next/link'
