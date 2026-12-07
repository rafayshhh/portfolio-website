"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/socials";

export function HomeCtaBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PERSONAL_INFO.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section aria-labelledby="home-cta-heading" className="py-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0c0408] border border-zinc-200 dark:border-[#2a0b1c] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2
              id="home-cta-heading"
              className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight"
            >
              Ready to collaborate or build?
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              Available for Minecraft Fabric mods, Flutter applications, and full-stack software engineering.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-[#16060e] dark:hover:bg-[#220917] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-[#2b0c1c] transition-colors flex items-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-700 dark:text-emerald-400">Email Copied</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5 text-red-600 dark:text-red-400" aria-hidden="true" />
                  <span>{PERSONAL_INFO.email}</span>
                  <Copy className="w-3 h-3 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                </>
              )}
            </button>

            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-red-700 hover:bg-red-600 text-white shadow-sm transition-colors flex items-center gap-2 group"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
