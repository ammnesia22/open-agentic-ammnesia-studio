// Ammnesia Studio page state and operations. The manual UI and the agent
// actions call these same methods, so both share one set of rules.
export class App {
  static page = {
    version: 0,
    briefs: [],
    catalog: [
      { id: "ai-video-director", name: "AI Video Director", priceUsd: 9.99, summary: "Storyboard, character lock, camera, light, sound and generator-ready prompts for short AI animal stories." },
      { id: "viral-content-hunter", name: "Viral Content Hunter", priceUsd: 7.99, summary: "Finds repeatable short-form hooks and formats from public trend signals, with honest KPI rules." },
      { id: "website-bug-hunter", name: "Website Bug Hunter", priceUsd: 9.99, summary: "Checks your own website for broken links, missing security headers, TLS and speed issues, ranked by severity." },
      { id: "motion-control-director", name: "Motion Control Director", priceUsd: 14.99, summary: "Transfers pose and movement from a reference video to a character with MediaPipe pose extraction." },
      { id: "picture-book-producer", name: "Picture Book Producer", priceUsd: 12.99, summary: "Turns one original character into a bilingual five-episode picture e-book, print-ready PDF." }
    ],
    getState() {
      return JSON.parse(JSON.stringify({ version: this.version, catalog: this.catalog, briefs: this.briefs,
        cannotDo: ["take payment", "publish or post content", "guarantee virality or income", "scan websites the visitor does not own"] }));
    },
    catalogIds() { return this.catalog.map((c) => c.id); },
    scoreHook(hook) {
      const text = String(hook || "").trim();
      if (!text) return { ok: false, reason: "Give me the hook text to score." };
      let score = 0; const notes = [];
      if (/\d/.test(text)) { score += 25; notes.push("contains a concrete number"); } else notes.push("add a concrete number");
      if (text.length <= 90) { score += 25; notes.push("short enough for a first line"); } else notes.push("shorten it under 90 characters");
      if (/\?|which|who|what|why/i.test(text)) { score += 25; notes.push("invites an answer"); } else notes.push("end with an easy choice question");
      if (/never|no one|first|last|lost|found|alone|missing/i.test(text)) { score += 25; notes.push("has emotional tension"); } else notes.push("add tension: lost, alone, first, never");
      return { ok: true, hook: text, score, notes };
    },
    bugChecklist(url) {
      let parsed;
      try { parsed = new URL(String(url || "")); } catch { return { ok: false, reason: "Give a full website URL, for example https://example.com." }; }
      if (!/^https?:$/.test(parsed.protocol)) return { ok: false, reason: "Only http or https URLs can be checked." };
      return { ok: true, url: parsed.href, checks: [
        "HTTP status and redirect chain", "TLS version and certificate days left",
        "Security headers: HSTS, CSP, X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy",
        "Title, viewport and image alt text", "Internal links returning 404",
        "Response time"], note: "Only scan websites you own or have written permission to test." };
    },
    createBrief({ skillId, goal }) {
      const skill = this.catalog.find((c) => c.id === skillId);
      if (!skill) return { ok: false, reason: "Unknown skill id. Read the studio state first." };
      const cleanGoal = String(goal || "").trim();
      if (cleanGoal.length < 8) return { ok: false, reason: "Describe the goal in at least a short sentence." };
      const brief = { id: `brief-${this.briefs.length + 1}`, skillId, skillName: skill.name, goal: cleanGoal, status: "draft" };
      this.briefs.push(brief); this.version += 1;
      if (typeof document !== "undefined") App.renderBriefs();
      return { ok: true, brief, version: this.version };
    }
  };
  static renderBriefs() {
    const list = document.querySelector("#brief-list");
    if (!list) return;
    list.innerHTML = App.page.briefs.length
      ? App.page.briefs.map((b) => `<li><strong>${b.skillName}</strong> — ${b.goal.replace(/</g, "&lt;")} <em>(${b.status})</em></li>`).join("")
      : "<li>No briefs yet. Ask the assistant to create one.</li>";
  }
}
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector("#catalog");
    if (grid) grid.innerHTML = App.page.catalog.map((c) =>
      `<article class="card"><h3>${c.name}</h3><p>${c.summary}</p><p class="price">US$${c.priceUsd.toFixed(2)}</p></article>`).join("");
    App.renderBriefs();
    document.querySelector("#score-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const r = App.page.scoreHook(document.querySelector("#hook-input").value);
      document.querySelector("#score-output").textContent = r.ok ? `Score ${r.score}/100 — ${r.notes.join("; ")}.` : r.reason;
    });
  });
}
