import Case,{meta} from '@/components/Case'
import {packs} from '@/data/work'
export const metadata=meta(packs)
export default function Page(){return <Case path={packs}/>}
