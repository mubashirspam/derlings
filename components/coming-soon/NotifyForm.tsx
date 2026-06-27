"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/config";
import styles from "./NotifyForm.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NotifyForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function notify() {
    const value = email.trim();
    if (!EMAIL_RE.test(value)) return;

    const subject = encodeURIComponent("Notify me when Derlings launches");
    const body = encodeURIComponent(
      `Hi Derlings team,\n\nPlease let me know the moment you launch.\nMy email: ${value}\n\nThank you!`,
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setDone(true);
  }

  if (done) {
    return (
      <p className={styles.thanks}>
        Thank you &mdash; we&rsquo;ll be in touch the moment we launch.
      </p>
    );
  }

  return (
    <div className={styles.notify}>
      <input
        type="email"
        inputMode="email"
        placeholder="Your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && notify()}
        aria-label="Email address"
      />
      <button type="button" onClick={notify}>
        Notify me
      </button>
    </div>
  );
}
