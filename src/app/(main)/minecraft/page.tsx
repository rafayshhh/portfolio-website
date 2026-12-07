import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MinecraftNavTabs } from "@/components/minecraft/MinecraftNavTabs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { Gamepad2, ArrowRight, Server } from "lucide-react";
import { MINECRAFT_MODS } from "@/data/mods";

export const metadata: Metadata = buildPageMetadata({
  title: "Minecraft Mods & Utilities — Fabric & Forge",
  description:
    "Explore open-source Minecraft Fabric & Forge client mods by RafayShhh: Shhh Brightness Toggle, Shhh Builder, Shhh Printer, Player Health Indicators & Mobs Health Indicators.",
  path: "/minecraft",
  keywords: [
    "Minecraft Mods",
    "Shhh Brightness Toggle",
    "Shhh Builder",
    "Shhh Printer",
    "Customizable Player Health Indicator",
    "Customizable Mobs Health Indicator",
    "Fabric 26.3 Mods",
    "RafayShhh Minecraft",
  ],
  image: "/images/minecraft/mods/shhh-builder/banner.jpg",
  imageAlt: "RafayShhh Minecraft Fabric Mods Showcase",
});

export default function MinecraftHubPage() {
  return (
    <div className="pt-10 pb-20 relative transition-colors duration-200 font-sans">
      <JsonLd type="mods" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Clean Header */}
        <header className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
            <Gamepad2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Minecraft Ecosystem • {MINECRAFT_MODS.length} Open-Source Releases</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
            Minecraft Creations
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Open-source Fabric and Forge client mods engineered for visibility, schematic building, and combat feedback.
          </p>
        </header>

        {/* Navigation Tabs */}
        <MinecraftNavTabs />

        {/* Published Mods Grid */}
        <section aria-labelledby="active-mods-heading" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="active-mods-heading" className="text-xl font-bold text-zinc-900 dark:text-white">
              Published Mods ({MINECRAFT_MODS.length})
            </h2>
            <Link
              href="/minecraft/mods"
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>Filter Directory</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MINECRAFT_MODS.map((mod) => {
              const editedCover = mod.gallery.find((g) => g.isPrimary) || mod.gallery[0];
              const previewSrc = editedCover?.src || mod.icon;
              const isIconOnly = !editedCover && Boolean(mod.icon);

              return (
                <Link
                  key={mod.id}
                  href={`/minecraft/mods/${mod.id}`}
                  className="h-full rounded-2xl bg-white dark:bg-[#0a180e] border border-zinc-200 dark:border-emerald-500/25 hover:border-emerald-500/60 transition-colors shadow-sm flex flex-col justify-between group overflow-hidden"
                >
                  <div>
                    {previewSrc && (
                      <div
                        className={`relative aspect-video w-full overflow-hidden border-b border-zinc-200 dark:border-emerald-500/20 ${
                          isIconOnly ? "bg-zinc-950" : "bg-zinc-900"
                        }`}
                      >
                        <Image
                          src={previewSrc}
                          alt={editedCover?.alt || `${mod.title} icon`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className={
                            isIconOnly
                              ? "object-contain p-5 group-hover:scale-105 transition-transform duration-300"
                              : "object-cover group-hover:scale-105 transition-transform duration-300"
                          }
                        />
                      </div>
                    )}
                    <div className="p-5 space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/40 font-semibold font-mono text-[11px]">
                        {mod.loaders?.join(" / ")}
                      </span>
                      <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2 leading-relaxed">
                        {mod.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-4 pt-2 flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Compact Commission Note */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0a180e] border border-zinc-200 dark:border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start sm:items-center gap-3">
            <span className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 shrink-0">
              <Server className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-zinc-900 dark:text-white">
                Custom Paper/Purpur Plugins &amp; Mod Commissions
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Available for bespoke server tooling and custom Fabric/Forge utility ports.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white transition-colors shrink-0 w-fit"
          >
            Request Custom Work
          </Link>
        </div>
      </div>
    </div>
  );
}
