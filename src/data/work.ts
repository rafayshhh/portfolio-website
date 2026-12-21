import catalog from './public.json'
const {index}=catalog
export const origin = (process.env.NEXT_PUBLIC_SITE_URL || 'https://rafayshhh.site').replace(/\/+$/, '')
export const full = '/minecraft/mods/shhh-brightness-toggle'
export const packs = '/minecraft/resource-packs'
const entries: [number,string,string,string,string,string,string][] = [
[1455748343,full,'Shhh Fullbright Toggle','Released','Minecraft · Java','Light a tunnel without touching the world.','Formerly Shhh Brightness Toggle. B switches the client lightmap, ↑ and ↓ adjust intensity in ten-point steps. Shaders can override the effect. Check server rules first.'],
[0,'/apps/64trace','64Trace','In development','Mobile · Flutter','Every game leaves a trace.','Follow a short game to the move that opened the diagonal. This independent web example illustrates how to review a decision without relying on a score.'],
[1470105135,'/apps/kreate-typography','Kreate Typography','Released','Android · Web · Flutter','Give a line of text a different voice.','The studio offers 105 styles and 22 tools. Unicode travels with the text, but glyph support depends on the destination. Use the canvas for a fixed image.'],
[1462822141,'/minecraft/mods/shhh-builder','Shhh Builder','Released','Minecraft · Java','Check the roof before placing the first plank.','Place a .schem or .litematic in schematics, open V and use K to check supplies. M cycles layers. Works independently or with Shhh Printer.'],
[1463377643,'/minecraft/mods/shhh-printer','Shhh Printer','Released','Minecraft · Java','Place a supported block under the crosshair.','Requires Shhh Builder 1.0.0 or later. Choose Point and Place with O, then P to start or stop. Look away to pause. Only use with explicit permission.'],
[1468800413,'/minecraft/mods/shhh-player-health-indicators','Shhh Player Health Indicators','Released','Minecraft · Java','Read hearts beside a player’s name.','Press 0 to move the display above or below a name tag. F12 toggles visibility. Gold shows absorption. Only server-shared values are available.'],
[1469993533,'/minecraft/mods/shhh-mob-health-indicators','Shhh Mob Health Bars','Released','Minecraft · Java','Keep a boss visible in a crowded farm.','Choose Classic Hearts or RPG / Hearts with 0. Filter by category, name and health. Rebind 0 and F12 if you also use the player overlay.'],
[1492051915,packs,'RafayShhh Bedwars','Released','Minecraft · Java 1.8.9','One bridge, three levels of detail.','Choose a single edition. In Options → Resource Packs open the pack folder, copy the unopened ZIP, select it and click Done. All editions target pack format 1.'],
[1463336611,'/apps/calculator-150-tools','KreateCalc+','Source','Android · Flutter','Check a calculation from three angles.','Compare a scientific result with a graph and a table. The 200 registered tools are separate from those workspaces. Earlier APKs predate the current registry.'],
[1463333630,'/projects/blogforge-studio','BForge','Source','Desktop · Python','Trace a claim back to the paper.','Search scholarly indexes, compare supporting passages and prepare citations in a PySide6 workspace. Check each claim against the original before exporting.'],
[1466732463,'/projects/p-pointer-agent','P-Pointer','Experiment','Windows · Python','Review a desktop action before it runs.','Select a target window and inspect proposed actions. The desktop dry run can share observations with a provider. This local simulation has no screen access.'],
[1476800167,'/projects/joe','Joe','In development','Windows · Qt','See when a voice assistant takes its turn.','A draggable desktop companion with local history and optional speech services. The scripted example here uses neither a microphone nor system controls.'],
[1462993591,'/projects/portfolio-website','Portfolio website','Released','Web · TypeScript','A mechanical key with a mine inside.','The public catalog follows repository IDs across renames. Editorial routes stay stable so a bookmarked guide can still reach its project.']
]
export const work=entries.map(([id,path,title,status,platform,summary,detail])=>{
 const repo=index.find(r=>r.id===id)
 return {id,path,title,status,platform,summary,detail,slug:path.split('/').pop()!,url:repo?.url,tag:repo?.releases[0]?.tag}
})
