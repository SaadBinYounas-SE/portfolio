import { pathTitles, startLabel } from "./data";
import styles from "./scene.module.css";

/**
 * The page in focus. As the lone template it is blank: a bar for a heading and an empty button.
 * As the page that lifts forward it is lit, with a Dutch heading and the "Start free" button.
 */
export default function FocusPage() {
  return (
    <div className={styles.focus}>
      <div className={styles.focusHead}>
        <div className={styles.focusBar} />
        <span className={styles.focusTitle}>{pathTitles.lifted.nl}</span>
      </div>
      <span className={styles.focusLines} />
      <span className={`data ${styles.part} ${styles.partHeading}`}>Heading</span>
      <span className={`data ${styles.part} ${styles.partText}`}>Lines</span>
      <span className={`data ${styles.part} ${styles.partButton}`}>Button</span>
      <div className={styles.focusCta}>
        <span className={styles.focusCtaLabel}>{startLabel}</span>
      </div>
    </div>
  );
}
