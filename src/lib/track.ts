// Measurement layer. It ONLY records events into window.dataLayer, in memory.
// No analytics or advertising tag is loaded by this site, so nothing leaves the
// browser. If GA4 / Google Ads / Meta are added later, load them through a
// consent mechanism first (see docs/legal/compliance-matrix.md, docs/reports/seo.md).
//
// Events:
//   cta_click          { label }            a "send production details" button
//   contact_click      { method }           tel: / WhatsApp / mailto: link (a click, not a lead)
//   video_open         { video_id, title }  a work opened in the player
//   work_filter        { category }
//   lead_form_success  { production_type }  the endpoint accepted the form: the only real conversion
//   lead_form_error    { reason }

type Params = Record<string, string | number | boolean | undefined>;
declare global { interface Window { dataLayer?: Params[] } }

export function track(event: string, params: Params = {}) {
  (window.dataLayer ??= []).push({ event, ...params });
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const STORE = "replay_attribution";

/** First touch of this browser session: UTM tags, landing path and referring site
 *  (domain only). Kept in sessionStorage, cleared when the tab closes, and sent
 *  only together with a contact form the visitor chooses to submit. */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(STORE)) return;
    const q = new URLSearchParams(location.search);
    const a: Record<string, string> = { landing: location.pathname };
    for (const k of UTM_KEYS) { const v = q.get(k); if (v) a[k] = v.slice(0, 100); }
    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host !== location.hostname) a.referrer = host;
    }
    sessionStorage.setItem(STORE, JSON.stringify(a));
  } catch { /* storage blocked: attribution is optional */ }
}

export function getAttribution(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem(STORE) ?? "{}"); } catch { return {}; }
}

/** One delegated listener for the click events above. */
export function initClickTracking() {
  document.addEventListener("click", (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("a, button");
    if (!el) return;
    const href = el.getAttribute("href") ?? "";
    if (href.startsWith("tel:")) track("contact_click", { method: "phone" });
    else if (href.includes("wa.me/")) track("contact_click", { method: "whatsapp" });
    else if (href.startsWith("mailto:")) track("contact_click", { method: "email" });
    if (el.dataset.track === "cta_click") track("cta_click", { label: el.dataset.trackLabel });
    if (el.hasAttribute("data-video-open")) track("video_open", { video_id: el.dataset.id, title: el.dataset.title });
    if (el.dataset.filter) track("work_filter", { category: el.dataset.filter });
  }, { capture: true });
}
