import Link from 'next/link'
export const metadata={title:'Page not found',robots:{index:false,follow:true}}
export default function Missing(){return <main className="studio frame"><Link href="/" className="brand"><i/>RafayShhh</Link><h1>Page not found.</h1><p>This address may have changed. Search the project directory or browse the field guides.</p><div className="controls"><Link className="primary" href="/work">Find a project</Link><Link href="/blog">Browse guides</Link></div></main>}
