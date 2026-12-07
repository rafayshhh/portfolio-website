"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MinecraftCreation } from "@/data/mods";
import { ArrowRight, Download, Image as ImageIcon, Sparkles } from "lucide-react";

interface ModsDirectoryClientProps {
  mods: MinecraftCreation[];
}

const FILTERS = [
  { id: "all", label: "All Mods (5)" },
  { id: "26.3", label: "Minecraft 26.3" },
  { id: "forge", label: "Forge & Legacy" },
  { id: "hud", label: "Health & HUD" },
  { id: "building", label: "Schematics & Building" },
];

export function ModsDirectoryClient({ mods }: ModsDirectoryClientProps) {
  const [filter, setFilter] = useState("all");

  const filtered = mods.filter((mod) => {
    if (filter === "all") return true;
    if (filter === "26.3") return mod.minecraftVersions?.some((v) => v.includes("26.3"));
    if (filter === "forge") return mod.loaders?.includes("Forge");
    if (filter === "hud") return mod.id.includes("health") || mod.id.includes("brightness");
    if (filter === "building") return mod.id.includes("builder") || mod.id.includes("printer");
    return true;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Interactive Filter Tabs */}
      <div
        role="group"
        aria-label="Filter Minecraft mods"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-100 dark:bg-[#08150c] border border-zinc-200 dark:border-emerald-500/25 w-fit"
      >
        {FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={filter === tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              filter === tab.id
                ? "bg-emerald-700 text-white shadow-sm"
                : "text-zinc-700 dark:text-emerald-200/80 hover:text-zinc-900 dark:hover:text-white hover:bg-white dark:hover:bg-emerald-950/60"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scannable Mods Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((mod) => {
          const editedPrimary = mod.gallery.find((g) => g.isPrimary) || mod.gallery[0];
          const coverSrc = editedPrimary?.src || mod.icon;
          const isIconOnly = !editedPrimary && Boolean(mod.icon);

          return (
            <div
              key={mod.id}
              className="h-full rounded-2xl bg-white dark:bg-[#0a180e] border border-zinc-200 dark:border-emerald-500/25 hover:border-emerald-500/60 transition-colors shadow-sm flex flex-col justify-between group overflow-hidden"
            >
              <div>
                {coverSrc && (
                  <Link
                    href={`/minecraft/mods/${mod.id}`}
                    className={`relative block aspect-video w-full overflow-hidden border-b border-zinc-200 dark:border-emerald-500/20 ${
                      isIconOnly ? "bg-zinc-950" : "bg-zinc-900"
                    }`}
                  >
                    <Image
                      src={coverSrc}
                      alt={editedPrimary?.alt || `${mod.title} icon`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={
                        isIconOnly
                          ? "object-contain p-5 group-hover:scale-105 transition-transform duration-300"
                          : "object-cover group-hover:scale-105 transition-transform duration-300"
                      }
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-sm border border-white/10 text-[11px] font-medium text-white flex items-center gap-1.5">
                      {mod.gallery.length > 0 ? (
                        <>
                          <ImageIcon className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span>{mod.gallery.length} Visuals</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Live Demo</span>
                        </>
                      )}
                    </div>
                  </Link>
                )}

                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/40 font-semibold font-mono text-[11px]">
                      {mod.loaders?.join(" / ")}
                    </span>
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium text-[11px]">
                      {mod.downloadCount || mod.minecraftVersions?.slice(-1)[0]}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                    <Link href={`/minecraft/mods/${mod.id}`}>{mod.title}</Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 line-clamp-2 leading-relaxed">
                    {mod.tagline}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-zinc-100 dark:border-emerald-900/40 flex items-center justify-between gap-2">
                <Link
                  href={`/minecraft/mods/${mod.id}`}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                {mod.releaseUrl && (
                  <a
                    href={mod.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-emerald-300 hover:text-zinc-900 dark:hover:text-white bg-zinc-100 dark:bg-[#0f2416] hover:bg-zinc-200 dark:hover:bg-[#15311e] border border-zinc-200 dark:border-emerald-500/20 transition-colors flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>.jar</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
