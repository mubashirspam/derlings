import { fontVariables } from "@/lib/fonts";
import { CONTACT } from "@/lib/config";
import { AuroraBackground } from "./AuroraBackground";
import { Sprinkles } from "./Sprinkles";
import { WaxSeal } from "./WaxSeal";
import { Countdown } from "./Countdown";
import { NotifyForm } from "./NotifyForm";
import styles from "./ComingSoon.module.css";

export function ComingSoon() {
  return (
    <main className={`${fontVariables} ${styles.stage}`}>
      <AuroraBackground />
      <Sprinkles />

      <section className={styles.label}>
        <span className={`${styles.corner} ${styles.tl}`} aria-hidden />
        <span className={`${styles.corner} ${styles.tr}`} aria-hidden />
        <span className={`${styles.corner} ${styles.bl}`} aria-hidden />
        <span className={`${styles.corner} ${styles.br}`} aria-hidden />

        <WaxSeal />

        <p className={styles.eyebrow}>Est. 2026 — Handcrafted in India</p>

        <h1 className={styles.wordmark}>Derlings</h1>
        <svg className={styles.swash} viewBox="0 0 280 24" aria-hidden>
          <path d="M6 16 C70 4, 150 4, 274 14 C200 18, 120 20, 6 16 Z" />
        </svg>

        <p className={styles.kicker}>Packed Desserts</p>

        <h2 className={styles.headline}>
          Something sweet
          <br />
          is on its way.
        </h2>
        <p className={styles.tagline}>
          Small-batch desserts, sealed fresh and made to arrive at their best.
          Our doors open soon — be the first to taste.
        </p>

        <Countdown />
        <NotifyForm />

        <div className={styles.contact}>
          <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
          <span className={styles.sep} aria-hidden>
            ·
          </span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
      </section>
    </main>
  );
}
