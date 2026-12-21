import ObjectViewer from "./ObjectViewer";
import { work, origin, full, packs } from "@/data/work";
import { posts, schema } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Finder from "./Finder";
import Key from "./Key";
import {
  Lodge,
  Chess,
  Plot,
  TypeLab,
  Hearts,
  Desk,
  Packs,
} from "./Experiments";
import "./cases.css";
export function meta(path: string) {
  const w = work.find((item) => item.path === path) ?? notFound();
  const images = [
    { url: "/art/" + w.slug, width: 1200, height: 630, alt: w.title },
  ];
  return {
    title: w.title,
    description: w.summary + " " + w.detail,
    alternates: { canonical: path },
    openGraph: { title: w.title, description: w.summary, url: path, images },
    twitter: {
      card: "summary_large_image" as const,
      title: w.title,
      description: w.summary,
      images,
    },
  };
}
export default function Case({ path }: { path: string }) {
  const w = work.find((item) => item.path === path) ?? notFound();
  const source = w.url;
  const guides = posts.filter((p) => p.product === w.slug);
  const mod = path.startsWith("/minecraft/mods/") && path !== full;
  const demo =
    path === packs ? (
      <Packs />
    ) : path === full ? (
      <Finder />
    ) : w.id === 0 ? (
      <Chess />
    ) : w.id === 1470105135 ? (
      <TypeLab />
    ) : w.id === 1463336611 ? (
      <Plot />
    ) : w.id === 1462822141 || w.id === 1463377643 ? (
      <Lodge printer={w.id === 1463377643} />
    ) : mod ? (
      <Hearts mob={w.id === 1469993533} />
    ) : w.id === 1462993591 ? (
      <Link href="/">Try the B key →</Link>
    ) : (
      <Desk id={w.id} />
    );
  return (
    <>
      <div className="studio frame">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: schema({
              "@type": "CreativeWork",
              name: w.title,
              url: origin + path,
              description: w.detail,
              image: origin + "/art/" + w.slug,
              author: {
                "@type": "Person",
                name: "Muhammad Abdul Rafay",
                url: origin + "/about",
              },
            }),
          }}
        />
        <nav>
          <Link href="/work">Work</Link> / {w.platform}
        </nav>
        <h1>{w.title}</h1>
        <div className="kicker">
          {w.status} {mod && w.tag}
        </div>
        <p style={{ fontSize: "1.35em" }}>{w.summary}</p>
        <p>{w.detail}</p>
        {[
          "64trace",
          "calculator-150-tools",
          "kreate-typography",
          "joe",
          "blogforge-studio",
          "p-pointer-agent",
        ].includes(w.slug) && <ObjectViewer slug={w.slug} title={w.title} />}
        {mod && (
          <p>
            Minecraft Java 26.3 · Java 25 · Fabric 0.20.1+ · Fabric API for
            26.3. Close the game and install the client JARs in this profile’s
            mods folder.
          </p>
        )}
        {w.id === 1462822141 && (
          <Link href="/minecraft/mods/shhh-printer">
            Optional placement with Printer →
          </Link>
        )}
        {w.id === 1463377643 && (
          <Link href="/minecraft/mods/shhh-builder">
            Install Builder first →
          </Link>
        )}
        <div className="controls">
          {w.id === 1470105135 && (
            <>
              <a
                className="primary"
                href="https://play.google.com/store/apps/details?id=com.kreatekode.kreate_typography"
              >
                Google Play ↗
              </a>
              <a href="https://kreatekode.website/kreatetypography/webapp">
                Open web app ↗
              </a>
            </>
          )}
          {source && <a href={source}>GitHub ↗</a>}
          {source && path.startsWith("/minecraft/mods/") && (
            <a href={source + "/releases"}>Releases ↗</a>
          )}
        </div>
        {path === full && <Key compact />}
        {path === full || path === packs ? (
          demo
        ) : (
          <section className="panel" data-demo={w.slug}>
            <div className="kicker">Interactive web example</div>
            <div style={{ marginTop: 22 }}>{demo}</div>
          </section>
        )}
        {w.id === 1470105135 && (
          <Image
            width={960}
            height={540}
            src="/images/apps/kreate-typography/promo-showcase-wide.jpg"
            alt="Kreate Typography studio and styled text previews"
          />
        )}
        {mod && w.id !== 1469993533 && (
          <Image
            width={960}
            height={540}
            src={
              "/images/minecraft/mods/" +
              w.slug +
              "/" +
              (w.id === 1463377643
                ? "showcase-config.jpg"
                : w.id === 1468800413
                  ? "showcase-presets.jpg"
                  : "1.jpg")
            }
            alt={w.title + " gameplay preview"}
          />
        )}
        {guides.length > 0 && (
          <>
            <h2>Field guides</h2>
            {guides.map((p) => (
              <Link key={p.slug} className="row" href={"/blog/" + p.slug}>
                {p.title} ↗
              </Link>
            ))}
          </>
        )}
      </div>
    </>
  );
}
