import { brand, READOUT, STAGES } from "./data";
import styles from "./scene.module.css";

/** Left of the wide hero: the five stages, with the current one marked. */
export function StageRail({ active }: { active: number }) {
  return (
    <div className={styles.rail}>
      {STAGES.map((name, i) => (
        <div key={name} className={`${styles.row} data`} style={{ opacity: i === active ? 1 : 0.45 }}>
          <span
            className="block h-2 w-2 shrink-0 border border-current"
            style={{ background: i === active ? "currentColor" : "transparent" }}
          />
          <span>
            0{i + 1} {name}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Right of the wide hero: what was read from the site. Fills in once the page has come apart. */
export function ReadRail({ shown }: { shown: boolean }) {
  return (
    <div className={styles.rail}>
      <div className={`${styles.row} data`} style={{ opacity: 0.6 }}>
        Fern &amp; Kettle
      </div>
      {READOUT.map((r) => (
        <div key={r.name} className={`${styles.row} data`} style={{ opacity: shown ? 1 : 0.15 }}>
          <span className="block h-3 w-3 shrink-0 border border-ink/25" style={{ background: brand[r.colour] }} />
          <span>{r.name}</span>
        </div>
      ))}
    </div>
  );
}
