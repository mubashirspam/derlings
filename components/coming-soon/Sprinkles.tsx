import styles from "./Sprinkles.module.css";

// Deterministic positions => no client/server hydration mismatch.
const DOTS = ["d1", "d2", "d3", "d4", "d5", "d6", "d7"] as const;

export function Sprinkles() {
  return (
    <div className={styles.sprinkles} aria-hidden>
      {DOTS.map((dot) => (
        <span key={dot} className={`${styles.dot} ${styles[dot]}`} />
      ))}
    </div>
  );
}
