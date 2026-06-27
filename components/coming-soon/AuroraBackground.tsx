import styles from "./AuroraBackground.module.css";

// Flowing blue/purple/pink/cyan gradient blobs — Gemini-style animated backdrop.
const BLOBS = ["b1", "b2", "b3", "b4", "b5"] as const;

export function AuroraBackground() {
  return (
    <div className={styles.aurora} aria-hidden>
      {BLOBS.map((blob) => (
        <span key={blob} className={`${styles.blob} ${styles[blob]}`} />
      ))}
    </div>
  );
}
