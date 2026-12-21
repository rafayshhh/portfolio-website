'use client'
import {useEffect,useState} from 'react'
import {usePathname} from 'next/navigation'
import {Analytics} from '@vercel/analytics/react'
import {SpeedInsights} from '@vercel/speed-insights/next'
import {work,origin} from '@/data/work'
import Script from 'next/script'
const id=process.env.NEXT_PUBLIC_GA4_ID
const google=!!id&&/^G-[A-Z0-9]+$/.test(id)
const production=process.env.NEXT_PUBLIC_VERCEL_ENV==='production'
type EventName='demo_used'|'guide_product_click'|'build_selected'|'release_click'|'store_click'|'project_outbound'|'contact_success'
declare global {interface Window{dataLayer?:unknown[]}}
function send(...args:unknown[]){
 if(!google||!args.length)return
 window.dataLayer??=[]
 window.dataLayer.push(arguments)
}
export default function Measurement(){
 const path=usePathname()
 const [allowed,set]=useState(false)
 useEffect(()=>{try{set(localStorage.getItem('portfolio-measurement')==='yes')}catch{}},[])
 const on=production&&allowed
 useEffect(()=>{
 if(!on||window.location.origin!==origin)return
 const page=document.querySelector('link[rel=canonical]')?.getAttribute('href')
 if(!page||new URL(page,origin).pathname!==path)return
 const item=work.find(w=>w.path===path)
 const guide=document.querySelector<HTMLElement>('[data-guide]')?.dataset.guide
 const parameters={page_location:origin+path,page_referrer:'',page_title:document.title}
 send('js',new Date())
 send('config',id,{...parameters,send_page_view:false,allow_google_signals:false})
 send('event','page_view',parameters)
 function track(name:EventName,props:Record<string,string|undefined>={}){
  send('event',name,{...parameters,product:item?.slug,article:guide,...props})
 }
 let used=false
 const click=(e:Event)=>{
 const el=e.target
 if(!(el instanceof Element))return
 if(!used&&el.closest('[data-demo],.model,.actions button')&&el.closest('input,button,select')){used=true;track('demo_used')}
 const a=el.closest('a')
 if(!a)return
 const target=new URL(a.href)
 if(a.dataset.guide)track('guide_product_click',{product:work.find(w=>w.path===target.pathname)?.slug})
 else if(target.hostname==='play.google.com')track('store_click',{store:'play'})
 else if(target.hostname==='github.com'&&target.pathname.includes('/releases'))track('release_click',{kind:target.pathname.includes('/download/')?'binary':'release'})
 else if(['github.com','kreatekode.website'].includes(target.hostname))track('project_outbound',{destination:target.hostname})
 }
 const success=()=>track('contact_success',{form:'contact'})
 const selected=(event:Event)=>track('build_selected',(event as CustomEvent).detail)
 document.addEventListener('click',click)
 document.addEventListener('accepted',success)
 document.addEventListener('build-selected',selected)
 return ()=>{document.removeEventListener('click',click);document.removeEventListener('accepted',success);document.removeEventListener('build-selected',selected)}
 },[on,path])
 function choose(value:boolean){
 try{localStorage.setItem('portfolio-measurement',value?'yes':'no')}catch{}
 set(value)
 if(!value&&on)window.location.reload()
 }
 return <div className="frame" style={{paddingBottom:32}}>
 <details><summary style={{cursor:'pointer'}}>Analytics preferences · {allowed?'Allowed':'Off'}</summary>
 <p>Optional Vercel Analytics, Speed Insights and configured Google Analytics measure visits, performance and project clicks on the production site. Form text and demo inputs stay out of these events.</p>
 <div className="controls"><button className="ghost" onClick={()=>choose(true)}>Allow analytics</button><button className="ghost" onClick={()=>choose(false)}>Decline</button></div></details>
 {on&&<><Analytics beforeSend={event=>({...event,url:event.url.split(/[?#]/)[0]})}/><SpeedInsights beforeSend={event=>({...event,url:event.url.split(/[?#]/)[0]})}/>{google&&<Script src={'https://www.googletagmanager.com/gtag/js?id='+id}/>}</>}
 </div>
}
