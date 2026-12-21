import Work from './Work'
export default function Directory({title,prefix}:{title:string;prefix:string}){
 return <div className="studio frame"><div className="kicker">Project directory</div><h1>{title}</h1><div className="controls"><Link href="/work">All work</Link><Link href="/apps">Apps</Link><Link href="/projects">Software</Link><Link href="/minecraft/mods">Mods</Link><Link href="/minecraft/resource-packs">Bedwars packs</Link></div><Work prefix={prefix}/></div>
}

import Link from 'next/link'
