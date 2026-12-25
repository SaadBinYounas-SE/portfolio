import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import PageIntro from "@/components/PageIntro";
import Story from "@/components/Story";
import TechLogo from "@/components/TechLogo";
import { getProject, projects } from "@/data/profile";
import { extras, scenes } from "@/projects";
import { groundClass, lineClass } from "@/projects/_shared/grounds";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.name}, ${p.kind}`, description: p.line };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const Scene = scenes[p.slug];
  const extra = extras[p.slug];
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  const facts: [string, string][] = [
    ["Role", p.role],
    ["Year", p.year],
    ["Type", p.category],
  ];
  if (p.status) facts.push(["Status", p.status]);

  return (
    <article>
      {/* 1. name, line and the scene at full width */}
      <PageIntro
        size="lg"
        title={p.name}
        lead={p.line}
        trail={
          <>
            <Link href="/work" className="link-rule">Work</Link> / {p.index} / {p.kind}
          </>
        }
      />
      <div className={`relative h-[78vw] max-h-[52rem] min-h-[20rem] border-t sm:h-[56vw] ${lineClass[p.ground]} ${groundClass[p.ground]}`}>
        <Scene mode="hero" />
      </div>

      {/* 2. facts */}
      <dl className={`gutter grid gap-x-10 gap-y-6 border-y border-ink/20 py-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 ${p.ground === "ice" ? "bg-snow" : "bg-ice"}`}>
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="data text-ink/70">{k}</dt>
            <dd className="mt-1 text-lg font-medium tracking-[-0.01em]">{v}</dd>
          </div>
        ))}
        {p.links && (
          <div>
            <dt className="data text-ink/70">{p.links.length > 1 ? "Links" : "Link"}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-5 text-lg font-medium tracking-[-0.01em]">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5">
                  <span className="link-rule">{l.label}</span>
                  <Arrow className="h-3.5 w-3.5" />
                </a>
              ))}
            </dd>
          </div>
        )}
      </dl>

      {/* 3. the story */}
      <Story slug={p.slug} ground={p.ground} chapters={p.chapters} />

      {extra && (
        <section aria-labelledby="extra-h" className="gutter border-t border-ink/20 bg-snow py-16 md:py-24">
          <h2 id="extra-h" className="text-[clamp(2.25rem,3.8vw,3.75rem)] font-medium leading-[0.98] tracking-[-0.04em]">
            {extra.title}
          </h2>
          <div className="mt-10 max-w-5xl">
            <extra.Component />
          </div>
        </section>
      )}

      {/* 4. numbers, very large */}
      <section aria-labelledby="numbers-h" className="bg-granite text-snow">
        <h2 id="numbers-h" className="data gutter pt-10 text-mist md:pt-14">In numbers</h2>
        <dl className="gutter grid gap-x-10 pb-6 pt-4 md:grid-cols-2 md:pb-10">
          {p.numbers.map((n) => (
            <div key={n.label} className="flex flex-col-reverse justify-end gap-3 border-b border-snow/15 py-8 last:border-b-0 md:py-12 md:[&:nth-last-child(-n+2)]:border-b-0 md:[&:nth-child(odd):last-child]:col-span-2">
              <dt className="max-w-[26ch] text-xl font-medium tracking-[-0.015em] text-mist">{n.label}</dt>
              <dd className="text-[clamp(4rem,12.5vw,12.5rem)] font-medium leading-[0.84] tracking-[-0.055em]">{n.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 5. built with */}
      <section aria-labelledby="stack-h" className="gutter grid gap-x-10 gap-y-8 bg-snow py-16 md:py-24 lg:grid-cols-12">
        <h2 id="stack-h" className="text-[clamp(2.25rem,3.8vw,3.75rem)] font-medium leading-[0.98] tracking-[-0.04em] lg:col-span-4">
          Built with
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="grid border-t border-ink/25 sm:grid-cols-2 sm:gap-x-10">
            {p.tech.map((t) => (
              <li key={t} className="flex items-center gap-3 border-b border-ink/25 py-3.5 font-medium">
                <TechLogo name={t} className="h-[1.125rem] w-[1.125rem]" />
                {t}
              </li>
            ))}
          </ul>
          <a href="#contact" className="group mt-10 flex max-w-md items-center justify-between bg-jacket px-5 py-4 text-lg font-medium transition-colors duration-300 hover:bg-ink hover:text-snow">
            Discuss a project like this
            <Arrow className="h-5 w-5 rotate-90 transition-transform duration-500 ease-out-expo group-hover:translate-y-1" />
          </a>
        </div>
      </section>

      {/* 6. onward */}
      <Link href={`/work/${next.slug}`} className="group gutter block bg-ice py-12 transition-colors duration-500 hover:bg-snow md:py-16">
        <span className="data text-ink/70">Next project / {next.index}</span>
        <span className="mt-4 flex items-end justify-between gap-6">
          <span className="min-w-0">
            <span className="display block break-words text-[clamp(2.25rem,8vw,8rem)]">{next.name}</span>
            <span className="mt-3 block text-xl font-medium tracking-[-0.015em] text-ink/70">{next.kind}</span>
          </span>
          <Arrow className="mb-2 h-[clamp(2.5rem,6vw,6rem)] w-[clamp(2.5rem,6vw,6rem)] shrink-0 transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:translate-x-2" />
        </span>
      </Link>
    </article>
  );
}
