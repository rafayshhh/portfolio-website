import Shell from "@/components/layout/Shell";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Shell />
      <main id="main">{children}</main>
      <footer className="frame controls">
        <Link className="brand" href="/">
          RafayShhh
        </Link>
        <Link href="/work">Work</Link>
        <Link href="/minecraft">Minecraft</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/socials">Socials</Link>
        <a href="https://github.com/rafayshhh">GitHub ↗</a>
        <Link href="/contact">Contact ↗</Link>
      </footer>
    </>
  );
}

import Link from 'next/link'
