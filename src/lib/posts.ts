import {readdirSync,readFileSync} from 'node:fs'
import {work,origin} from '@/data/work'
export interface Post{
 slug:string;title:string;summary:string;category:string;product:string;author:string;date:string;draft:boolean
 headings:string[];body:string[];evidence:string[];diagram:string[];alt:string;table:string[][];related:string[]
}
export const posts=readdirSync('content/blog').filter(f=>f.endsWith('.json')).map(f=>JSON.parse(readFileSync('content/blog/'+f,'utf8')) as Post).filter(p=>!p.draft)
export function related(p:Post){
 return posts.filter(q=>q.slug!==p.slug).sort((a,b)=>score(b)-score(a)).slice(0,3)
 function score(q:Post){return Number(p.related.includes(q.slug))*10+Number(q.product===p.product)*3+Number(q.category===p.category)}
}
export function destination(p:Post){return work.find(w=>w.slug===p.product)!}
export function article(p:Post){return origin+'/blog/'+p.slug}
export function schema(data:object){return JSON.stringify({'@context':'https://schema.org',...data}).replace(/</g,'\\u003c')}
