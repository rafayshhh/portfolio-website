import Image from 'next/image'
import {WORK_EXPERIENCES} from '@/data/experience'
export const metadata={title:'About Muhammad Abdul Rafay',description:'Meet RafayShhh, the developer behind Kreate Typography and the Shhh Minecraft mods.',alternates:{canonical:'/about'}}
export default function About(){return <div className="studio frame journal">
<Image src="/images/avatar.jpg" width={150} height={150} className="rounded-full" alt="Muhammad Abdul Rafay"/>
<h1>Muhammad Abdul Rafay</h1><p>I’m RafayShhh. I build tools for things I do on a phone, at a keyboard and inside Minecraft. Kreate Typography started with a line of text. Shhh Builder starts with a question I want answered before placing a block. Do I have enough materials to finish?</p>
<div className="controls"><a href="/apps/kreate-typography">Flutter apps</a><a href="/minecraft/mods/shhh-builder">Minecraft tools</a><a href="/socials">Profiles</a><a href="/contact">Contact</a></div>
<h2>Experience</h2>{WORK_EXPERIENCES.map(x=><section key={x.id}><h3>{x.company}</h3><p>{x.role} · {x.period}</p><p>{x.description}</p></section>)}</div>}
