import Link from "next/link";
import { about } from "@/data/profile";
import Arrow from "./Arrow";

export default function AboutTeaser() {
  return (
    <section aria-labelledby="about-h" className="bg-ice">
      <div className="gutter pb-16 pt-20 md:pt-28">
        <h2 id="about-h" className="display text-[clamp(3.25rem,9vw,9rem)]">
          Build, launch, grow
        </h2>

        <ol className="mt-12 grid border-t border-ink/35 md:mt-16 md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <li
              key={p.title}
              className="border-b border-ink/35 py-7 md:border-b-0 md:border-r md:px-8 md:py-9 md:first:pl-0 md:last:border-r-0"
            >
              <span className="data text-ink/70">0{i + 1}</span>
              <h3 className="mt-3 text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-none tracking-[-0.035em]">{p.title}</h3>
              <p className="mt-4 max-w-[30ch] text-lg">{p.detail}</p>
            </li>
          ))}
        </ol>

        <p className="mt-12 max-w-[52ch] text-[1.375rem] font-medium leading-[1.3] tracking-[-0.015em]">{about.paragraphs[2]}</p>
        <Link href="/about" className="group mt-8 inline-flex items-center gap-2 text-lg font-medium">
          <span className="link-rule">Experience, stack and education</span>
          <Arrow className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
