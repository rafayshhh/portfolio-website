import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/data/socials";
import { getSocialIcon } from "@/components/icons/BrandIcons";

export function Hero() {
  return (
    <section className="relative pt-6 pb-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl overflow-hidden border border-zinc-200 dark:border-[#320d1d] shadow-md dark:shadow-2xl bg-white dark:bg-[#0c0408]">
          {/* Banner Visual */}
          <div className="relative h-32 sm:h-48 lg:h-52 w-full overflow-hidden">
            <Image
              src="/images/banner.jpg"
              alt="RafayShhh Sunset Landscape Banner"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/35 dark:from-[#0c0408] dark:via-[#0c0408]/45 to-transparent" />
          </div>

          {/* Profile Identity Row */}
          <div className="relative px-6 sm:px-10 pb-6 -mt-12 sm:-mt-16 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-red-500 shadow-lg relative bg-white dark:bg-[#12040b] p-1 shrink-0">
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <Image
                    src="/images/avatar.jpg"
                    alt="Muhammad Abdul Rafay portrait"
                    fill
                    priority
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 dark:bg-red-950/70 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/40">
                  Software Engineer • Minecraft Modder • Flutter Developer
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  {PERSONAL_INFO.fullName} — Founder at{" "}
                  <Link href="/apps" className="text-cyan-700 dark:text-cyan-400 font-semibold hover:underline">
                    KreateKode
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="#showcase"
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-red-700 hover:bg-red-600 text-white shadow-sm transition-colors flex items-center gap-2 group"
              >
                <span>Browse Work</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-[#16060e] dark:hover:bg-[#220917] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-[#2b0c1c] transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Concise Intro + Quiet Social Link Bar */}
          <div className="px-6 sm:px-10 py-5 border-t border-zinc-100 dark:border-[#1e0715] flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-zinc-50/70 dark:bg-[#090206]/70">
            <p className="text-sm text-zinc-700 dark:text-zinc-300 max-w-2xl">
              I build open-source Minecraft utilities, offline Flutter apps, and local-first desktop AI tools.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              {SOCIAL_LINKS.slice(0, 4).map((s) => {
                const Icon = getSocialIcon(s.icon);
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors font-medium"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{s.name}</span>
                  </a>
                );
              })}
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                |
              </span>
              <Link
                href="/socials"
                className="inline-flex items-center gap-1 text-red-700 dark:text-red-400 font-semibold hover:underline"
              >
                <span>All Socials</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
