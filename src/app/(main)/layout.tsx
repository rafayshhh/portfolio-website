import Shell from "@/components/layout/Shell";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Shell />
      <main id="main">{children}</main>
      <footer className="frame controls">
        <a className="brand" href="/">
          RafayShhh
        </a>
        <a href="/work">Work</a>
        <a href="/minecraft">Minecraft</a>
        <a href="/experience">Experience</a>
        <a href="/socials">Socials</a>
        <a href="https://github.com/rafayshhh">GitHub ↗</a>
        <a href="/contact">Contact ↗</a>
      </footer>
    </>
  );
}
