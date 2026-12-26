import { numbers } from "@/data/profile";

/** Six figures directly under the hero: three by two on desktop, two by three on phones. */
export default function NumbersStrip() {
  return (
    <section aria-label="In numbers" className="bg-ink text-snow">
      <dl className="grid grid-cols-2 lg:grid-cols-3">
        {numbers.map((n) => (
          <div
            key={n.label}
            className="flex flex-col-reverse justify-end gap-3 border-b border-r border-snow/15 px-[var(--gutter)] py-8 max-lg:even:border-r-0 md:py-11 lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-last-child(-n+3)]:border-b-0 max-lg:[&:nth-last-child(-n+2)]:border-b-0"
          >
            <dt className="data max-w-[22ch] text-mist">{n.label}</dt>
            <dd className="text-[clamp(2.5rem,7.2vw,7rem)] font-medium leading-[0.9] tracking-[-0.045em]">{n.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
