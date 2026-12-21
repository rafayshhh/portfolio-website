// Run with a local Playwright installation and a WebGL-capable Chromium build.
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const server=createServer(async(req,res)=>{
 const path=req.url
 if(path==='/'){
 res.setHeader('Content-Type','text/html')
 res.end(`<script type=importmap>{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>
 <style>canvas{width:1100px;height:1100px}</style>
 <canvas></canvas><script type=module>import {mount} from '/src/studio/mine.mjs';window.model=mount(document.querySelector('canvas'))</script>`)
 }else if(/^\/(node_modules\/three\/|src\/studio\/)[\w/.-]+\.m?js$/.test(path)&&!path.includes('..')){
 try{res.setHeader('Content-Type','text/javascript');res.end(await readFile('.'+path))}catch{res.writeHead(404).end()}
 }else res.writeHead(404).end()
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
try{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
 try{
 const page=await browser.newPage()
 await page.goto('http://127.0.0.1:'+server.address().port)
 await page.waitForFunction(()=>window.model!==undefined,null,{timeout:180000})
 for(const dark of [0,1])for(const lit of [0,1]){
 const bytes=await page.evaluate(([d,l])=>{
 window.model.update(d,l)
 return document.querySelector('canvas').toDataURL('image/webp',.925)
 },[dark,lit])
 if(!bytes.startsWith('data:image/webp'))throw Error('No WebP encoder')
 await writeFile('public/studio/mine-'+dark+lit+'.webp',Buffer.from(bytes.split(',')[1],'base64'))
 }
 }finally{await browser.close()}
}finally{server.close()}
