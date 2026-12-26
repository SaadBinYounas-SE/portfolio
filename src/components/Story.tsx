"use client";

import { useEffect, useRef, useState } from "react";
import { scenes } from "@/projects";
import { groundClass, lineClass, type Ground } from "@/projects/_shared/grounds";

type Chapter = { title: string; body: string };

/**
 * The case-study story. On wide screens the scene is pinned and the chapter
 * nearest the middle of the window drives it. On phones each chapter carries
 * its own still. The chapters are plain HTML either way.
 */
export default function Story({ slug, ground, chapters }: { slug: string; ground: Ground; chapters: Chapter[] }) {
  const [step, setStep] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const Scene = scenes[slug];

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
        }
      },
      // A thin band across the middle of the window: whichever chapter crosses it is active.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const total = String(chapters.length).padStart(2, "0");

  return (
    <section aria-labelledby="story-h" className="grid bg-snow lg:grid-cols-12">
      <h2 id="story-h" className="sr-only">The story</h2>

      <div className={`hidden lg:col-span-7 lg:block ${groundClass[ground]}`}>
        <div className={`sticky top-0 h-dvh border-r ${lineClass[ground]}`}>
          <Scene mode="chapter" step={step} />
        </div>
      </div>

      <ol className="lg:col-span-5">
        {chapters.map((c, i) => (
          <li
            key={c.title}
            ref={(el) => {
              items.current[i] = el;
            }}
            data-step={i}
            className="border-b border-ink/20 last:border-b-0 lg:flex lg:min-h-dvh lg:flex-col lg:justify-center"
          >
            <div className={`relative aspect-[4/3] sm:aspect-[16/9] lg:hidden ${groundClass[ground]}`}>
              <Scene mode="chapter" step={i} />
            </div>
            <div className="gutter py-10 lg:px-12 lg:py-16">
              <p className="data flex items-center gap-2.5 text-rock">
                <span aria-hidden className={`hidden h-1.5 w-1.5 bg-ink transition-opacity duration-300 lg:block ${i === step ? "opacity-100" : "opacity-0"}`} />
                {String(i + 1).padStart(2, "0")} / {total}
              </p>
              <h3 className="mt-4 text-[clamp(2.25rem,3.8vw,3.75rem)] font-medium leading-[0.98] tracking-[-0.04em]">{c.title}</h3>
              <p className="mt-6 max-w-[46ch] text-lg">{c.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
