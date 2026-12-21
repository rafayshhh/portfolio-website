import {posts} from '@/lib/posts'
import {Archive} from '@/components/Archive'
export const metadata={title:'Field guides',description:'Troubleshooting notes, worked examples and interactive guides for Minecraft, typography, chess and software.',alternates:{canonical:'/blog'}}
export default function Blog(){
 return <div className="studio frame"><div className="kicker">RafayShhh / Blog</div><h1>Field guides<span>.</span></h1>
 {posts[0]&&<a className="tile" href={'/blog/'+posts[0].slug}><div className="kicker">Start here</div><h2>{posts[0].title} ↗</h2></a>}
 <Archive items={posts.map(({slug,title,summary,category})=>({slug,title,summary,category}))}/><p><a href="/feed.xml">Subscribe by RSS</a></p></div>
}
