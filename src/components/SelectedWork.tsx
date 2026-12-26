import Link from "next/link";
import { projects } from "@/data/profile";
import { scenes } from "@/projects";
import { groundClass, lineClass, softClass } from "@/projects/_shared/grounds";
import Arrow from "./Arrow";

/**
 * Four full-width entries, each on its own ground with its scene on the left,
 * then a compact row of four tiles.
 */
export default function SelectedWork() {
  const large = projects.filter((p) => p.size === "large");
  const compact = projects.filter((p) => p.size === "compact");

  return (
    <section id="work" aria-labelledby="work-h" className="-scroll-mt-14">
      <div className="gutter flex flex-wrap items-end justify-between gap-x-10 gap-y-6 bg-snow pb-10 pt-20 md:pb-14 md:pt-28">
        <h2 id="work-h" className="display text-[clamp(3.25rem,9vw,9rem)]">Selected work</h2>
        <Link href="/work" className="group mb-2 flex items-center gap-2 text-lg font-medium">
          <span className="link-rule">All {projects.length} projects</span>
          <Arrow className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <ul>
        {large.map((p) => {
          const Scene = scenes[p.slug];
          return (
            <li key={p.slug} className={groundClass[p.ground]}>
              <Link href={`/work/${p.slug}`} className="group grid lg:grid-cols-12">
                <div className={`relative aspect-[4/3] border-b lg:col-span-7 lg:aspect-auto lg:min-h-[min(46vw,42rem)] lg:border-b-0 lg:border-r ${lineClass[p.ground]}`}>
                  <Scene mode="card" />
                </div>

                <div className="gutter flex flex-col justify-between gap-10 py-10 lg:col-span-5 lg:px-10 lg:py-12">
                  <p className={`data flex flex-wrap gap-x-4 ${softClass[p.ground]}`}>
                    <span>{p.index}</span>
                    <span>{p.category}</span>
                    <span>{p.year}</span>
                    {p.status && <span>{p.status}</span>}
                  </p>

                  <div>
                    <h3 className="text-[clamp(2.5rem,4.6vw,4.75rem)] font-medium leading-[0.95] tracking-[-0.04em]">{p.name}</h3>
                    <p className={`mt-3 text-xl font-medium tracking-[-0.015em] ${softClass[p.ground]}`}>{p.kind}</p>
                    <p className="mt-6 max-w-[44ch] text-lg">{p.line}</p>
                  </div>

                  <div className={`flex items-end justify-between gap-6 border-t pt-5 ${lineClass[p.ground]}`}>
                    {p.numbers.length > 0 ? (
                      <dl className="flex flex-wrap gap-x-7 gap-y-3">
                        {p.numbers.slice(0, 3).map((n) => (
                          <div key={n.label}>
                            <dd className="text-2xl font-medium leading-none tracking-[-0.03em]">{n.value}</dd>
                            <dt className={`data mt-1.5 ${softClass[p.ground]}`}>{n.label}</dt>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <ul className={`data flex flex-wrap gap-x-5 gap-y-1.5 ${softClass[p.ground]}`}>
                        {p.tech.slice(0, 4).map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    <span className="flex shrink-0 items-center gap-2 font-medium">
                      <span className="link-rule group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]">Case study</span>
                      <Arrow className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <ul className="grid sm:grid-cols-2 xl:grid-cols-4">
        {compact.map((p) => {
          const Scene = scenes[p.slug];
          return (
            <li key={p.slug} className={groundClass[p.ground]}>
              <Link href={`/work/${p.slug}`} className="group flex h-full flex-col">
                <div className={`relative aspect-[4/3] border-b ${lineClass[p.ground]}`}>
                  <Scene mode="card" />
                </div>
                <div className="gutter flex flex-1 flex-col py-7 xl:px-7">
                  <p className={`data flex flex-wrap gap-x-4 ${softClass[p.ground]}`}>
                    <span>{p.index}</span>
                    <span>{p.category}</span>
                  </p>
                  <h3 className="mt-3 flex items-center justify-between gap-3 text-[clamp(1.75rem,2.3vw,2.25rem)] font-medium leading-none tracking-[-0.035em]">
                    {p.name}
                    <Arrow className="h-5 w-5 shrink-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-[0.9375rem]">{p.line}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
