import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'

export function mount(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(31,1,.1,100)
 camera.position.set(4.2,7.6,11.6)
 camera.lookAt(0,1.72,0)
 const pm=new T.PMREMGenerator(renderer), room=new RoomEnvironment(),env=pm.fromScene(room)
 room.dispose();pm.dispose();scene.environment=env.texture
 const cap=new T.Group()
 cap.name='Moving switch'
 scene.add(cap)
 const metal=(color,metalness=.12,roughness=.54)=>new T.MeshStandardMaterial({color,metalness,roughness})
 function mesh(name,geometry,material,x,y,z,parent=cap){
  const obj=new T.Mesh(geometry,material)
  obj.name=name;obj.position.set(x,y,z);parent.add(obj);return obj
 }
 const shapes=new Map()
 function box(name,x,y,z,w,h,d,mat,r=.018,parent=cap){
  const key=[w,h,d,r].join()
  if(!shapes.has(key))shapes.set(key,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d))
  return mesh(name,shapes.get(key),mat,x,y,z,parent)
 }
 const steel=metal(0x777777,.92,.26),iron=metal(0x191919,.8,.29),oak=metal(0x854926),rail=metal(0xb09981,.8,.34)
 box('Base',0,.33,0,5,.66,5,steel,.19,scene)
 box('Switch',0,.68,0,4.86,.16,4.86,iron,.08,scene)
 box('Gasket',0,.765,0,4.73,.06,4.73,new T.MeshBasicMaterial({color:0xfb2814}),.03,scene)
 box('Stem',0,.84,0,4.54,.3,4.54,iron,.11)
 const rock=[0x514e4a,0x777676,0x393937,0x545354,0x656468,0x404149].map(c=>metal(c))
 let seed=36
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let y=0;y<7;y++)for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
  const x=i*.39,z=j*.39
  if(Math.max(Math.abs(i),Math.abs(j))>5.25-y*.22)continue
  if(y>0&&Math.abs(i)<2&&j>=-3&&y<5)continue
  if(y>0&&j>1&&y>Math.abs(i)-2+rand()*1.6)continue
  if(y===6&&Math.abs(i)<3&&j>0)continue
  box('Basalt steps',x,1.06+y*.39,z,.39,.394,.39,rock[Math.floor(rand()*6)],.009)
 }
 for(let j=-3;j<=5;j++)box('Sleeper',0,1.28,j*.39,1.08,.055,.15,oak)
 for(const s of [-1,1]){
  box('Track',s*.34,1.34,.36,.075,.085,3.53,rail)
  for(const z of [-.98,.67]){
   box('Beam',s*.72,2.03,z,.18,1.69,.21,oak)
   box('Brace',s*.53,2.59,z,.12,.63,.18,oak).rotation.z=-s*.78
  }
  for(let n=0;n<5;n++){
   const h=.23+rand()*.58
   mesh('Emerald',new T.CylinderGeometry(.05,.13,h,5),metal(0x0ba67d,.53,.14),s*(1.18+rand()*.48),1.82+h/2,1.42+rand()*.39).rotation.z=rand()-.5
  }
 }
 for(const z of [-.98,.67])box('Lintel',0,2.9,z,1.78,.18,.25,oak)
 box('Lantern cable',0,2.68,.08,.04,.5,.04,iron)
 box('Lantern',0,2.37,.08,.17,.23,.17,new T.MeshBasicMaterial({color:0xffecac}))
 for(const y of [2.23,2.51])box('Lantern frame',0,y,.08,.23,.064,.23,iron)
 const lamp=new T.PointLight(0xff8a28,4,3.6)
 lamp.position.set(0,2.28,.27);cap.add(lamp)
 const fill=new T.PointLight(0xffedd3,0,6)
 fill.position.set(-.42,2.45,2.3);cap.add(fill)
 const shell=new RoundedBoxGeometry(4.77,2.97,4.77,6,.245)
 const pos=shell.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),t=(y+1.485)/2.97
  pos.setXYZ(i,x*(1-.245*t),y-.13*t*Math.max(0,1-(x*x+z*z)/5),z*(1-.245*t))
 }
 shell.computeVertexNormals()
 const glass=new T.MeshPhysicalMaterial({color:0x202330,roughness:.095,metalness:.25,transparent:true,opacity:.17,clearcoat:1,depthWrite:false})
 mesh('Polished shell',shell,glass,0,2.38,0)
 glass.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
    float edge = pow(1.0-abs(dot(normalize(vViewPosition),normal)), 2.6);
    float stripe = pow(abs(sin(normal.x*10.0+normal.y*3.0+normal.z*4.0)),22.0);
    outgoingLight += vec3(.85,.92,1.) * (edge*.85 + stripe*.45);
    diffuseColor.a = clamp(diffuseColor.a + edge*.75 + stripe*.24,0.,.95);
    #include <opaque_fragment>
  `)
 }
 for(const m of rock){
  const blocks=cap.children.filter(o=>o.material===m)
  const batch=new T.InstancedMesh(blocks[0].geometry,m,blocks.length)
  blocks.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix);cap.remove(o)})
  batch.name='Stone steps';cap.add(batch)
 }
 const rim=glass.clone();rim.side=T.BackSide;rim.opacity=.11
 mesh('Inner bevel',shell,rim,0,2.38,0).renderOrder=-1
 const label=document.createElement('canvas');label.width=label.height=512
 const ctx=label.getContext('2d');ctx.fillStyle='white';ctx.font='bold 490px Arial';ctx.textAlign='center';ctx.fillText('B',256,427)
 const ink=new T.CanvasTexture(label)
 mesh('Legend B',new T.PlaneGeometry(1.88,1.88),new T.MeshBasicMaterial({map:ink,alphaTest:.4}),0,3.828,0).rotation.x=-Math.PI/2
 let frame=0,angle=0
 function draw(dark,lit,press=0){
  scene.environmentIntensity=lit?1.08:dark?.24:.58
  steel.color.set(dark?0x535355:0xc5bfb4)
  fill.intensity=lit?5:.08
  glass.opacity=dark?.115:.095
  glass.envMapIntensity=dark?3:2
  cap.position.y=-press*.175
  scene.rotation.y=angle
  const size=Math.min(1320,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio)))
  if(size&&size!==canvas.width)renderer.setSize(size,size,false)
  renderer.render(scene,camera)
 }
 return {update(dark,lit,move=false,tilt=angle){
  cancelAnimationFrame(frame);angle=tilt
  if(!move)return draw(dark,lit)
  const start=performance.now()
  function tick(now){
   const t=Math.min(1,(now-start)/260)
   draw(dark,t<.33?!lit:lit,Math.sin(Math.PI*t)**2)
   if(t<1)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 },dispose(){
  cancelAnimationFrame(frame)
  scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();o.geometry?.dispose();o.material?.dispose()})
  ink.dispose();env.dispose();renderer.dispose()
 }}
}
