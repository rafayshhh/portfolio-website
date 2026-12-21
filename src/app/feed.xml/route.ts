import {posts,article} from '@/lib/posts'
import {origin} from '@/data/work'
export const dynamic='force-static'
const xml=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export function GET(){
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>RafayShhh field guides</title><link>${origin}/blog</link><description>Practical notes on apps and mods</description>${posts.map(p=>`<item><title>${xml(p.title)}</title><link>${article(p)}</link><guid>${article(p)}</guid><description>${xml(p.summary)}</description><pubDate>${new Date(p.date).toUTCString()}</pubDate></item>`).join('')}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})
}
