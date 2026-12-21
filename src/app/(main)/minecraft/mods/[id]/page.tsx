import Case,{meta} from '@/components/Case'
import {work} from '@/data/work'
const prefix='/minecraft/mods/'
type Props={params:Promise<{id:string}>}
export function generateStaticParams(){return work.filter(w=>w.path.startsWith(prefix)).map(w=>({id:w.slug}))}
export async function generateMetadata({params}:Props){return meta(prefix+(await params).id)}
export default async function Page({params}:Props){return <Case path={prefix+(await params).id}/>}
