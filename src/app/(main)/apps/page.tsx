import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ANDROID_APPS } from "@/data/apps";
import { JsonLd } from "@/components/seo/JsonLd";
import { Download, ArrowUpRight, ArrowRight, Smartphone } from "lucide-react";
import { AndroidIcon } from "@/components/icons/BrandIcons";

export default function AppsPage() {
  return (
    <div className="pt-10 pb-20 relative transition-colors duration-200 font-sans">
      <JsonLd type="apps" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Clean Studio Header */}
        <header className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/70 border border-cyan-200 dark:border-cyan-500/40 text-cyan-800 dark:text-cyan-300 text-xs font-semibold">
            <Smartphone className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
            <span>KreateKode Mobile Studio • Offline &amp; Privacy-First</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
            KreateKode Mobile Apps
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Lightweight Flutter and Dart Android applications engineered with zero background tracking.
          </p>
        </header>

        {/* Scannable Horizontal Feature Cards */}
        <div className="space-y-6">
          {ANDROID_APPS.map((app) => {
            const editedBanner = app.gallery.find((g) => g.aspect === "video") || app.gallery[0];

            return (
              <article
                key={app.id}
                className="rounded-2xl bg-white dark:bg-[#06111c] border border-zinc-200 dark:border-cyan-500/30 hover:border-cyan-500/60 transition-colors shadow-sm overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Edited Promotional Showcase */}
                  {editedBanner && (
                    <Link
                      href={`/apps/${app.id}`}
                      aria-label={`Open ${app.title} page`}
                      className="lg:col-span-5 relative aspect-video lg:aspect-auto lg:min-h-[240px] bg-zinc-950 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-cyan-900/40 overflow-hidden group"
                    >
                      <Image
                        src={editedBanner.src}
                        alt={editedBanner.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </Link>
                  )}

                  {/* Right: Clean Summary */}
                  <div className={`${editedBanner ? "lg:col-span-7" : "lg:col-span-12"} p-6 sm:p-8 flex flex-col justify-between gap-6`}>
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          {app.image && (
                            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-cyan-500/40 bg-zinc-900 shrink-0">
                              <Image
                                src={app.image}
                                alt={`${app.title} icon`}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            </div>
                          )}
                          <span className="text-xs font-semibold text-cyan-800 dark:text-cyan-400">
                            {app.version} • {app.minAndroidVersion}
                          </span>
                        </div>
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/40 font-semibold">
                          {app.status}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
                          <Link href={`/apps/${app.id}`} className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
                            {app.title}
                          </Link>
                        </h2>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          {app.tagline}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {app.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] px-2.5 py-0.5 rounded-lg bg-zinc-100 dark:bg-[#081a2e] text-zinc-700 dark:text-cyan-300 border border-zinc-200 dark:border-cyan-500/30 font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-zinc-100 dark:border-cyan-900/40">
                      <Link
                        href={`/apps/${app.id}`}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-700 hover:bg-cyan-600 text-white dark:text-black dark:bg-cyan-400 dark:hover:bg-cyan-300 transition-colors flex items-center gap-1.5 shadow-sm"
                      >
                        <span>View App &amp; Gallery</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      {app.playStoreUrl && (
                        <a
                          href={app.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-800 dark:text-cyan-200 bg-zinc-100 dark:bg-[#081a2e] hover:bg-zinc-200 dark:hover:bg-[#0d2642] border border-zinc-200 dark:border-cyan-500/30 transition-colors flex items-center gap-1.5"
                        >
                          <AndroidIcon className="w-3.5 h-3.5" />
                          <span>Google Play</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {app.apkDownloadUrl && !app.playStoreUrl && (
                        <a
                          href={app.apkDownloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-800 dark:text-cyan-200 bg-zinc-100 dark:bg-[#081a2e] hover:bg-zinc-200 dark:hover:bg-[#0d2642] border border-zinc-200 dark:border-cyan-500/30 transition-colors flex items-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Download APK</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Slim Inquiry Strip */}
        <div className="p-6 rounded-2xl bg-zinc-100 dark:bg-[#061524] border border-zinc-200 dark:border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-white">
              Need a custom Flutter or mobile utility?
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-300">
              Built with Clean Architecture and offline-first storage.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-cyan-700 hover:bg-cyan-600 text-white dark:text-black dark:bg-cyan-400 dark:hover:bg-cyan-300 shadow-sm transition-colors shrink-0 w-fit"
          >
            Start a Conversation
          </Link>
        </div>
      </div>
    </div>
  );
}
