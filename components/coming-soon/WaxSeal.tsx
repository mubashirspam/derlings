import styles from "./WaxSeal.module.css";

export function WaxSeal() {
  return (
    <div className={styles.seal} aria-hidden>
      <svg viewBox="0 0 120 120" width="100%" height="100%">
        <defs>
          <path id="arc" d="M60,60 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <circle cx="60" cy="60" r="54" className={styles.ring} />
        <circle cx="60" cy="60" r="46" className={styles.fill} />
        <circle cx="60" cy="60" r="40" className={styles.inner} />
        <text className={styles.text}>
          <textPath href="#arc" startOffset="0%">
            · COMING SOON · HANDCRAFTED ·
          </textPath>
        </text>
        <text x="60" y="66" textAnchor="middle" className={styles.monogram}>
          D
        </text>
      </svg>
    </div>
  );
}
