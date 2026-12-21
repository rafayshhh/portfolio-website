'use client'
import Link from 'next/link'
export default function ErrorPage({reset}:{reset:()=>void}){return <section className="studio frame"><h1>That page couldn’t load.</h1><div className="controls"><button onClick={reset}>Try again</button><Link href="/">Back home</Link></div></section>}
