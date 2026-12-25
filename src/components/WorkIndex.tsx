"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/profile";
import { scenes } from "@/projects";
import Arrow from "./Arrow";
import TechLogo from "./TechLogo";

/**
 * All projects as one index. On wide screens the row under the pointer (or
 * keyboard focus) drives a pinned preview: the project's scene, line and stack.
 * On smaller screens every row carries its own still.
 */
export default function WorkIndex() {
  const [active, setActive] = useState(0);
  const p = projects[active];
  const ActiveScene = scenes[p.slug];

  return (
    <section aria-label="All projects" className="bg-granite text-snow">
      <div className="grid lg:grid-cols-12">
        <ol className="lg:col-span-7">
          {projects.map((proj, i) => {
            const on = i === active;
            const Thumb = scenes[proj.slug];
            return (
              <li key={proj.slug} className="border-b border-snow/15">
                <Link
                  href={`/work/${proj.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group block transition-colors duration-300 ${on ? "lg:bg-ink" : ""}`}
                >
                  <span className="relative block aspect-[16/10] border-b border-snow/15 sm:aspect-[16/8] lg:hidden">
                    <Thumb mode="thumb" />
                  </span>
                  <span className="gutter grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-6 md:py-7 lg:pr-9">
                    <span className={`data ${on ? "text-mist lg:text-snow" : "text-mist"}`}>{proj.index}</span>
                    <span>
                      <span className="block text-[clamp(1.75rem,3.3vw,3.25rem)] font-medium leading-none tracking-[-0.035em]">
                        {proj.name}
                      </span>
                      <span className="mt-2 block text-mist">{proj.kind}</span>
                      <span className="mt-3 block max-w-[52ch] text-[0.9375rem] text-snow/80 lg:hidden">{proj.line}</span>
                      <span className="data mt-3 flex flex-wrap gap-x-4 text-mist">
                        <span>{proj.category}</span>
                        <span>{proj.year}</span>
                        {proj.status && <span>{proj.status}</span>}
                      </span>
                    </span>
                    <Arrow
                      className={`h-6 w-6 self-center transition-all duration-500 ease-out-expo ${
                        on ? "lg:translate-x-0 lg:opacity-100" : "lg:-translate-x-3 lg:opacity-0"
                      }`}
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        {/* pinned preview */}
        <div aria-hidden className="hidden border-l border-snow/15 lg:col-span-5 lg:block">
          <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] max-h-[860px] flex-col">
            <div className="flex items-baseline justify-between px-9 py-5">
              <span className="data text-mist">
                {p.index} / {String(projects.length).padStart(2, "0")}
              </span>
              <span className="data text-mist">{p.role}</span>
            </div>
            <div key={p.slug} className="relative min-h-0 flex-1 animate-fade border-y border-snow/15 [animation-duration:.45s]">
              <ActiveScene mode="card" />
            </div>
            <div key={`${p.slug}-t`} className="animate-fade px-9 py-6 [animation-duration:.45s]">
              <p className="max-w-[46ch] text-[0.9375rem] text-snow/85">{p.line}</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-mist">
                {p.tech.slice(0, 7).map((t) => (
                  <li key={t} className="data flex items-center gap-1.5">
                    <TechLogo name={t} className="h-3.5 w-3.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
