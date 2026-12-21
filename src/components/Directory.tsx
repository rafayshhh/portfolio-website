import Work from './Work'
export default function Directory({title,prefix}:{title:string;prefix:string}){
 return <div className="studio frame"><div className="kicker">Project directory</div><h1>{title}</h1><div className="controls"><a href="/work">All work</a><a href="/apps">Apps</a><a href="/projects">Software</a><a href="/minecraft/mods">Mods</a><a href="/minecraft/resource-packs">Bedwars packs</a></div><Work prefix={prefix}/></div>
}
