import styles from "./scene.module.css";

/**
 * The lit path: out of the first page's button, down the gap between pages, through the
 * second page's button and into the page that lifted forward. A small square walks it.
 */
export default function Route() {
  return (
    <>
      <span className={`${styles.leg} ${styles.legA}`} />
      <span className={`${styles.leg} ${styles.legB}`} />
      <span className={`${styles.leg} ${styles.legC}`} />
      <span className={`${styles.leg} ${styles.legD}`} />
    </>
  );
}

export function Visitor() {
  return <span className={styles.visitor} />;
}
