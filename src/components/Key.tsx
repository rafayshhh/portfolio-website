"use client";
import { useEffect, useRef, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { full } from "@/data/work";
type Model = ReturnType<(typeof import("@/studio/mine.mjs"))["mount"]>;
export default function Key({ compact = false }: { compact?: boolean }) {
  const [lit, set] = useState(false);
  const [ready, show] = useState(false);
  const { theme } = useTheme();
  const dark = theme === "dark";
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<Model | null>(null);
  const state = useRef({ lit, dark });
  useEffect(() => {
    const old = state.current;
    state.current = { lit, dark };
    model.current?.update(
      dark,
      lit,
      old.lit !== lit &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, [lit, dark]);
  useEffect(() => {
    const el = canvas.current!;
    let dead = false;
    const paint = () =>
      model.current?.update(state.current.dark, state.current.lit);
    const observer = new ResizeObserver(paint);
    function lost() {
      show(false);
      model.current?.dispose();
      model.current = null;
    }
    el.addEventListener("webglcontextlost", lost);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      import("@/studio/mine.mjs")
        .then(({ mount }) => {
          if (dead) return;
          model.current = mount(el);
          paint();
          observer.observe(el);
          show(true);
        })
        .catch(lost);
    return () => {
      dead = true;
      observer.disconnect();
      el.removeEventListener("webglcontextlost", lost);
      model.current?.dispose();
      model.current = null;
    };
  }, []);
  const toggle = () => set((x) => !x);
  return (
    <section
      className={compact ? "hero compact" : "hero frame"}
      aria-label="Fullbright demo"
      onKeyDown={(e) => {
        if (
          e.key.toLowerCase() === "b" &&
          !e.repeat &&
          !e.altKey &&
          !e.ctrlKey &&
          !e.metaKey &&
          e.target instanceof HTMLButtonElement
        )
          toggle();
      }}
    >
      {!compact && (
        <div className="intro">
          <div className="kicker">Muhammad Abdul Rafay</div>
          <h1 className="headline">
            I build apps
            <br />
            and mods<span>.</span>
          </h1>
          <p>Try Shhh Fullbright Toggle right here.</p>
        </div>
      )}
      <button
        className="model"
        onClick={toggle}
        aria-pressed={lit}
        aria-label="Light the miniature mine"
        onPointerMove={(e) => {
          if (e.pointerType === "mouse")
            model.current?.update(
              dark,
              lit,
              false,
              (e.nativeEvent.offsetX / e.currentTarget.clientWidth - 0.5) *
                0.32,
            );
        }}
        onPointerLeave={() => model.current?.update(dark, lit, false, 0)}
      >
        <span className={"poster " + (lit ? "lit" : "")} hidden={ready} />
        <canvas ref={canvas} style={{ opacity: ready ? 1 : 0 }} />
      </button>
      <div className="controls actions">
        <button aria-pressed={lit} className="primary" onClick={toggle}>
          {lit ? <Moon /> : <Sun />}
          <span className="desktop">{lit ? "Dim mine" : "Press B"}</span>
          <span className="touch">{lit ? "Dim mine" : "Tap to light up"}</span>
        </button>
        <Link href="/work">View work <ArrowUpRight size={18} style={{display:"inline"}}/></Link>
        <a className="find" href={full + "#builds"}>
          Find my build →
        </a>
      </div>
    </section>
  );
}

import Link from "next/link";
import {ArrowUpRight} from "lucide-react"
