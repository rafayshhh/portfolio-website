import React from "react";
import { Cpu } from "lucide-react";

const STACK_ROWS = [
  {
    label: "Minecraft & Java",
    items: ["Java 8–25", "Fabric & Loom", "Forge", "SpongePowered Mixins", "Gradle"],
  },
  {
    label: "Flutter & Mobile",
    items: ["Flutter 3", "Dart", "Riverpod 2", "Hive CE", "Material 3"],
  },
  {
    label: "Web, Python & AI",
    items: ["TypeScript", "Next.js 15", "React 19", "Python & PySide6", "Gemini API"],
  },
];

export function SkillsSection() {
  return (
    <section aria-labelledby="stack-heading" className="py-8 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0c0408] border border-zinc-200 dark:border-[#240918] shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-100 dark:border-[#1e0715]">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-red-700 dark:text-red-400" aria-hidden="true" />
              <h2 id="stack-heading" className="text-lg font-bold text-zinc-900 dark:text-white tracking-tight">
                Core Engineering Stack
              </h2>
            </div>
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              Primary tools across shipped releases
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STACK_ROWS.map((row) => (
              <div key={row.label} className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400">
                  {row.label}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-[#16060e] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-[#2b0c1c] font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
