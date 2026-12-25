import { memo, type CSSProperties } from "react";
import type { WallPage } from "./data";
import styles from "./scene.module.css";

/** One copy of the template: heading in both languages, three lines, a call-to-action block. */
function Page({ page }: { page: WallPage }) {
  const style = {
    "--d": page.print,
    "--w": page.wave,
    "--fx": page.fromX,
    "--fy": page.fromY,
  } as CSSProperties;

  return (
    <div className={styles.page} style={style} data-role={page.role} data-late={page.late ? "" : undefined}>
      <span className={`${styles.heading} ${styles.en}`}>{page.en}</span>
      <span className={`${styles.heading} ${styles.nl}`}>{page.nl}</span>
      <span className={styles.lines} />
    </div>
  );
}

/** The wall of pages. It never re-renders: the phase on the stage drives it through CSS. */
function Wall({ pages }: { pages: WallPage[] }) {
  return (
    <div className={styles.wall}>
      {pages.map((page) => (
        <Page key={page.key} page={page} />
      ))}
    </div>
  );
}

export default memo(Wall);
