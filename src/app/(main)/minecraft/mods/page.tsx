import React from "react";
import Link from "next/link";
import { MINECRAFT_MODS } from "@/data/mods";
import { JsonLd } from "@/components/seo/JsonLd";
import { MinecraftNavTabs } from "@/components/minecraft/MinecraftNavTabs";
import { ModsDirectoryClient } from "@/components/minecraft/ModsDirectoryClient";
import { Gamepad2, Sliders, ArrowRight } from "lucide-react";

export default function MinecraftModsPage() {
  return (
    <div className="pt-10 pb-20 relative transition-colors duration-200 font-sans">
      <JsonLd type="mods" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Clean Header */}
        <header className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
            <Gamepad2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Open-Source Client Utilities • {MINECRAFT_MODS.length} Releases</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
            Minecraft Mods
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Client-side Fabric and Forge utilities with edited galleries, keybindings, and direct `.jar` releases.
          </p>
        </header>

        {/* Navigation Tabs + Simulator Shortcut */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <MinecraftNavTabs />

          <Link
            href="/minecraft/mods/shhh-brightness-toggle#demo"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-[#091b10] border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:border-emerald-500/60 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Try Lightmap Simulator</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Filterable Visual Mod Directory */}
        <ModsDirectoryClient mods={MINECRAFT_MODS} />
      </div>
    </div>
  );
}
