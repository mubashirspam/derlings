/**
 * Site-wide configuration for the Derlings "coming soon" page.
 * Edit LAUNCH_DATE to change the countdown target.
 */

// Launch target (IST offset). Update when the real date is set.
export const LAUNCH_DATE = new Date("2026-07-28T10:00:00+05:30");

export const CONTACT = {
  phone: "+91 81578 17816",
  phoneRaw: "+918157817816",
  email: "derlings@gmail.com",
} as const;
