import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Gamepad2,
  Smartphone,
  Code2,
  ArrowRight,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { MINECRAFT_MODS } from "@/data/mods";
import { ANDROID_APPS } from "@/data/apps";
import { SOFTWARE_PROJECTS } from "@/data/projects";

export function FeaturedBento() {
  const primaryMod = MINECRAFT_MODS[0];
  const primaryShowcase = primaryMod.gallery[0];

  return (
    <section id="showcase" className="py-10 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-red-700 dark:text-red-400 font-bold mb-1">
              Featured Work
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              Built &amp; Open-Source
            </h2>
          </div>

          <Link
            href="/minecraft/mods"
            className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#14060e] border border-zinc-200 dark:border-[#2b0c1c] shadow-sm w-fit"
          >
            <span>View all Minecraft mods</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          </Link>
        </div>

        {/* Compact Flagship Spotlight: Shhh Brightness Toggle */}
        <div className="rounded-2xl bg-white dark:bg-[#0d0408] border border-zinc-200 dark:border-red-500/25 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/40 font-semibold">
                    <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Flagship Mod</span>
                  </span>
                  <span className="text-zinc-600 dark:text-zinc-400 font-medium">
                    {primaryMod.downloadCount} Downloads • Fabric &amp; Forge (1.8.9–26.3)
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
                  {primaryMod.title}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-xl">
                  {primaryMod.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/minecraft/mods/${primaryMod.id}`}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <span>View Mod</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                {primaryMod.releaseUrl && (
                  <a
                    href={primaryMod.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 bg-zinc-100 hover:bg-zinc-200 dark:bg-[#16060e] dark:hover:bg-[#220917] border border-zinc-200 dark:border-[#2b0c1c] transition-colors flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download .jar</span>
                  </a>
                )}
              </div>
            </div>

            {primaryShowcase && (
              <Link
                href={`/minecraft/mods/${primaryMod.id}`}
                aria-label={`Open ${primaryMod.title} showcase`}
                className="lg:col-span-5 relative min-h-[210px] lg:min-h-full bg-zinc-950 border-t lg:border-t-0 lg:border-l border-zinc-200 dark:border-[#230916] overflow-hidden group"
              >
                <Image
                  src={primaryShowcase.src}
                  alt={primaryShowcase.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
            )}
          </div>
        </div>

        {/* 3 Clean Directory Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1: Minecraft Mods */}
          <div className="rounded-2xl bg-white dark:bg-[#0b150e] border border-zinc-200 dark:border-emerald-500/25 p-6 flex flex-col justify-between space-y-5 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
                  <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {MINECRAFT_MODS.length} Mods
                </span>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                Minecraft Utilities
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                Client-side fullbright, schematic tools, and HUD indicators.
              </p>
              <ul className="space-y-1 pt-1 text-xs">
                {MINECRAFT_MODS.map((mod) => (
                  <li key={mod.id}>
                    <Link
                      href={`/minecraft/mods/${mod.id}`}
                      className="text-zinc-700 dark:text-emerald-200/90 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium flex items-center justify-between py-1.5 border-b border-zinc-100 dark:border-emerald-900/30"
                    >
                      <span className="truncate">{mod.title}</span>
                      <ArrowRight className="w-3 h-3 shrink-0 ml-2 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/minecraft/mods"
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 pt-1"
            >
              <span>Explore Mods</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Pillar 2: Mobile Apps (KreateKode) */}
          <div className="rounded-2xl bg-white dark:bg-[#06111c] border border-zinc-200 dark:border-cyan-500/25 p-6 flex flex-col justify-between space-y-5 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/30">
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  {ANDROID_APPS.length} Apps
                </span>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                KreateKode Mobile Apps
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                Offline-first Flutter apps with zero analytics or tracking.
              </p>
              <ul className="space-y-1 pt-1 text-xs">
                {ANDROID_APPS.map((app) => (
                  <li key={app.id}>
                    <Link
                      href={`/apps/${app.id}`}
                      className="text-zinc-700 dark:text-cyan-200/90 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium flex items-center justify-between py-1.5 border-b border-zinc-100 dark:border-cyan-900/30"
                    >
                      <span className="truncate">{app.title}</span>
                      <ArrowRight className="w-3 h-3 shrink-0 ml-2 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/apps"
              className="text-xs font-bold text-cyan-700 dark:text-cyan-400 hover:underline flex items-center gap-1 pt-1"
            >
              <span>Explore Apps</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Pillar 3: Software & AI Projects */}
          <div className="rounded-2xl bg-white dark:bg-[#0d0408] border border-zinc-200 dark:border-[#260a1a] p-6 flex flex-col justify-between space-y-5 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-red-50 dark:bg-[#180611] text-red-700 dark:text-red-400 border border-red-200 dark:border-[#2f0c20]">
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-red-700 dark:text-red-400">
                  {SOFTWARE_PROJECTS.length} Projects
                </span>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                Software &amp; AI
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                Local-first Gemini AI studios, vision agents, and web systems.
              </p>
              <ul className="space-y-1 pt-1 text-xs">
                {SOFTWARE_PROJECTS.map((proj) => (
                  <li key={proj.id}>
                    <Link
                      href={`/projects/${proj.id}`}
                      className="text-zinc-700 dark:text-zinc-200 hover:text-red-700 dark:hover:text-red-400 font-medium flex items-center justify-between py-1.5 border-b border-zinc-100 dark:border-[#240918]"
                    >
                      <span className="truncate">{proj.title}</span>
                      <ArrowRight className="w-3 h-3 shrink-0 ml-2 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/projects"
              className="text-xs font-bold text-red-700 dark:text-red-400 hover:underline flex items-center gap-1 pt-1"
            >
              <span>View Projects</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
