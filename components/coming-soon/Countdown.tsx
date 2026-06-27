"use client";

import { useCountdown, type TimeLeft } from "./useCountdown";
import styles from "./Countdown.module.css";

const UNITS: { label: string; key: keyof TimeLeft }[] = [
  { label: "Days", key: "days" },
  { label: "Hours", key: "hours" },
  { label: "Minutes", key: "minutes" },
  { label: "Seconds", key: "seconds" },
];

export function Countdown() {
  const time = useCountdown();

  return (
    <div className={styles.countdown} role="timer" aria-live="off">
      {UNITS.map(({ label, key }) => (
        <div className={styles.unit} key={label}>
          <span className={styles.num}>
            {time ? String(time[key]).padStart(2, "0") : "--"}
          </span>
          <span className={styles.lbl}>{label}</span>
        </div>
      ))}
    </div>
  );
}
