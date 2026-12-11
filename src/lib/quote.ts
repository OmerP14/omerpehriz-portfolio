export const NEED_IDS = ["corporate", "cms", "panel", "mobile", "ai"] as const;
export type NeedId = (typeof NEED_IDS)[number];

export const QUOTE_EVENT = "quote:needs";
const STORAGE_KEY = "quote-needs";

export function isNeedId(value: unknown): value is NeedId {
  return typeof value === "string" && (NEED_IDS as readonly string[]).includes(value);
}

/** Carries the chosen needs to the quote form and brings it into view. */
export function requestQuote(needs: NeedId[]) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(needs));
  } catch {
    /* storage can be unavailable in private modes; the event still carries the data */
  }
  window.dispatchEvent(new CustomEvent<NeedId[]>(QUOTE_EVENT, { detail: needs }));
  const form = document.getElementById("teklif");
  if (form) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => document.getElementById("quote-name")?.focus({ preventScroll: true }), reduce ? 0 : 650);
  } else {
    window.location.hash = "teklif";
  }
}

export function readStoredNeeds(): NeedId[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isNeedId) : [];
  } catch {
    return [];
  }
}
