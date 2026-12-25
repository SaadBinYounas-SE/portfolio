"use client";

import { SOURCE, cities, usd, type City } from "./data";
import styles from "./scene.module.css";

/** Real buttons for choosing a city, plus the lines a screen reader needs. */
export default function CityPicker({ city, onPick }: { city: City; onPick: (id: string) => void }) {
  return (
    <div className={styles.controlsRoot}>
      <p className="sr-only">{SOURCE}</p>
      <p className="sr-only" aria-live="polite">
        {`${city.name}: you keep ${usd(city.kept)} of ${usd(city.salary)}`}
      </p>
      <div className={styles.picker} role="group" aria-label="City">
        <p className={`data ${styles.pickerLabel}`} aria-hidden>
          City
        </p>
        {cities.map((c) => {
          const selected = c.id === city.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={selected}
              aria-label={c.name}
              className={`${styles.cityBtn} ${selected ? styles.cityBtnOn : ""}`}
              onClick={() => onPick(c.id)}
            >
              <span className={styles.short}>{c.short}</span>
              <span className={styles.long}>{c.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
