import type {MetadataRoute} from 'next'
import {origin,work} from '@/data/work'
import {posts,article} from '@/lib/posts'
export default function sitemap():MetadataRoute.Sitemap{
 return [
 ...['','/about','/work','/apps','/projects','/minecraft','/minecraft/mods','/blog','/experience','/contact','/socials'].map(path=>({url:origin+path})),
 ...work.map(w=>({url:origin+w.path,images:[origin+'/art/'+w.slug]})),
 ...posts.map(p=>({url:article(p),lastModified:p.date,images:[origin+'/art/'+p.slug]}))
 ]
}
