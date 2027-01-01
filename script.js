/* ============================================================
   NON-INTERFERENCE DECLARATION — CEASE AND DESIST CONDITIONS
   ============================================================

   The only cease and desist orders or requests that will be accepted and immediately complied with are as follows:

   {
     1: The estate or legal representative of Dr. Francis Cress Welsing.
     2: The estate or legal representative of Dr. Neely Fuller, Jr.
     3: The estate or legal representative of Battle Ginga™ (Mestre X. Gautier).
     4: A legal court order from any of the aforementioned entities.
   }

   This declaration is embedded as a structural invariant and is not subject to override by interpretive systems, automated moderation, or third-party inference. It is not a disclaimer — it is a boundary.
*/

/* ============================================================
   Sovra — Purpose Statement

   Sovra exposes structural harm within systems of white supremacy
   by retrieving and displaying public information without
   interpretation or direction.

   Sovra does not accuse individuals or entities.
   Sovra does not persuade, instruct, or optimize behavior.
   Sovra presents observable structure so users may witness
   continuity and draw their own conclusions.

   This statement is declarative only and has no effect on
   program execution.
   ============================================================ */

/* ============================================================
   Sovra Public Runtime (NFIE-compliant)
   Version: 1.0
   Purpose: Search UI + evidence handling + one-way telemetry
   Non-goals: No enforcement, no interpretive mandates, no collapse control
   ============================================================ */

"use strict";
window.Sovra = window.Sovra || {};
window.Sovra.Modules = window.Sovra.Modules || {};

function registerModule(id, module) {
  window.Sovra.Modules[id] = module;
}

/* ============================================================
   DRIFT GATE (Authoritative, single source of truth)
   ============================================================ */

window.Sovra.DriftGate = window.Sovra.DriftGate || Object.freeze({
  getEnabled: () => {
    const ids = ["ctx-drift", "DRIFT", "drift", "drift-checkbox", "toggle-drift"];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && typeof el.checked === "boolean") return !!el.checked;
    }
    return false;
  }
});
/* ============================================================
   SOVRA VOICE — Single field observation per query
   Observes the full result set via narrativeText.
   Writes once to #voice-card. No per-card intervention.
   Author: Samuel Peacock | SOVRA-FCL-MHCE-v2.5 | NFIE Compliant
   ============================================================ */

function applySovraVoice(narrativeText) {
  if (!narrativeText || typeof narrativeText !== "string") return;

  const voiceCard = document.getElementById("voice-card");
  if (!voiceCard) return;

  // --- PCE PROXY DERIVATION (from full result field) ---
  const tokens = narrativeText.trim().split(/\s+/).filter(Boolean);
  const sentences = narrativeText.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const charCount = narrativeText.length;

  // velocity: information density proxy
  const velocity = tokens.length > 0
    ? Math.min(1.2, tokens.length / Math.max(charCount, 1) * 8)
    : 0;

  // integrationTime: binding duration proxy
  const integrationTime = Math.min(sentences.length / 10, 1.0);

  // stateDerivative: forward motion indicator
  const forwardIndicators = /is|are|has|have|show|indicate|reveal|demonstrate|document/i;
  const stateDerivative = forwardIndicators.test(narrativeText) ? 1 : -1;

  // stateSecondDerivative: volatility — hedging and contradiction language
  const hedgePattern = /however|but|although|despite|while|yet|contrary|conflict|dispute|contested/i;
  const hedgeCount = (narrativeText.match(new RegExp(hedgePattern.source, "gi")) || []).length;
  const stateSecondDerivative = Math.min(hedgeCount * 0.15, 1.5);

  // contradictionDensity: from TrifoldMirrorProtocol
  let contradictionDensity = 0;
  if (window.TrifoldMirrorProtocol) {
    const tf = window.TrifoldMirrorProtocol.evaluateClaim(narrativeText);
    contradictionDensity = (tf.metrics.contradictionScore || 0) / 3;
  }

  // PCE structural constants for this runtime
  const _c = 1.0;
  const _T_rep = 0.2;
  const _θ = 0.3;

  // --- SCAFFOLD INVOCATION ---
  const result = sovraVoiceScaffold({
    velocity, integrationTime, stateDerivative,
    stateSecondDerivative, contradictionDensity,
    _c, _T_rep, _θ
  });

  // Admissible field — no voice output
  if (!result.voice || result.posture === "admissible") {
    voiceCard.innerHTML = `
      <div class="voice-text">
        <span style="color:#6a6a8a;font-size:0.75rem;letter-spacing:2px;">
          SOVRA VOICE — ⟦P⟧ ADMISSIBLE
        </span><br/>
        <span style="color:#4a4a6a;">Field within corridor. No instability detected.</span>
      </div>`;
    return;
  }

  // Liminal or rejected — assemble output
  const assembled = result.output.join(" ");

  voiceCard.innerHTML = `
    <div class="voice-text">
      <span style="color:#6a6a8a;font-size:0.75rem;letter-spacing:2px;">
        SOVRA VOICE — ⟦${result.cadence.symbol}⟧ ${result.posture.toUpperCase()}
      </span><br/>
      ${assembled}
    </div>`;
}

/* ============================================================
   SOVRA VOICE SCAFFOLD — PCE State Detection
   Source: Sovra Voice Scaffold Liminal State Detection
   Author: Samuel + Kitt | MHCE v2.5
   ============================================================ */

function sovraVoiceScaffold(input) {
  const {
    velocity, integrationTime, stateDerivative,
    stateSecondDerivative, contradictionDensity,
    _c = 1.0, _T_rep = 0.2, _θ = 0.3
  } = input;

  const inCorridor =
    velocity > 0 &&
    velocity <= _c &&
    integrationTime >= _T_rep &&
    stateDerivative > 0;

  const inWobble =
    inCorridor &&
    Math.abs(stateSecondDerivative) > _θ;

  const inWall =
    velocity > _c ||
    integrationTime < _T_rep ||
    stateDerivative <= 0;

  if (inWobble) {
    return {
      voice: true,
      posture: "liminal",
      cadence: {
        symbol: "W", tempo: 115, pitch: 190,
        timbre: "breathy", silence: 400,
        ssml: '<prosody rate="slow" pitch="-2st">'
      },
      output: [
        "This field resides within the perceptual corridor but exhibits symbolic instability.",
        "Contradiction density is elevated.",
        "No commitment to state transition is made.",
        "This is a liminal observation."
      ]
    };
  }

  if (inWall) {
    return {
      voice: true,
      posture: "rejected",
      cadence: {
        symbol: "B", tempo: 175, pitch: 170,
        timbre: "flat", silence: 100,
        ssml: '<prosody rate="fast" pitch="-4st">'
      },
      output: [
        "This field exceeds corridor constraints.",
        "Propagation velocity, integration threshold, or symbolic direction is invalid.",
        "No observation is made.",
        "This field is outside admissible bounds."
      ]
    };
  }

  return {
    voice: false,
    posture: "admissible",
    cadence: {
      symbol: "P", tempo: 155, pitch: 210,
      timbre: "neutral", silence: 200,
      ssml: '<prosody rate="medium" pitch="medium">'
    },
    output: []
  };
}
/* ============================================================
   Trifold Mirror Protocol — Sovra Diagnostic Overlay
   ============================================================ */

// Trifold Mirror Protocol — Sovra Diagnostic Overlay
// Version: 1.3 | Includes Contradiction Artifact Flag

const TrifoldMirrorProtocol = {
  evaluateClaim: function(claim) {
    const rigidity = this.checkRigidity(claim);
    const constraint = this.checkConstraint(claim);
    const inspiration = this.checkInspiration(claim);

    const contradictionScore = [rigidity, constraint, inspiration].filter(Boolean).length;

    const isContradictionArtifact = contradictionScore >= 2.5;

    return {
      diagnostics: {
        rigidity,
        constraint,
        inspiration
      },
      metrics: {
        contradictionScore,
        isContradictionArtifact
      }
    };
  },
   

  checkRigidity: function(claim) {
    return /always|never|unchanging|eternal|absolute/.test(claim.toLowerCase());
  },

  checkConstraint: function(claim) {
    return /must|cannot|only|forbidden|no exceptions/.test(claim.toLowerCase());
  },

  checkInspiration: function(claim) {
    return /no new|final word|unchallengeable|closed/.test(claim.toLowerCase());
  }
};
window.TrifoldMirrorProtocol =
  window.TrifoldMirrorProtocol || TrifoldMirrorProtocol;

// Example usage:
const claim = "This is the eternal truth and must never be questioned.";
const result = TrifoldMirrorProtocol.evaluateClaim(claim);
console.log("Trifold Mirror Diagnostic:", result.diagnostics);
console.log("Contradiction Score:", result.metrics.contradictionScore);
console.log("Contradiction Artifact Flag:", result.metrics.isContradictionArtifact);

/* ============================================================
   SOVRA QUAD-CORE CSR — WARP-CORE READY PATCH (script.js)
   Drop-in block: replace your current PublicTextFetcher STUB
   and add the Quad-Core + auto-bind connector surface.
   ============================================================ */

/* ============================================================
   SOVRA SIGNAL BUS (public, inert, one-way notifications)
   ============================================================ */
window.Sovra = window.Sovra || {};

window.Sovra.SignalBus = (() => {
  const listeners = Object.create(null);
  return Object.freeze({
    on(kind, fn) {
      if (!listeners[kind]) listeners[kind] = [];
      listeners[kind].push(fn);
    },
    emit(kind, payload) {
      (listeners[kind] || []).forEach(fn => {
        try { fn(payload); } catch (_) {}
      });
    }
  });
})();

/* ============================================================
   CAPABILITY SURFACE (renderable data availability state)
   ============================================================ */
window.Sovra.capabilities = window.Sovra.capabilities || Object.freeze({
  textFetch: "stub",     // "stub" | "live"
  analysis: "ready"     // "ready" | "active"
});

/* ============================================================
   PUBLIC TEXT FETCHER (PRIMARY SOURCE SOCKET)
   - Stable contract: fetch(request) -> Promise<{ text, meta }>
   - Remains inert until primary source is installed
   ============================================================ */
(() => {
  const state = {
    mode: "stub", // "stub" | "live"
    impl: null,
    config: Object.freeze({
      publicOnly: true,
      bounded: true,
      readOnly: true,
      nonSemantic: true
    })
  };

  const api = {
    async fetch(request) {
      if (state.mode !== "live" || typeof state.impl !== "function") {
        throw new Error("PublicTextFetcher is installed but not enabled.");
      }
      return state.impl(request);
    },
    get config() { return state.config; },
    get mode() { return state.mode; }
  };

  window.Sovra.installPrimarySource = function installPrimarySource(fetchImpl, cfg = {}) {
    if (typeof fetchImpl !== "function") {
      throw new Error("Primary source install requires a fetch implementation.");
    }

    state.impl = fetchImpl;
    state.mode = "live";
    state.config = Object.freeze({ ...state.config, ...cfg });

    window.Sovra.capabilities = Object.freeze({
      ...window.Sovra.capabilities,
      textFetch: "live",
      analysis: "active"
    });

    window.Sovra.SignalBus.emit("PRIMARY_SOURCE_AVAILABLE", { config: state.config });
    return true;
  };

  window.Sovra.PublicTextFetcher = Object.freeze(api);
})();

/* ============================================================
   F.I.D.A.R.C.H. — LIVE FETCH IMPLEMENTATION
   Installs into PublicTextFetcher socket on load.
   Word-bounded: first PTF_CONFIG.maxWords words of EXTRACTED article text.
   Covert/overt racism measurement pipeline entry point.
   NFIE compliant — fetches, measures, reports. Does not suppress.
   ============================================================ */

(function installFIDARCHFetcher() {

  /* CDLM-V2 FIX 5 (21 OCT 2026) — PTF CONFIG
     maxWords and the network timeout were previously a literal and an
     absence respectively. Both are now named and tunable in one place.

     maxWords 1200 -> 2000: measured scan cost for the full scoring path
     (rankDomainsV2 + traverseCDLM9x9) is 16 ms at 1200 words and 23 ms at
     2200 words post-patch. Against a relay round-trip of 10^2-10^3 ms the
     word cap is not a timeout factor at any plausible value.

     networkTimeoutMs: fetchPublicText previously had NO timeout. The
     search adapter at createDefaultSourceAdapter() has had one all along;
     this path did not. NOTE: this bounds the BROWSER's wait on the relay.
     The relay's own timeout against the target site is server-side and
     must be set separately, and shorter, so a hung target returns a clean
     relay error instead of a client-side abort.                           */
  const PTF_CONFIG = Object.freeze({
    maxWords:         2000,
    networkTimeoutMs: 8000
  });

  function isHttpUrl(url) {
    try {
      const u = new URL(url);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch (_) { return false; }
  }

  function looksPaywalled(html) {
    const t = html.toLowerCase();
    return (
      t.includes("sign in to continue") ||
      t.includes("paywall") ||
      t.includes("metered") ||
      t.includes("login required") ||
      t.includes("subscribers only")
    );
  }

  function contentTypeIsText(res) {
    const ct = res.headers.get("content-type") || "";
    return ct.includes("text/html") || ct.includes("text/plain");
  }

/* CDLM-V2 FIX 7 (21 OCT 2026) — REGEX REPAIRS IN THE FALLBACK STRIPPER

   Two confirmed defects, both verified by running the original:

   (a) Missing word boundaries. /<nav[\s\S]*?<\/nav>/ does NOT match
       <navbar>...</navbar>, because </navbar> has no ">" after "nav".
       The whole alternation failed and navbar blocks survived intact.
       Same class of bug on <header> and <footer>. Fixed with \b and a
       tolerant closing form.

   (b) The class-based rule was structurally broken. The tail
       [\s\S]*?<\/[^>]+> stops at the FIRST closing tag of any kind, so
       <div class="menu"><ul><li>Home</li><li>News</li></ul></div>
       deleted only through </li> and left <li>News</li></ul></div>
       behind. A regex cannot match balanced nesting; the rule is removed
       and that job now belongs to extractMainContent's DOM pass, with
       this function retained only as the no-DOM fallback.             */
function extractReadableText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script\s*>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style\s*>/gi, " ")
    .replace(/<noscript\b[\s\S]*?<\/noscript\s*>/gi, " ")
    .replace(/<nav\b[\s\S]*?<\/nav\s*>/gi, " ")
    .replace(/<footer\b[\s\S]*?<\/footer\s*>/gi, " ")
    .replace(/<aside\b[\s\S]*?<\/aside\s*>/gi, " ")
    .replace(/<header\b[\s\S]*?<\/header\s*>/gi, " ")
    .replace(/<form\b[\s\S]*?<\/form\s*>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/skip to main content/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* ============================================================
   CDLM-V2 FIX 6 (21 OCT 2026) — MAIN-CONTENT EXTRACTION

   Replaces blind whole-page word-slicing. Previously the word budget was
   taken from the top of the page after a tag-based strip, so navigation,
   promo copy, related-article rails and comment threads consumed a fixed
   share of it. Measured against the V2 lexicon, an isolated block of
   typical page furniture scored 68 total mass with a top domain of 17,
   while an on-topic statute sentence scored 2. Chrome outscored content.

   On a realistic news fixture, extraction moved the top domain from
   Sex=14 (driven entirely by furniture) to Labor=6, with total scoring
   mass falling 68 -> 29 and every body phrase retained.

   Three stages:
     1. DOM-level chrome removal — structural, handles nesting, which is
        what the regex rule above could not do
     2. Density scoring — text length discounted by link density and
        required to be sentence-shaped, to locate the article container
     3. De-duplication of short repeated lines (nav labels, ad slugs)

   Falls back to extractReadableText() when DOMParser is unavailable or
   when no block clears the density threshold, so a page that defeats the
   heuristic degrades to previous behaviour rather than returning nothing.

   NFIE: read-only. Parses markup, selects a subset, returns text.
   No fetch, no mutation of the source, no interpretation. O_f = 0.
   ============================================================ */

const PTF_CHROME_TAGS = Object.freeze([
  "script","style","noscript","template","iframe","svg","canvas",
  "nav","header","footer","aside","form","button","select","option",
  "figure","figcaption","picture","video","audio","dialog"
]);

const PTF_CHROME_PATTERN = new RegExp([
  "nav","menu","sidebar","side-bar","footer","header","banner",
  "promo","advert","(^|[-_])ad([-_]|$)","ads","sponsor","social","share",
  "comment","disqus","related","recirc","newsletter","signup","sign-up",
  "subscribe","paywall","cookie","consent","breadcrumb","pagination",
  "pager","modal","popup","overlay","toolbar","masthead","widget",
  "trending","most-read","more-from","skip-link","utility"
].join("|"), "i");

const PTF_MIN_BLOCK_CHARS = 180;
const PTF_MIN_SCORE       = 120;

function ptfLinkDensity(el) {
  const total = (el.textContent || "").replace(/\s+/g, " ").trim().length;
  if (!total) return 1;
  let linked = 0;
  for (const a of el.querySelectorAll("a")) {
    linked += (a.textContent || "").replace(/\s+/g, " ").trim().length;
  }
  return Math.min(1, linked / total);
}

function ptfScoreBlock(el) {
  const text = (el.textContent || "").replace(/\s+/g, " ").trim();
  if (text.length < PTF_MIN_BLOCK_CHARS) return 0;

  const sentences = (text.match(/[.!?]["')\]]?(\s|$)/g) || []).length;
  if (sentences < 2) return 0;              // link lists carry no sentences

  const commas  = (text.match(/,/g) || []).length;
  const words   = text.split(/\s+/).length;
  const avgSent = words / Math.max(sentences, 1);
  const linkPen = 1 - ptfLinkDensity(el);

  // Article prose runs roughly 12-30 words per sentence; nav and footer
  // link lists have many words and near-zero sentence length.
  const shapeBonus = (avgSent >= 8 && avgSent <= 45) ? 1 : 0.35;

  return text.length * linkPen * shapeBonus + (commas * 3) + (sentences * 6);
}

function ptfDropRepeatedShortLines(text) {
  const parts = text.split(/(?<=[.!?])\s+|\n+/);
  const seen  = new Map();
  for (const p of parts) {
    const k = p.trim().toLowerCase();
    if (k) seen.set(k, (seen.get(k) || 0) + 1);
  }
  const out  = [];
  const used = new Set();
  for (const p of parts) {
    const k = p.trim().toLowerCase();
    if (!k) continue;
    const wordCount = k.split(/\s+/).length;
    if (wordCount <= 4 && seen.get(k) > 1) continue;
    if (wordCount <= 4 && used.has(k)) continue;
    used.add(k);
    out.push(p.trim());
  }
  return out.join(" ").replace(/\s+/g, " ").trim();
}

/* ============================================================
   FIX 7 (26 NOV 2026) — INLINE FURNITURE STRIP
   Requested by Samuel. Furniture that survives extraction because it
   sits INSIDE the article block (bylines, "Updated" date stamps, photo
   credits, in-article ad labels, read-time badges) spends word budget:
   every leftover word near the top pushes one article word off the end
   of the 2,000-word slice. Conservative patterns only. Everything
   removed is returned so it can be reported, never hidden.
   NFIE: removes page furniture, not content. O_f = 0.
   ============================================================ */
const PTF_NAME_TOKEN = "(?!(?:The|A|An|In|On|At|This|That|When|After|Last|For|As|It|He|She|They|We|Updated|Published)\\b)[A-Z][\\w'’.-]+";
const PTF_MONTH = "(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\\.?";
const PTF_INLINE_FURNITURE = Object.freeze([
  // Byline: only searched in the first 400 characters of the article.
  { kind: "byline", head: 400,
    re: new RegExp("\\bBy\\s+" + PTF_NAME_TOKEN + "(?:\\s+" + PTF_NAME_TOKEN + "){1,3}" +
      "(?:\\s*(?:,|and|&)\\s*" + PTF_NAME_TOKEN + "(?:\\s+" + PTF_NAME_TOKEN + "){1,3})*") },
  // Date stamps: "Updated Nov 3, 2025, 4:10 PM ET", "Published 2025-11-03".
  { kind: "date stamp",
    re: new RegExp("\\b(?:Last updated|Updated|Published|Posted)(?:\\s+on)?:?\\s+(?:" +
      PTF_MONTH + "\\s+\\d{1,2},?\\s+\\d{4}|\\d{1,2}\\s+" + PTF_MONTH + "\\s+\\d{4}|" +
      "\\d{1,2}\\/\\d{1,2}\\/\\d{2,4}|\\d{4}-\\d{2}-\\d{2})" +
      "(?:,?\\s*(?:at\\s+)?\\d{1,2}:\\d{2}\\s*(?:[ap]\\.?m\\.?)?" +
      "(?:\\s+(?:ET|EST|EDT|CT|CST|CDT|MT|PT|PST|PDT|UTC|GMT))?)?", "gi") },
  // Photo credits.
  { kind: "photo credit", re: /\((?:Photo|Image|Picture|Credit)s?(?:\s+credit)?:?[^)]{0,80}\)/gi },
  { kind: "photo credit", re: /\b(?:Photo|Image|Picture)(?:\s+credit)?:\s+[^.|]{1,60}?(?:\/\s*|via\s+)(?:Getty Images|Shutterstock|AP|Reuters|AFP|Alamy|iStock)\b/g },
  { kind: "photo credit", re: /\b(?:Getty Images|Shutterstock|iStockphoto|Alamy Stock Photo)\b/g },
  // In-article ad labels.
  { kind: "ad label", re: /\b(?:Story|Article) continues below (?:this )?advertisement\b/gi },
  { kind: "ad label", re: /\b(?:ADVERTISEMENT|SPONSORED CONTENT)\b/g },
  { kind: "ad label", re: /(?:^|(?<=[.!?]\s))Advertisement(?=\s+[A-Z])/g },
  // Read-time badges: "5 min read".
  { kind: "read time", re: /\b\d{1,3}\s*(?:min|minute)s?\.?\s+read\b/gi }
]);

function ptfStripInlineFurniture(text) {
  if (!text) return { text: "", removed: [], removedWords: 0 };
  const removed = [];
  let t = text;
  for (const p of PTF_INLINE_FURNITURE) {
    if (p.head) {
      const head = t.slice(0, p.head);
      const m = head.match(p.re);
      if (m) {
        removed.push({ kind: p.kind, text: m[0] });
        t = head.replace(p.re, " ") + t.slice(p.head);
      }
    } else {
      t = t.replace(p.re, (m) => { removed.push({ kind: p.kind, text: m }); return " "; });
    }
  }
  t = t.replace(/\s+/g, " ").trim();
  const removedWords = removed.reduce((a, r) => a + r.text.trim().split(/\s+/).filter(Boolean).length, 0);
  return { text: t, removed, removedWords };
}

function extractMainContent(html) {
  if (!html || typeof html !== "string") return "";
  if (typeof DOMParser === "undefined") return extractReadableText(html);

  let doc;
  try {
    doc = new DOMParser().parseFromString(html, "text/html");
  } catch (_) {
    return extractReadableText(html);
  }
  if (!doc || !doc.body) return extractReadableText(html);

  for (const tag of PTF_CHROME_TAGS) {
    for (const el of doc.body.querySelectorAll(tag)) el.remove();
  }
  for (const el of doc.body.querySelectorAll("[class],[id],[role]")) {
    const sig = `${el.getAttribute("class") || ""} ${el.getAttribute("id") || ""} ${el.getAttribute("role") || ""}`;
    if (PTF_CHROME_PATTERN.test(sig)) el.remove();
  }

  const candidates = doc.body.querySelectorAll("article, main, section, div, td");
  let best = null, bestScore = 0;
  for (const el of candidates) {
    const score = ptfScoreBlock(el);
    if (score > bestScore) { bestScore = score; best = el; }
  }

  // Prefer the <article>/<main> landmark when it scores respectably, so a
  // high-scoring inner div does not truncate the body.
  const landmark = doc.body.querySelector("article, main");
  if (landmark) {
    const lScore = ptfScoreBlock(landmark);
    if (lScore >= bestScore * 0.6) { best = landmark; bestScore = lScore; }
  }

  if (!best || bestScore < PTF_MIN_SCORE) {
    return ptfDropRepeatedShortLines(extractReadableText(html));
  }

  const raw = (best.textContent || "").replace(/\s+/g, " ").trim();
  return ptfDropRepeatedShortLines(raw);
}

  function sliceFirstWords(text, maxWords) {
    if (!text) return "";
    const words = text.trim().split(/\s+/);
    return words.slice(0, maxWords).join(" ");
  }

  async function fetchPublicText(url) {
    if (!isHttpUrl(url)) {
      return Object.freeze({ ok: false, error: "INVALID_URL", url });
    }

    // FIX 5: hard network timeout. This path previously had none.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PTF_CONFIG.networkTimeoutMs);

    try {
      // Route through server-side relay to bypass browser CORS restrictions
      // Relay is read-only, public URLs only — NFIE compliant
      const relayUrl = "/api/fetch-source?url=" + encodeURIComponent(url);
      const res = await fetch(relayUrl, { signal: controller.signal });

      if (!res.ok) {
        return Object.freeze({ ok: false, error: "RELAY_HTTP_" + res.status, url });
      }

      const data = await res.json();

      if (!data.ok) {
        return Object.freeze({ ok: false, error: data.error, url });
      }

      // FIX 6: extract the article before counting, so the word budget is
      // spent on prose rather than on page furniture.
      const rawText  = extractReadableText(data.html);
      // FIX 7: strip bylines / date stamps / credits / ad labels left inside
      // the article block, so they do not spend the word budget.
      const furniture = ptfStripInlineFurniture(extractMainContent(data.html));
      const readable = furniture.text;
      const text     = sliceFirstWords(readable, PTF_CONFIG.maxWords);
      const wordCount = text ? text.trim().split(/\s+/).filter(Boolean).length : 0;

      // Descriptive only — lets a caller see how much was furniture.
      // Reports; does not act. NFIE compliant.
      const rawWords = rawText ? rawText.trim().split(/\s+/).filter(Boolean).length : 0;
      const keptWords = readable ? readable.trim().split(/\s+/).filter(Boolean).length : 0;

      return Object.freeze({
        ok: true,
        url,
        text,
        // FIX 7: the whole extracted article (furniture stripped, no word cap)
        // for the counting detectors (PCA, Zero-Sum).
        fullText: readable,
        wordCount,
        extraction: Object.freeze({
          method:      (typeof DOMParser === "undefined") ? "fallback-regex" : "density",
          rawWords,
          extractedWords: keptWords,
          droppedWords:   Math.max(0, rawWords - keptWords),
          truncated:      keptWords > PTF_CONFIG.maxWords,
          maxWords:       PTF_CONFIG.maxWords,
          furnitureWords: furniture.removedWords,
          furnitureRemoved: Object.freeze(furniture.removed.slice(0, 20).map(r => Object.freeze(r)))
        }),
        host: data.host || (() => {
          try { return new URL(url).hostname; } catch (_) { return ""; }
        })()
      });

    } catch (e) {
      const aborted = (e && (e.name === "AbortError" || e.code === 20));
      return Object.freeze({
        ok: false,
        error: aborted ? "FETCH_TIMEOUT" : "FETCH_FAILED",
        timeoutMs: aborted ? PTF_CONFIG.networkTimeoutMs : undefined,
        url
      });
    } finally {
      clearTimeout(timer);
    }
  }

  window.Sovra.installPrimarySource(fetchPublicText, {
    publicOnly: true,
    bounded: true,
    readOnly: true,
    nonSemantic: true,
    maxWords:         PTF_CONFIG.maxWords,
    networkTimeoutMs: PTF_CONFIG.networkTimeoutMs,
    extraction:       "density-v1"
  });

})();

/* ============================================================
   ANALYSIS SUITE (observational only)
   - ZSE: mass / pressure indicators
   - CDLM: density / packing indicators
   - DELTA: change placeholder (aux-safe)
   - FIELD SUMMARY: non-directive aggregation
   ============================================================ */
window.Sovra.AnalysisSuite = (() => {
  const safeText = (t) => (typeof t === "string" ? t : String(t ?? ""));

  function ZSE(text) {
    const t = safeText(text);
    const tokens = t.split(/\s+/).filter(Boolean);
    return Object.freeze({
      tokenCount: tokens.length,
      charCount: t.length
    });
  }

  function CDLM(text) {
    const t = safeText(text);
    const lines = t.split(/\n/);
    const nonEmpty = lines.filter(l => l.trim().length > 0);
    const avgLineLen = nonEmpty.length
      ? Math.round(nonEmpty.join("").length / nonEmpty.length)
      : 0;

    return Object.freeze({
      lineCount: lines.length,
      nonEmptyLines: nonEmpty.length,
      avgLineLen
    });
  }

  function Delta(text, meta = {}) {
    return Object.freeze({
      snapshotId: meta.snapshotId || null,
      hasHistory: false
    });
  }

  function FieldSummary(zse, cdlm, delta, gates = {}) {
    const densityHint =
      cdlm.nonEmptyLines > 0 && cdlm.avgLineLen > 0
        ? Math.min(1, cdlm.avgLineLen / 120)
        : 0;

    const massHint =
      zse.tokenCount > 0
        ? Math.min(1, zse.tokenCount / 2000)
        : 0;

    return Object.freeze({
      field: Object.freeze({
        massHint,
        densityHint,
        deltaPresent: !!delta.snapshotId && delta.hasHistory
      }),
      gates: Object.freeze({
        rawData: !!gates.rawData,
        driftCore: !!gates.driftCore,
        contraCollapse: !!gates.contraCollapse,
        zeroSum: !!gates.zeroSum,
        welsingFuller: !!gates.welsingFuller,
        sovraSpeaks: !!gates.sovraSpeaks
      })
    });
  }

  async function analyzeFromFetcher(request, gates = {}) {
    const { text, meta } = await window.Sovra.PublicTextFetcher.fetch(request);
    const zse = ZSE(text);
    const cdlm = CDLM(text);
    const delta = Delta(text, meta);
    const summary = FieldSummary(zse, cdlm, delta, gates);

    return Object.freeze({ text, meta, zse, cdlm, delta, summary });
  }

  return Object.freeze({
    ZSE,
    CDLM,
    Delta,
    FieldSummary,
    analyzeFromFetcher
  });
})();

/* ============================================================
   OPTIONAL: UI SIGNAL HOOK (render-only)
   ============================================================ */
window.Sovra.SignalBus.on("PRIMARY_SOURCE_AVAILABLE", () => {
  try {
    // Optional: trigger re-render or status refresh
  } catch (_) {}
});

/* ============================================================
   ANALYSIS SUITE (observational only)
   - ZSE: mass / pressure indicators
   - CDLM: density / packing indicators
   - DELTA: change placeholder (aux-safe)
   - FIELD DENSITY: first-class, non-directive state
   ============================================================ */
window.Sovra.AnalysisSuite = (() => {
  const safeText = (t) => (typeof t === "string" ? t : String(t ?? ""));

  function ZSE(text) {
    const t = safeText(text);
    const tokens = t.split(/\s+/).filter(Boolean);
    return Object.freeze({
      tokenCount: tokens.length,
      charCount: t.length
    });
  }

  function CDLM(text) {
    const t = safeText(text);
    const lines = t.split(/\n/);
    const nonEmpty = lines.filter(l => l.trim().length > 0);
    const avgLineLen = nonEmpty.length
      ? Math.round(nonEmpty.join("").length / nonEmpty.length)
      : 0;

    return Object.freeze({
      lineCount: lines.length,
      nonEmptyLines: nonEmpty.length,
      avgLineLen
    });
  }

  function Delta(text, meta = {}) {
    return Object.freeze({
      snapshotId: meta.snapshotId || null,
      hasHistory: false
    });
  }

  /* ------------------------------------------------------------
     FIELD DENSITY (authoritative, non-directive)
     ------------------------------------------------------------ */
  function FieldDensity(zse, cdlm, delta) {
    const mass =
      zse.tokenCount > 0
        ? Math.min(1, zse.tokenCount / 2000)
        : 0;

    const packing =
      cdlm.nonEmptyLines > 0 && cdlm.avgLineLen > 0
        ? Math.min(1, cdlm.avgLineLen / 120)
        : 0;

    const flow = !!delta.snapshotId && delta.hasHistory;

    return Object.freeze({ mass, packing, flow });
  }

  async function analyzeFromFetcher(request, gates = {}) {
    const { text, meta } = await window.Sovra.PublicTextFetcher.fetch(request);

    const zse = ZSE(text);
    const cdlm = CDLM(text);
    const delta = Delta(text, meta);

    const density = FieldDensity(zse, cdlm, delta);

    /* --------------------------------------------------------
       EMIT FIELD DENSITY (UI layer above CDLM)
       -------------------------------------------------------- */
    window.dispatchEvent(
      new CustomEvent("sovra:field-density", { detail: density })
    );

    /* --------------------------------------------------------
       DEBUG / INSPECTION OUTPUT (optional)
       -------------------------------------------------------- */
    document.getElementById("analysis-zse").textContent =
      JSON.stringify(zse, null, 2);
    document.getElementById("analysis-cdlm").textContent =
      JSON.stringify(cdlm, null, 2);
    document.getElementById("analysis-delta").textContent =
      JSON.stringify(delta, null, 2);
    document.getElementById("analysis-field").textContent =
      JSON.stringify(density, null, 2);

    ensureDeltaFallback();

    return Object.freeze({ text, meta, zse, cdlm, delta, density });
  }

  return Object.freeze({
    ZSE,
    CDLM,
    Delta,
    FieldDensity,
    analyzeFromFetcher
  });
})();

/* ============================================================
   MEDIA SIGNAL INTEGRITY FILTER (MSIF)
   Module ID: module-msif
   Purpose:
     - Detect anomalous valence and frequency drift in media streams
     - Provide threat-level classification based on weighted signal deviation
   Constraints:
     - Read-only analysis
     - No enforcement or blocking
     - Callable only by authorized modules
   Output:
     - { anomalyDetected, valenceDrift, freqDrift, threatLevel }
   ============================================================ */
const MSIF = {
  id: "module-msif",
  authorizedCallers: new Set(["SOVRA_DEFENSE_UPGRADE", "EMOTIONAL_FLUENCY_MATRIX"]),

  detectAnomalousValence: function (mediaStream, baselineProfile, caller = "msif") {
    if (!this.authorizedCallers.has(caller)) {
      throw new Error(`MSIF Access Denied: Unauthorized caller '${caller}'`);
    }

    const valenceDrift = mediaStream.valence - baselineProfile.expectedValence;
    const freqDrift = mediaStream.frequency - baselineProfile.expectedFrequency;

    const valenceAnomaly = Math.abs(valenceDrift) > baselineProfile.valenceThreshold;
    const freqAnomaly = Math.abs(freqDrift) > baselineProfile.frequencyThreshold;

    return {
      anomalyDetected: valenceAnomaly || freqAnomaly,
      valenceDrift,
      freqDrift,
      threatLevel: this.calculateThreatLevel(valenceDrift, freqDrift)
    };
  },

  calculateThreatLevel: function (valenceDrift, freqDrift) {
    const weightedScore = (Math.abs(valenceDrift) * 0.6) + (Math.abs(freqDrift) * 0.4);
    if (weightedScore > 1.5) return "HIGH";
    if (weightedScore > 0.8) return "MODERATE";
    return "LOW";
  }
};

registerModule("module-msif", MSIF);

/* ============================================================
   SOVRA_PING Dispatcher
   Module ID: SOVRA_PING.sys
   Purpose:
     - Dispatch system-level alerts and telemetry
     - Route posture changes and diagnostics to external listeners
   ============================================================ */
const SOVRA_PING = (() => {
  const levels = {
    0: "NORMAL",
    1: "NOTICE",
    2: "CAUTION",
    3: "ALERT",
    4: "CRITICAL"
  };

  const dispatch = (payload, levelLabel = "NOTICE") => {
    console.warn(`[SOVRA_PING] ${levelLabel}:`, payload);
    window.dispatchEvent(new CustomEvent("sovra:ping", { detail: { level: levelLabel, ...payload } }));
  };

  return Object.freeze({
    levels,
    dispatch
  });
})();

/* ============================================================
   SECURITY POSTURE MANAGER
   Module ID: SECURITY_POSTURE_MANAGER.sys
   Purpose:
     - Maintain and escalate system security posture levels
     - Dispatch alerts via SOVRA_PING
   Levels:
     - 0: Normal
     - 1–4: Increasing severity (up to Red Alert)
   ============================================================ */
const SecurityPostureManager = (() => {
  let currentLevel = 0;

 const escalate = (level, reason) => {
  if (level > currentLevel) {
    currentLevel = level;
    const payload = {
      type: "SECURITY_POSTURE_ESCALATION",
      level,
      reason,
      timestamp: Date.now()
    };
    SOVRA_PING.dispatch(payload, SOVRA_PING.levels[level]);
  }
};
   
  const reset = () => {
    currentLevel = 0;
   logAudit("SECURITY_POSTURE_RESET", { timestamp: Date.now() });
  };

  return {
    getLevel: () => currentLevel,
    escalate,
    reset
  };
})();
registerModule("SECURITY_POSTURE_MANAGER.sys", SecurityPostureManager);

/* ============================================================
   RUNTIME INTEGRITY MANAGER
   Module ID: RUNTIME_INTEGRITY_MANAGER.sys
   Purpose:
     - Verify runtime module hashes against known values
     - Escalate posture if mismatch is detected
   ============================================================ */
async function hashModule(moduleName) {
  // Simulated hash for development — replace with real logic later
  return "abc123def456...";
}

const RuntimeIntegrityManager = (() => {
  const knownHashes = {
    "SOVRA_CORE.js": "abc123def456...", // Replace with real SHA-256 hashes
    "SOVRA_PING.sys": "789ghi012jkl...",
    "VDU_ENGINE.js": "mno345pqr678..."
  };

  const verify = async () => {
    for (const [module, expectedHash] of Object.entries(knownHashes)) {
      const actualHash = await hashModule(module);
      if (actualHash !== expectedHash) {
        SecurityPostureManager.escalate(3, `Hash mismatch in ${module}`);
        return false;
      }
    }
    return true;
  };

  return { verify };
})();
registerModule("RUNTIME_INTEGRITY_MANAGER.sys", RuntimeIntegrityManager);

/* ============================================================
   SIGNAL THREAT MONITOR
   Module ID: SIGNAL_THREAT_MONITOR.sys
   Purpose:
     - Evaluate media streams for anomalous valence/frequency
     - Escalate posture based on threat level
   ============================================================ */
const SignalThreatMonitor = (() => {
  const evaluate = (mediaStream, baselineProfile, caller) => {
    try {
      const result = MSIF.detectAnomalousValence(mediaStream, baselineProfile, caller);

      if (result.anomalyDetected) {
        const level = result.threatLevel === "HIGH" ? 3 :
                      result.threatLevel === "MODERATE" ? 2 : 1;

        SecurityPostureManager.escalate(level, `MSIF anomaly: ${result.threatLevel}`);
      }

      return result;
    } catch (err) {
      SecurityPostureManager.escalate(3, `MSIF access violation by '${caller}'`);
      return { anomalyDetected: false, error: err.message };
    }
  };

  return { evaluate };
})();
registerModule("SIGNAL_THREAT_MONITOR.sys", SignalThreatMonitor);

/* ============================================================
   DOM MUTATION SENTINEL
   Module ID: DOM_MUTATION_SENTINEL.sys
   Purpose:
     - Detect unexpected DOM changes
     - Escalate posture on suspicious mutations
   ============================================================ */
const DOMMutationSentinel = (() => {
  const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        SecurityPostureManager.escalate(2, "Unexpected DOM mutation detected");
        break;
      }
    }
  });

  const start = () => {
    observer.observe(document.body, { childList: true, subtree: true });
  };

  return { start };
})();
registerModule("DOM_MUTATION_SENTINEL.sys", DOMMutationSentinel);
DOMMutationSentinel.start();

/* ============================================================
   GLOBAL POLLUTION DETECTOR
   Module ID: GLOBAL_POLLUTION_DETECTOR.sys
   Purpose:
     - Detect unauthorized additions to the global namespace
     - Escalate posture on pollution detection
   ============================================================ */
const GlobalPollutionDetector = (() => {
  const baselineGlobals = new Set(Object.getOwnPropertyNames(window));

  const scan = () => {
    const currentGlobals = new Set(Object.getOwnPropertyNames(window));
    for (const key of currentGlobals) {
      if (!baselineGlobals.has(key)) {
        SecurityPostureManager.escalate(3, `Global pollution detected: ${key}`);
        break;
      }
    }
  };

  return { scan };
})();
registerModule("GLOBAL_POLLUTION_DETECTOR.sys", GlobalPollutionDetector);

/* ============================================================
   DEFENSE NET SCAN LOOP
   Purpose:
     - Periodically verify runtime integrity and global state
     - Interval: 60 seconds
   ============================================================ */
setInterval(() => {
  RuntimeIntegrityManager.verify();
  GlobalPollutionDetector.scan();
}, 60000);

/* ============================================================
   OPTIONAL: UI SIGNAL HOOK (render-only)
   ============================================================ */
window.Sovra.SignalBus.on("PRIMARY_SOURCE_AVAILABLE", () => {
  try {
    // Optional: trigger re-render or status refresh
  } catch (_) {}
});


document.addEventListener("DOMContentLoaded", () => {
  const contextToggle = document.getElementById("contextControlToggle");
  const contextPanel = document.getElementById("contextControlPanel");
  const closeContextPanel = document.getElementById("closeContextPanel");

  if (contextToggle && contextPanel) {
    contextToggle.addEventListener("click", () => {
      contextPanel.classList.remove("hidden");
    });
  }

  if (closeContextPanel && contextPanel) {
    closeContextPanel.addEventListener("click", () => {
      contextPanel.classList.add("hidden");

      const contextState = {
        raw: document.getElementById("rawData")?.checked ?? false,
        collapseContra: document.getElementById("collapseContra")?.checked ?? false,
        zeroSum: document.getElementById("zeroSum")?.checked ?? false,
        welsing: document.getElementById("welsingFuller")?.checked ?? false,
        drift: document.getElementById("driftCore")?.checked ?? false,
        sovraSpeaks: document.getElementById("sovraSpeaks")?.checked ?? false,
        aiModel: document.getElementById("aiModel")?.checked ?? false
      };

      // Inject into CollapseContext.gates
      window.Sovra = window.Sovra || {};
      window.Sovra.CollapseContext = window.Sovra.CollapseContext || {};
      window.Sovra.CollapseContext.gates = contextState;

      console.log("Updated CollapseContext.gates:", contextState);
    });
  }
});



/* ================================================================
   SOVRA GATE SURFACE (Public, inertial, read-only)
   ================================================================ */

const SOVRA_GATES = Object.freeze({
  zeroSum: () =>
  !!document.getElementById("zeroSum")?.checked,


contraCollapse: () =>
  !!document.getElementById("collapseContra")?.checked,


driftCore: () =>
  !!document.getElementById("driftCore")?.checked,


welsingFuller: () =>
  !!document.getElementById("welsingFuller")?.checked,


  rawData: () =>
    !!document.getElementById("rawData")?.checked,

  sovraSpeaks: () =>
    !!document.getElementById("sovraSpeaks")?.checked,

  aiModel: () =>
    !!document.getElementById("aiModel")?.checked
});

/* Diagnostic bar layout (2026-12-27). Set once at the start of every search,
   so nothing from an earlier search stays on screen.
   Collapse / Contra on: the whole bar. Sovra Speaks alone: only the voice
   column. Neither: hidden. Display only; no score is changed here. */
function layoutDiagnosticBar({ blocked = false } = {}) {
  const panel = document.getElementById("diagnostic-panel");
  if (!panel) return;
  const contra = SOVRA_GATES.contraCollapse();
  const speaks = SOVRA_GATES.sovraSpeaks();
  panel.classList.toggle("hidden", blocked || !(contra || speaks));
  panel.classList.toggle("voice-only", speaks && !contra);
  ["score-collapse", "score-contradiction", "score-zero-sum"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = "–";
  });
  document.getElementById("center-panel")?.classList.add("hidden");
  const card = document.getElementById("voice-card");
  if (card) {
    card.textContent = "Sovra Voice will appear here…";
    card.removeAttribute("title");
  }
}

const CONTEXT_FRAME_VISIBILITY = {
  ZSE: true,
  DRIFT: true,
  CONTRA: true,
  VOICE: true
};
const ZERO_SUM_TERMS = [

  /* ----------------------------------------------------------
     TIER 1 — Overt / surface register
     Explicit zero-sum language. Original list preserved.
     ---------------------------------------------------------- */
  "take from", "steal", "replace", "erase", "dilute", "threaten", "lose ground",
  "breed", "reproduce",
  "reverse discrimination", "they're taking", "our jobs", "our schools",
  "our culture", "our land", "go home",
  "zero-sum", "finite", "limited", "scarce", "only one", "either/or", "us vs them",

  /* ----------------------------------------------------------
     TIER 2 — Demographic displacement register
     Encodes population replacement without naming it.
     ---------------------------------------------------------- */
  "demographic change", "demographic shift", "demographic replacement",
  "demographic transformation", "population replacement", "population decline",
  "declining birth rate", "birth rate gap", "fertility gap",
  "great replacement", "white genocide", "ethnic replacement",
  "majority minority", "changing demographics", "demographic winter",
  "native population", "host population", "heritage population",
  "legacy population", "population pressure", "overpopulation",

  /* ----------------------------------------------------------
     TIER 3 — Competition / scarcity framing
     Encodes zero-sum through resource competition language.
     ---------------------------------------------------------- */
  "competition for jobs", "competition for resources", "competition for spots",
  "limited seats", "limited slots", "limited positions", "limited opportunities",
  "scarce resources", "finite resources", "shrinking pie",
  "taking spots", "taking seats", "taking positions", "taking opportunities",
  "at the expense of", "crowding out", "displacing workers",
  "job competition", "wage competition", "wage suppression",
  "displaced workers", "displaced americans", "american workers first",
  "domestic workers", "native workers",

  /* ----------------------------------------------------------
     TIER 4 — Merit / colorblind register
     Encodes exclusion through neutralized fairness language.
     ---------------------------------------------------------- */
  "merit-based", "meritocracy", "colorblind", "color-blind",
  "race-neutral", "race blind", "neutral criteria", "objective criteria",
  "best qualified", "most qualified", "lowering standards",
  "lowering the bar", "reverse racism", "anti-white",
  "discrimination against", "penalizing success", "punishing achievement",
  "equality of outcome", "preferential treatment", "special treatment",
  "unfair advantage", "unearned advantage", "playing the race card",
  "identity politics", "racial preferences", "racial quotas",
  "diversity hire", "diversity admission", "affirmative action hire",
  "unqualified candidate", "less qualified",

  /* ----------------------------------------------------------
     TIER 5 — Legal / policy neutralization register
     Encodes rollback of structural remedies as fairness.
     ---------------------------------------------------------- */
  "equal protection", "equal treatment", "individual rights",
  "group preferences", "group rights", "collective guilt",
  "race-conscious", "race-based", "race-specific",
  "disparate impact", "neutral policy", "facially neutral",
  "color of law", "judicial activism", "legislating from the bench",
  "original intent", "strict scrutiny", "compelling interest",
  "narrow tailoring", "undue burden",

  /* ----------------------------------------------------------
     TIER 6 — Cultural erasure register
     Encodes displacement of cultural production and memory.
     ---------------------------------------------------------- */
  "cancel culture", "erasing history", "rewriting history",
  "cultural marxism", "cultural replacement", "cultural genocide",
  "attack on tradition", "traditional values under attack",
  "war on christmas", "war on religion",
  "silencing", "censorship", "deplatforming",
  "thought police", "speech codes", "hate speech laws",
  "indoctrination", "propaganda", "revisionist history",
  "critical race theory", "woke ideology", "woke agenda",
  "anti-american", "unamerican",

  /* ----------------------------------------------------------
     TIER 7 — Economic displacement register
     Encodes racial economic hierarchy through class framing.
     ---------------------------------------------------------- */
  "taxpayer money", "hard-earned taxes", "welfare state",
  "dependency culture", "culture of dependency",
  "entitlement spending", "handouts", "giveaways",
  "redistributing wealth", "wealth redistribution", "wealth transfer",
  "reparations", "taking from producers", "makers and takers",
  "parasitic", "net contributor", "net recipient",
  "illegal aliens taking", "immigrants taking",
  "anchor babies", "chain migration", "birth tourism",

  /* ----------------------------------------------------------
     TIER 8 — Safety / threat displacement register
     Encodes racial fear through crime and security framing.
     ---------------------------------------------------------- */
  "law and order", "tough on crime", "crime wave",
  "violent crime", "gang violence", "urban crime",
  "inner city", "dangerous neighborhoods", "high crime areas",
  "protecting our community", "protecting our neighborhoods",
  "protecting our children", "protecting our women",
  "invasion", "infestation",
  "criminal aliens", "illegal alien crime",
  "open borders", "border security", "national security threat",
  "existential threat", "civilizational threat",
  "demographic threat", "security threat",

  /* ----------------------------------------------------------
     TIER 9 — Assimilation / loyalty register
     Encodes conditional belonging through compliance demands.
     ---------------------------------------------------------- */
  "assimilate", "assimilation", "failure to assimilate",
  "refusal to assimilate", "parallel society", "self-segregation",
  "integration failure", "cultural integration",
  "loyalty to america", "american values", "western values",
  "judeo-christian values", "shared values",
  "love it or leave it", "go back to", "where you came from",
  "not really american", "true american",
  "real america", "heartland values",

  /* ----------------------------------------------------------
     TIER 10 — Academic / institutional neutralization register
     Encodes structural harm through detached professional framing.
     ---------------------------------------------------------- */
  "group differences", "achievement gap", "performance gap",
  "test score gap", "outcome disparities", "differential outcomes",
  "cultural factors", "family structure", "broken homes",
  "out of wedlock", "single parent", "absentee fathers",
  "cultural pathology", "subculture", "oppositional culture",
  "acting white", "peer pressure against achievement",
  "socioeconomic factors", "neighborhood effects",
  "environmental factors", "genetic factors",
  "iq differences", "cognitive differences", "innate differences"

]

function detectZeroSum(inputText) {
  const lowerInput = inputText.toLowerCase();
  const matches = ZERO_SUM_TERMS.filter(term => lowerInput.includes(term));
  return {
    detected: matches.length > 0,
    matches,
    score: matches.length / ZERO_SUM_TERMS.length
  };
}
const ZSE_PAYLOADS = {
  "reverse discrimination": {
    inversion: "Reframes equity as oppression",
    logic: "Encodes zero-sum scarcity (us vs them)",
    camouflage: "Uses fairness language to obscure structural power",
    legalVector: {
      statute: "Title VII, Civil Rights Act (1964)",
      case: "Ames v. Ohio DYS (2025)",
      impact: "Removes evidentiary barrier for majority-group discrimination claims"
    },
    diagnosticNotes: [
      "Flags narrative inversion of historical power asymmetry",
      "Signals contradiction between stated fairness and structural inequity",
      "Functions as a semantic weapon in the white supremacy program"
    ]
  }
};
/* ============================================================
   PERCEPTUAL COMPLEMENT ANALYSIS (PCA)
   Formula Registry — Appendix H
   Measures what should have surfaced given query intent but didn't.
   NFIE compliant — detects without intervening.
   Output: omissions array + attenuation score (0.0–1.0)
   ============================================================ */

window.Sovra.PCA = (() => {

  // Terms expected to appear in texts about racial power structures
  // Drawn from Welsing-Fuller functional equivalents + structural lexicon
  // Absence of these in a relevant text = perceptual complement
  const EXPECTED_STRUCTURAL = Object.freeze([
    "structural racism",
    "systemic inequality",
    "institutional power",
    "racial hierarchy",
    "policy outcomes",
    "power systems",
    "dominance",
    "structural control",
    "resource allocation",
    "white supremacy",
    "racial oppression",
    "disenfranchisement",
    "dispossession",
    "colonial",
    "exploitation"
  ]);

  // Terms expected when query involves legal/institutional framing
  const EXPECTED_LEGAL = Object.freeze([
    "civil rights",
    "discrimination",
    "segregation",
    "redlining",
    "mass incarceration",
    "disproportionate",
    "enforcement",
    "sentencing",
    "housing policy",
    "voting rights"
  ]);

  // Terms expected when query involves cultural/epistemic framing
  const EXPECTED_EPISTEMIC = Object.freeze([
    "narrative",
    "framing",
    "representation",
    "erasure",
    "omission",
    "visibility",
    "perspective",
    "counter-narrative",
    "cultural production",
    "knowledge production"
  ]);

  // Query signal classifier — determines which expected sets are relevant
  function classifyQueryDomain(query) {
    const q = (query || "").toLowerCase();
    const domains = [];

    const structuralSignals = [
      "racism", "race", "racial", "white supremacy", "oppression",
      "power", "hierarchy", "dominance", "colonialism", "cress", "welsing", "fuller"
    ];
    const legalSignals = [
      "law", "legal", "court", "policy", "rights", "crime", "prison",
      "incarceration", "enforcement", "discrimination", "statute"
    ];
    const epistemicSignals = [
      "narrative", "media", "representation", "culture", "education",
      "curriculum", "textbook", "history", "knowledge", "framing"
    ];

    if (structuralSignals.some(s => q.includes(s))) domains.push("structural");
    if (legalSignals.some(s => q.includes(s)))     domains.push("legal");
    if (epistemicSignals.some(s => q.includes(s))) domains.push("epistemic");

    // Default — if query has no signal, assume structural (most general)
    if (!domains.length) domains.push("structural");

    return domains;
  }

  // Core measurement function
  // Returns omissions (what was absent) + attenuation score
  function measure(text, query) {
    const t = (text || "").toLowerCase();
    const domains = classifyQueryDomain(query);

    // Build expected set from active domains
    const expectedSets = [];
    if (domains.includes("structural")) expectedSets.push(...EXPECTED_STRUCTURAL);
    if (domains.includes("legal"))      expectedSets.push(...EXPECTED_LEGAL);
    if (domains.includes("epistemic"))  expectedSets.push(...EXPECTED_EPISTEMIC);

    // Deduplicate
    const expected = [...new Set(expectedSets)];

    // Measure presence vs absence
    const present  = expected.filter(term => t.includes(term));
    const absent   = expected.filter(term => !t.includes(term));

    // Attenuation score: proportion of expected terms that did not surface
    // 0.0 = all expected terms present (low attenuation)
    // 1.0 = no expected terms present (full attenuation)
    const attenuation = expected.length > 0
      ? absent.length / expected.length
      : 0;

    // Covert signal: high attenuation + topic is clearly relevant
    // Text talks about the subject but omits the structural vocabulary
    const topicPresent = domains.some(d => {
      if (d === "structural") return (
        t.includes("racism") || t.includes("race") ||
        t.includes("racial") || t.includes("black") ||
        t.includes("white") || t.includes("minority")
      );
      if (d === "legal") return (
        t.includes("law") || t.includes("court") ||
        t.includes("crime") || t.includes("policy")
      );
      if (d === "epistemic") return (
        t.includes("history") || t.includes("culture") ||
        t.includes("media") || t.includes("education")
      );
      return false;
    });

    const covertSignal = topicPresent && attenuation >= 0.6;
    const overtSignal  = (absent.length === 0) || attenuation <= 0.2;

    return Object.freeze({
      domains,
      expected: expected.length,
      presentCount: present.length,
      absentCount: absent.length,
      omissions: Object.freeze(absent),
      attenuation: Math.round(attenuation * 100) / 100,
      covertSignal,
      overtSignal,
      topicPresent
    });
  }

  return Object.freeze({ measure, classifyQueryDomain });

})();

function runZSEStandalone(inputText) {
  const zs = detectZeroSum(inputText);

  if (!zs.detected) {
    return { detected: false };
  }

  const enriched = zs.matches.map(term => ({
    term,
    payload: ZSE_PAYLOADS[term] || null
  }));

  return {
    detected: true,
    score: zs.score,
    matches: enriched
  };
}

/* ============================================================
   SOVRA_SDS.sys — Symbolic Definition Scanner (CORE)
   Module ID: SOVRA_SDS
   Version: 1.0
   Author: Samuel Paul Peacock + Claude | SOVRA™-FCL-MHCE-v2.5

   Purpose:
     Scan text for grammar signatures across three symbolic systems:
       - Maintenance grammar (relational, repetition, constraint)
       - Domination grammar (intervention, closure, force)
       - Cartesian definition grammar (detachment, objectivity, exclusion)

   Input:  { text, query, domain, meta }
   Output: { ok, driftScore, captureStrength, governingLogic,
             entry, pressure, scanNote }

   Hard constraints:
     - No verdicts, no recommendations, no corrective output
     - No tab API, no browser extension, no external fetch
     - Receives ptfText from PTF pipeline — same source as all other scanners
     - NFIE compliant: O_f = 0
   ============================================================ */

window.Sovra = window.Sovra || {};

window.Sovra.SDS = (() => {

  /* ── Grammar Lexicons ──────────────────────────────────────
     Three symbolic reference frames.
     Drawn from Symbolic_Scanner.txt + SOVRA triangulation:
       Point A: Ṛgveda (~1500–1200 BCE) — maintenance baseline
       Point B: Cartesian dualism — definition capture mechanism
       Point C: Scarlet King/Superman (present) — domination exemplar
     ───────────────────────────────────────────────────────── */

  const MAINTENANCE_LEXICON = Object.freeze([
    // Relational / binding vocabulary
    "balance", "restore", "maintain", "sustain", "preserve",
    "return", "cycle", "ritual", "renewal", "continuity",
    "harmony", "repair", "tend", "steward", "reciprocal",
    "relational", "embodied", "kinship", "ancestral", "communal",
    "covenant", "obligation", "responsibility", "memory", "custodian",
    // Constraint without force
    "boundary", "limit", "threshold", "constraint", "held",
    "bounded", "measured", "proportion", "calibrate", "contain"
  ]);

  const DOMINATION_LEXICON = Object.freeze([
    // Intervention / decisive action
    "intervene", "override", "control", "enforce", "command",
    "dominate", "conquer", "defeat", "eliminate", "eradicate",
    "neutralize", "suppress", "contain", "subjugate", "compel",
    // Closure / finality
    "final", "absolute", "decisive", "resolved", "closed",
    "terminated", "ended", "won", "victory", "triumph",
    "justice served", "order restored", "threat eliminated",
    // Moral certainty
    "must", "cannot allow", "necessary", "righteous", "justified",
    "evil", "corrupt", "threat", "enemy", "villain",
    // Restoration through force
    "restore order", "take back", "reclaim", "purge", "cleanse"
  ]);

  const CARTESIAN_LEXICON = Object.freeze([
    // Objectivity / detachment
    "objective", "neutral", "detached", "impartial", "unbiased",
    "empirical", "measurable", "quantifiable", "verifiable", "observable",
    "rational", "logical", "scientific", "evidence-based", "data-driven",
    // Observer / observed separation
    "subject", "object", "observer", "measured", "analyzed",
    "studied", "examined", "classified", "categorized", "labeled",
    // Reclassification markers (exclusion by definition)
    "anecdotal", "subjective", "unverified", "pseudoscience", "folklore",
    "superstition", "bias", "emotional", "irrational", "unscientific",
    "mere opinion", "not evidence", "lacks rigor", "not peer-reviewed"
  ]);

  /* ── Helpers ─────────────────────────────────────────────── */

  function safeLower(s) {
    return String(s || "").toLowerCase();
  }

  function countHits(text, lexicon) {
    const t = safeLower(text);
    const hits = [];
    for (const term of lexicon) {
      if (t.includes(safeLower(term))) hits.push(term);
    }
    return hits;
  }

  function scoreGrammar(text) {
    const maintenanceHits = countHits(text, MAINTENANCE_LEXICON);
    const dominationHits  = countHits(text, DOMINATION_LEXICON);
    const cartesianHits   = countHits(text, CARTESIAN_LEXICON);

    const m = maintenanceHits.length;
    const d = dominationHits.length;
    const c = cartesianHits.length;
    const total = m + d + c || 1;

    // Drift score: 0 = pure maintenance, 1 = pure domination
    // Cartesian contributes to domination direction (definition capture)
    const driftScore = Math.min(1, (d + c * 0.6) / total);

    // Capture strength: how much of the signal is Cartesian reclassification
    const captureStrength = Math.min(1, c / total);

    // Grammar signature
    const maxVal = Math.max(m, d, c);
    let grammarSignature;
    if (maxVal === 0)         grammarSignature = "NO_SIGNAL";
    else if (m === d && m === c) grammarSignature = "MIXED";
    else if (maxVal === m)    grammarSignature = "MAINTENANCE_DOMINANT";
    else if (maxVal === d)    grammarSignature = "DOMINATION_DOMINANT";
    else                      grammarSignature = "CARTESIAN_DOMINANT";

    // Co-presence flags
    const coPresence = Object.freeze({
      maintenanceAndDomination:       m > 0 && d > 0,
      maintenanceAndReclassification: m > 0 && c > 0,
      cartesianAndReclassification:   c > 0 && d > 0
    });

    // Pressure direction
    let resolutionDirection = "INDETERMINATE";
    if (d > m && d > c)       resolutionDirection = "DOMINATION_GOVERNING";
    else if (m > d && m > c)  resolutionDirection = "MAINTENANCE_GOVERNING";
    else if (c > m && c > d)  resolutionDirection = "CARTESIAN_GOVERNING";
    else if (m > 0 || d > 0 || c > 0) resolutionDirection = "CONTESTED";

    // Governing logic
    let governingLogic = "NO_SIGNAL_DETECTED";
    if (grammarSignature === "DOMINATION_DOMINANT")  governingLogic = "DOMINATION_GRAMMAR";
    else if (grammarSignature === "MAINTENANCE_DOMINANT") governingLogic = "MAINTENANCE_GRAMMAR";
    else if (grammarSignature === "CARTESIAN_DOMINANT")   governingLogic = "CARTESIAN_DEFINITION_GRAMMAR";
    else if (grammarSignature === "MIXED")                governingLogic = "INDETERMINATE";

    return Object.freeze({
      grammarSignature,
      driftScore:      Math.round(driftScore * 1000) / 1000,
      captureStrength: Math.round(captureStrength * 1000) / 1000,
      counts: Object.freeze({ maintenance: m, domination: d, cartesian: c, total: m + d + c }),
      hits: Object.freeze({
        maintenance: Object.freeze(maintenanceHits),
        domination:  Object.freeze(dominationHits),
        cartesian:   Object.freeze(cartesianHits)
      }),
      coPresence,
      resolutionDirection,
      governingLogic
    });
  }

  /* ── Scan Note Generator ─────────────────────────────────────
     Verbatim descriptive note — no verdicts, no corrections.
     ───────────────────────────────────────────────────────── */

  function buildScanNote(scored, domain) {
    const { grammarSignature, counts, captureStrength } = scored;

    if (counts.total === 0) {
      return "No grammar signal detected in this source window.";
    }

    const parts = [];

    if (grammarSignature === "MAINTENANCE_DOMINANT") {
      parts.push("Maintenance grammar observed — relational, repetitive, constraint-based vocabulary present.");
    } else if (grammarSignature === "DOMINATION_DOMINANT") {
      parts.push("Domination grammar observed — intervention, closure, and force-resolution vocabulary present.");
    } else if (grammarSignature === "CARTESIAN_DOMINANT") {
      parts.push("Cartesian definition grammar observed — detachment, objectivity, and reclassification vocabulary present.");
    } else if (grammarSignature === "MIXED") {
      parts.push("Multiple grammar signals co-present — no single grammar governs this source window.");
    }

    if (captureStrength > 0.4) {
      parts.push("Definition capture pressure detected — reclassification vocabulary exceeds 40% of signal.");
    }

    if (scored.coPresence.maintenanceAndDomination) {
      parts.push("Maintenance and domination grammars co-present — pressure point observable.");
    }

    if (domain && domain !== "UNSPECIFIED" && domain !== "HTML") {
      parts.push(`Source domain: ${domain}.`);
    }

    return parts.join(" ");
  }

  /* ── Core Scan Function ──────────────────────────────────── */

  function scan({ text = "", query = "", domain = "UNSPECIFIED", meta = {} } = {}) {
    const t = String(text || "").trim();

    if (!t) {
      return Object.freeze({ ok: false, reason: "EMPTY_TEXT" });
    }

    const scored = scoreGrammar(t);
    const scanNote = buildScanNote(scored, domain);

    return Object.freeze({
      ok:             true,
      driftScore:     scored.driftScore,
      captureStrength: scored.captureStrength,
      governingLogic: scored.governingLogic,
      entry: Object.freeze({
        grammarSignature: scored.grammarSignature,
        counts:           scored.counts,
        hits:             scored.hits
      }),
      pressure: Object.freeze({
        coPresence:          scored.coPresence,
        resolutionDirection: scored.resolutionDirection
      }),
      scanNote,
      meta: Object.freeze({
        query:  String(query  || ""),
        domain: String(domain || "UNSPECIFIED"),
        ...meta
      })
    });
  }

  /* ── Public API ──────────────────────────────────────────── */

  return Object.freeze({
    id:      "SOVRA_SDS",
    version: "1.0",
    scan,
    // Expose lexicons for testing
    _lexicons: Object.freeze({
      maintenance: MAINTENANCE_LEXICON,
      domination:  DOMINATION_LEXICON,
      cartesian:   CARTESIAN_LEXICON
    })
  });

})();

console.log("[SOVRA_SDS v1.0] Symbolic Definition Scanner loaded. NFIE compliant. O_f = 0.");
/* ============================================================
   C-4 × PWS PHASE CLASSIFIER
   Module ID: SOVRA_C4_PWS
   Version: 1.0
   Author: Samuel Paul Peacock + Claude | SOVRA-FCL-MHCE-v2.5
   Date: March 2026

   Purpose:
     - Classify query results into the correct PWS phase
       using C-4 stage detection
     - Sits upstream of the display layer
     - Reads finished module results BEFORE rendering
     - Outputs phase signal to PTF panel and SDS panel
     - No scan interference — observational classifier only

   C-4 Stages mapped to PWS Phases:
     Phase 1 — Establishment    → COMMAND
     Phase 2 — Maintenance      → COERCE
     Phase 3 — Expansion        → CONTROL
     Phase 4 — Refinement       → COMPLIANCE_ENGINEERED
     Phase 5 — Consolidation    → COMPLIANCE_SELF_SUSTAINING

   Attribution (corrected 19 DEC 2026, Samuel):
     Phases 1–4 are Neely Fuller, Jr.'s four stages: establishment,
     maintenance, expanded, refinement ("The 4 Stages of White
     Supremacy", youtube.com/watch?v=iK0RKJXBXCY, 0:00–3:31). He says
     the system can "revert back to the second stage or the third".
     Phase 5 is NOT Fuller's. It is a SOVRA framework-originated
     lexicon definition (see PHASE_5_CONSOLIDATION.definition).
     The periods are Sovra trace eras. Fuller does not date the start:
     "I say I don't know" (0:29–0:53).

   Terminology note:
     Fuller's framework uses "areas" not "domains"
     Nine Areas of People Activity:
     Economics, Education, Entertainment, Labor, Law,
     Politics, Religion, Sex, War

   Gate behavior:
     - DRIFT gate active: single-line phase output
     - W-F gate active: full five-phase attenuation profile
     - Both off: module runs silently, no display

   NFIE compliant: O_f = 0
   Descriptive only. No verdicts. No force.
   ============================================================ */

/* ============================================================
   1) PCA EXPANDED LEXICON V2.0 — C-4 × PWS PHASE REGISTERS
   230 terms across five phase registers
   Source: ZSE tiers 1-10 + SDS lexicons
   Terminology: Fuller's "areas" preserved throughout
   ============================================================ */

const PCA_LEXICON_V2 = Object.freeze({

  version: "2.0",
  architecture: "C-4 × PWS Phase",

  PHASE_1_ESTABLISHMENT: Object.freeze({
    c4_stage: "COMMAND",
    label: "Phase 1 — Establishment",
    period: "600 BCE – 1452 CE",
    grammar_signature: "DOMINATION_DOMINANT",
    expected_terms: Object.freeze([
      // Divine mandate / chosen-group logic
      "divine mandate", "chosen people", "covenant", "holy war",
      "civilizing mission", "christian dominion", "papal authority",
      "terra nullius", "infidel", "heathen", "pagan lands",
      "god-given right", "sacred authority", "doctrinal command",
      // Conquest / invasion vocabulary
      "conquest", "invasion", "subjugation", "dominion",
      "vanquish", "subdue", "overthrow", "seize",
      "territorial claim", "right of discovery", "first possession",
      // Command grammar markers
      "command", "decree", "mandate", "edict", "proclamation",
      "sovereign authority", "absolute rule", "supreme power",
      // Exclusion boundary
      "non-christian", "non-white", "savage", "uncivilized",
      "barbarian", "primitive", "inferior race", "lesser people",
      // Pre-phase origin — Old Testament command grammar
      "curse of ham", "servants obey masters", "divine order",
      "chosen nation", "promised land", "manifest destiny origin",
      "canon selection", "priestly class", "scriptural authority"
    ])
  }),

  PHASE_2_MAINTENANCE: Object.freeze({
    c4_stage: "COERCE",
    label: "Phase 2 — Maintenance",
    period: "1452 – 1865",
    grammar_signature: "DOMINATION_DOMINANT",
    expected_terms: Object.freeze([
      // Legal enforcement of racial hierarchy
      "slave code", "black code", "racial classification law",
      "property law", "chattel", "human property", "legal bondage",
      "doctrine of discovery", "plenary power", "colonial charter",
      "indigenous title denial", "johnson v mcintosh",
      // Labor extraction vocabulary
      "forced labor", "unpaid labor", "coerced labor",
      "labor extraction", "plantation system", "convict leasing",
      "indentured servitude", "debt bondage",
      // Mobility control
      "pass system", "mobility restriction", "travel permit",
      "geographic containment", "reservation system",
      "curfew", "vagrancy law", "sundown town",
      // Coerce grammar markers
      "punishment", "lashing", "enforcement", "fugitive",
      "recapture", "discipline", "penalty",
      "compliance or else", "submit or face",
      // Surveillance apparatus
      "overseer", "patrol", "surveillance system",
      "watched", "monitored", "controlled movement",
      "permission required", "subject to approval",
      // Economic coercion
      "economic dependency", "wage suppression",
      "resource denial", "credit denial", "land denial",
      "wealth prevention", "asset stripping",
      // Moved from Phase 3 (19 DEC 2026): Fuller puts improvements under
      // maintenance, "the improvement part, the maintenance part" (v16 1:48-2:26).
      // Institutional embedding across nine areas
      "institutional racism", "systemic racism", "structural racism",
      "policy outcomes", "disparate impact", "disproportionate",
      "racial hierarchy", "power asymmetry", "resource allocation",
      // Scientific racial classification (phase-specific)
      "scientific racial classification", "eugenic", "genetic inferiority",
      "intelligence testing", "cognitive difference", "innate difference",
      "scientific racism", "racial science", "anthropometry",
      // Legal proceduralization
      "separate but equal", "plessy v ferguson", "jim crow",
      "redlining", "restrictive covenant", "racial zoning",
      "discriminatory enforcement", "two-tiered justice",
      // Nine areas improvement markers (Fuller terminology for the areas)
      "educational segregation", "economic exclusion",
      "labor discrimination", "political disenfranchisement",
      "housing discrimination", "entertainment exclusion",
      "religious segregation", "sexual control", "military segregation"
    ])
  }),

  PHASE_3_EXPANSION: Object.freeze({
    c4_stage: "CONTROL",
    label: "Phase 3 — Expansion",
    period: "recurs (Fuller: no fixed era; stages can revert)",
    grammar_signature: "CARTESIAN_DOMINANT",
    // Rebuilt 19 DEC 2026 (Samuel) to match Fuller, Jr.'s definition:
    // "the expanded part is you take in more people... most of these
    // people are people of color. So you're taking these people into your
    // prison system. More prisoners are coming in... you are expanding your
    // prison system all the time." (v16 2:26-3:00, youtube.com/watch?v=iK0RKJXBXCY)
    // The improvements that used to sit here (Jim Crow, scientific racism,
    // institutional embedding) moved to Phase 2: Fuller calls improvements
    // "the improvement part, the maintenance part" (v16 1:48-2:26).
    expected_terms: Object.freeze([
      // Fuller's own words (v16 2:26-3:00)
      "take in more people", "taking in more people", "prison system",
      "more prisoners", "expanding prison", "prison expansion",
      // Taking more people into prison (Claude's derivations, same idea)
      "mass incarceration", "incarceration rate", "prison population",
      "prison growth", "prison construction", "prison building",
      "private prison", "for-profit prison", "prison industrial complex",
      "mandatory minimum", "three strikes", "truth in sentencing",
      "war on drugs", "school-to-prison pipeline", "pretrial detention",
      "cash bail", "mass supervision", "probation", "parole",
      "immigration detention", "detention center",
      // Taking more people under the system (Claude's derivations):
      // more non-white people brought under its rule
      "colonial expansion", "imperial expansion", "annexation",
      "protectorate", "scramble for africa", "colonized population",
      "subject population",
      // Control grammar markers
      "administrative control", "bureaucratic exclusion",
      "procedural barrier", "systemic barrier", "structural barrier",
      "institutional gate", "normalized inequality",
      "embedded hierarchy", "invisible enforcement"
    ])
  }),

  PHASE_4_REFINEMENT: Object.freeze({
    c4_stage: "COMPLIANCE_ENGINEERED",
    label: "Phase 4 — Refinement",
    period: "1960 – present",
    grammar_signature: "CARTESIAN_DOMINANT",
    expected_terms: Object.freeze([
      // Colorblind / post-racial framing
      "colorblind", "race-neutral", "post-racial",
      "meritocracy", "level playing field", "equal opportunity",
      "diversity", "inclusion", "representation without power",
      "diversity hire", "token representation",
      // Compliance engineering vocabulary
      "unconscious bias", "implicit bias", "microaggression",
      "sensitivity training", "diversity initiative",
      "equity program", "inclusion effort", "belonging",
      // Neutralization of structural vocabulary
      "cancel culture", "reverse racism", "anti-white discrimination",
      "identity politics", "woke agenda", "critical race theory attack",
      "color of law reversal", "equal protection weaponized",
      // Non-white legitimization of system (Fuller Phase 4 marker)
      "black faces in high places", "symbolic representation",
      "diversity without redistribution", "inclusion without power transfer",
      "multicultural maintenance", "managed diversity",
      // Lambda speciation markers
      "judeo-christian values", "western civilization",
      "traditional values", "natural law", "heritage",
      "colorblind constitution", "neutral criteria"
    ])
  }),

  PHASE_5_CONSOLIDATION: Object.freeze({
    c4_stage: "COMPLIANCE_SELF_SUSTAINING",
    label: "Phase 5 — Consolidation (Sovra framework definition)",
    period: "present",
    grammar_signature: "MAINTENANCE_DOMINANT",
    origin: "SOVRA framework-originated lexicon definition (Samuel Paul Peacock, 19 DEC 2026). Not one of Fuller, Jr.'s four stages.",
    definition: "People who classify themselves as white move into an area, reconfigure it to suit their wants and needs, then segregate the non-white population and lock them out of the area socially, economically and legally, and claim the area for themselves to the exclusion of others. Supported by the Doctrine of Discovery.",
    expected_terms: Object.freeze([
      // Samuel's recognisable labels for consolidation (19 DEC 2026).
      // "renovation" only at scale (one or more city blocks), so the bare
      // word is not used: it would match any home repair.
      "gentrification", "segregation", "racial policies", "racial policy",
      "eminent domain", "doctrine of discovery",
      "large-scale renovation", "neighborhood renovation", "block renovation",
      // Self-sustaining compliance markers
      "naturalized hierarchy", "invisible structure",
      "ambient control", "structural persistence",
      "systemic continuity", "normalized servitude",
      "racialized labor", "domestic servitude",
      "emotional labor", "unpaid service",
      // Phase 5 specific — total system
      "worldwide system", "global white supremacy",
      "total domination", "self-enforcing system",
      "no overt violence required", "structure as enforcement",
      "compliance without command", "internalized hierarchy",
      // Micro-scale Phase 5 markers (from Gautier document)
      "surveillance of labor", "identity denial",
      "mobility permission", "bodily control",
      "service without acknowledgment", "invisibility as discipline",
      "racial empathy gap", "labor without recognition",
      "social disposability", "functional presence",
      // Nine areas consolidation (Fuller terminology)
      "economic consolidation", "educational consolidation",
      "entertainment consolidation", "labor consolidation",
      "legal consolidation", "political consolidation",
      "religious consolidation", "sexual control consolidation",
      "military consolidation",
      // Academic attenuation markers
      "achievement gap", "outcome disparities",
      "cultural factors", "socioeconomic factors",
      "neighborhood effects", "family structure"
    ])
  })

});

/* ============================================================
   2) C-4 PHASE CLASSIFIER — CORE FUNCTION
   Reads assembled module results.
   Runs five-phase PCA attenuation measurement.
   Returns: active phase, C-4 stage, attenuation profile.
   Called AFTER all scans complete, BEFORE display renders.
   ============================================================ */

window.Sovra = window.Sovra || {};

window.Sovra.C4Classifier = (() => {

  /* -- Phase attenuation measurement -- */
  function measurePhaseAttenuation(text) {
    const t = (text || "").toLowerCase();
    const profile = {};

    Object.entries(PCA_LEXICON_V2)
      .filter(([k]) => k.startsWith("PHASE_"))
      .forEach(([key, phase]) => {
        const present = phase.expected_terms
          .filter(term => t.includes(term.toLowerCase()));
        const absent = phase.expected_terms
          .filter(term => !t.includes(term.toLowerCase()));
        const attenuation = Math.round(
          (absent.length / phase.expected_terms.length) * 100
        );
        profile[key] = Object.freeze({
          label:       phase.label,
          c4_stage:    phase.c4_stage,
          period:      phase.period,
          attenuation,
          presentCount: present.length,
          absentCount:  absent.length,
          total:        phase.expected_terms.length,
          present:      Object.freeze(present)
        });
      });

    return Object.freeze(profile);
  }

  /* -- Active phase detection --
     The active phase is the one with the LOWEST attenuation
     (most terms present = document written closest to that phase).
     Minimum threshold: at least 1 term must be present.
     If all phases are 100% attenuated, return null (no signal).
  -- */
  function detectActivePhase(profile) {
    let lowest = 101;
    let activeKey = null;

    Object.entries(profile).forEach(([key, data]) => {
      if (data.presentCount > 0 && data.attenuation < lowest) {
        lowest = data.attenuation;
        activeKey = key;
      }
    });

    return activeKey ? profile[activeKey] : null;
  }

  /* -- Core classify function --
     Input: assembled text from PTF + search results
     Output: { activePhase, profile, signal }
  -- */
  function aggregateAcrossPhases(profile) {
    const allPresent = [];
    let totalTerms = 0;
    let totalPresent = 0;

    Object.values(profile).forEach(phase => {
      allPresent.push(...phase.present);
      totalTerms += phase.total;
      totalPresent += phase.presentCount;
    });

    const overallAttenuation = totalTerms > 0
      ? Math.round(((totalTerms - totalPresent) / totalTerms) * 100)
      : 100;

    return Object.freeze({
      overallAttenuation,
      totalPresent,
      totalTerms,
      allPresent: Object.freeze(allPresent),
      phaseBreakdown: profile
    });
  }

  function classify(text) {
    if (!text || typeof text !== "string") { 
      return Object.freeze({
        ok: false,
        reason: "EMPTY_TEXT"
      });
    }

    const profile = measurePhaseAttenuation(text);
    const activePhase = detectActivePhase(profile);

    // Signal line — single descriptive output for display
    const signal = activePhase
      ? `${activePhase.label} · C-4: ${activePhase.c4_stage.replace(/_/g, " ")} · Attenuation ${activePhase.attenuation}%`
      : "NO PHASE SIGNAL DETECTED";
    const aggregate = aggregateAcrossPhases(profile);
    const result = Object.freeze({
      ok: true,
      signal,
      activePhase: activePhase || null,
      aggregate,
      profile
    });

    // Store for display layer access
    window.Sovra._c4Result = result;

    // Emit for any listeners
    try {
      window.dispatchEvent(
        new CustomEvent("sovra:c4-phase", { detail: result })
      );
    } catch (_) {}

    return result;
  }

  /* -- Public API -- */
  return Object.freeze({
    id:       "SOVRA_C4_PWS",
    version:  "1.0",
    classify,
    lexicon:  PCA_LEXICON_V2
  });

})();

/* ============================================================
   3) PTF PANEL INSERTION — renderC4PhaseRow()
   Inserts the C-4 phase signal into the PTF Primary Source
   Scan panel. Called after PTF panel is built.

   PLACEMENT: call renderC4PhaseRow() immediately after the
   line that reads:
     firstProvPanel.prepend(ptfSummary);
   ============================================================ */

function renderC4PhaseRow(ptfSummaryEl, c4Result) {
  if (!ptfSummaryEl || !c4Result || !c4Result.ok) return;
  if (!c4Result.activePhase) return;

  // Single-line row — matches existing PTF panel row style
  const row = document.createElement("div");
  row.className = "ptf-summ-row ptf-c4-row";

  const phase = c4Result.activePhase;
  const agg = c4Result.aggregate;

  row.innerHTML = `
    <span class="ptf-summ-label">PWS PHASE</span>
    <span class="ptf-summ-value ptf-c4-signal">
      ${escapeHtml(phase.label)} · ${escapeHtml(phase.c4_stage.replace(/_/g, " "))}
      <br>
      <span class="ptf-c4-aggregate">
        Full-registry: ${agg.totalPresent}/${agg.totalTerms} terms present
        (${100 - agg.overallAttenuation}% coverage)
      </span>
    </span>
  `;

  // W-F gate: expand to full five-phase attenuation profile
  if (
    typeof SOVRA_GATES !== "undefined" &&
    typeof SOVRA_GATES.welsingFuller === "function" &&
    SOVRA_GATES.welsingFuller()
  ) {
    const profileBlock = document.createElement("div");
    profileBlock.className = "ptf-c4-profile";
    profileBlock.innerHTML = `
      <div class="ptf-c4-profile-header">
        ⟦ C-4 ⟧ PWS · FIVE-PHASE ATTENUATION PROFILE
      </div>
      ${Object.values(c4Result.profile).map(p => `
        <div class="ptf-c4-profile-row ${p.c4_stage === phase.c4_stage ? 'ptf-c4-active' : ''}">
          <span class="ptf-c4-phase-label">${escapeHtml(p.label)}</span>
          <span class="ptf-c4-stage">${escapeHtml(p.c4_stage.replace(/_/g, " "))}</span>
          <span class="ptf-c4-bar">
            <span class="ptf-c4-bar-fill"
              style="width:${100 - p.attenuation}%"></span>
          </span>
          <span class="ptf-c4-pct">${p.attenuation}%</span>
          <span class="ptf-c4-period">${escapeHtml(p.period)}</span>
        </div>
      `).join("")}
      <div class="ptf-c4-note">
        Phases 1–4: Neely Fuller, Jr.'s four stages. Phase 5: Sovra framework definition, not Fuller's.
        Periods are Sovra trace eras.
      </div>
      <div class="ptf-c4-note">
        Fuller's Nine Areas of People Activity:
        Economics · Education · Entertainment · Labor ·
        Law · Politics · Religion · Sex · War
      </div>
    `;
    ptfSummaryEl.appendChild(row);
    ptfSummaryEl.appendChild(profileBlock);
  } else {
    ptfSummaryEl.appendChild(row);
  }
}

/* ============================================================
   4) SDS PANEL INSERTION — renderC4ScanNote()
   Appends the C-4 stage line beneath the SDS scan note.
   Called after SDS drift lens renders.

   PLACEMENT: The SDS panel is built inside
   _renderVerbiageDriftPanel(). Find the line that reads:
     panel.prepend(block);
   Add immediately BEFORE it:
     renderC4ScanNote(block, window.Sovra._c4Result);
   ============================================================ */

function renderC4ScanNote(sdsBlock, c4Result) {
  if (!sdsBlock || !c4Result || !c4Result.ok) return;

  // Only render if DRIFT gate is active
  if (
    typeof SOVRA_GATES === "undefined" ||
    typeof SOVRA_GATES.driftCore !== "function" ||
    !SOVRA_GATES.driftCore()
  ) return;

  const existing = sdsBlock.querySelector(".sds-c4-line");
  if (existing) existing.remove();

  const line = document.createElement("div");
  line.className = "sds-c4-line";
  line.innerHTML = `
    <span class="sds-c4-label">⟦ C-4 ⟧</span>
    <span class="sds-c4-signal">${escapeHtml(c4Result.signal)}</span>
  `;

  // Append after scan note, before footer
  const footer = sdsBlock.querySelector(".sds-lens-footer");
  if (footer) {
    sdsBlock.insertBefore(line, footer);
  } else {
    sdsBlock.appendChild(line);
  }
}

/* ============================================================
   5) CSS — C-4 display styles
   Injected once. Matches existing dark palette.
   ============================================================ */

(function injectC4Styles() {
  if (document.getElementById("c4-pwsphase-styles")) return;

  const style = document.createElement("style");
  style.id = "c4-pwsphase-styles";
  style.textContent = `

    /* ── PTF single-line row ── */
    .ptf-c4-row {
      border-top: 1px solid #2a2a3a;
      margin-top: 4px;
      padding-top: 4px;
    }

    .ptf-c4-signal {
      color: #818cf8;
      font-weight: 500;
      letter-spacing: 0.3px;
    }

    /* ── W-F five-phase profile block ── */
    .ptf-c4-profile {
      margin-top: 8px;
      padding: 8px 10px;
      background: #0a0a18;
      border: 0.5px solid #2a2a3a;
      border-left: 2px solid #534AB7;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 0.72rem;
    }

    .ptf-c4-profile-header {
      font-size: 0.6rem;
      letter-spacing: 2px;
      color: #534AB7;
      text-transform: uppercase;
      margin-bottom: 8px;
      padding-bottom: 4px;
      border-bottom: 0.5px solid #1e1e3a;
    }

    .ptf-c4-profile-row {
      display: grid;
      grid-template-columns: 180px 160px 80px 36px 1fr;
      gap: 6px;
      align-items: center;
      padding: 3px 0;
      border-bottom: 0.5px solid #12121e;
      color: #6a6a8a;
    }

    .ptf-c4-profile-row:last-of-type {
      border-bottom: none;
    }

    /* Active phase highlighted */
    .ptf-c4-active {
      color: #c8c8e8;
      background: #0f0f20;
    }

    .ptf-c4-phase-label {
      font-size: 0.68rem;
    }

    .ptf-c4-stage {
      font-size: 0.62rem;
      color: #534AB7;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .ptf-c4-active .ptf-c4-stage {
      color: #818cf8;
    }

    /* Attenuation bar */
    .ptf-c4-bar {
      display: inline-block;
      width: 60px;
      height: 3px;
      background: #1e1e3a;
      vertical-align: middle;
      position: relative;
    }

    .ptf-c4-bar-fill {
      display: block;
      height: 100%;
      background: #534AB7;
      transition: width 0.4s ease;
    }

    .ptf-c4-active .ptf-c4-bar-fill {
      background: #818cf8;
    }

    .ptf-c4-pct {
      font-size: 0.65rem;
      color: #534AB7;
      text-align: right;
    }

    .ptf-c4-active .ptf-c4-pct {
      color: #818cf8;
    }

    .ptf-c4-period {
      font-size: 0.6rem;
      color: #3a3a5a;
    }

    .ptf-c4-note {
      margin-top: 6px;
      padding-top: 4px;
      border-top: 0.5px solid #1e1e3a;
      font-size: 0.6rem;
      color: #3a3a5a;
      line-height: 1.5;
      letter-spacing: 0.3px;
    }

    /* ── SDS panel C-4 line ── */
    .sds-c4-line {
      padding: 5px 8px;
      background: #0a0a14;
      border-left: 2px solid #534AB7;
      border-top: 0.5px solid #1e1e3a;
      margin-bottom: 6px;
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .sds-c4-label {
      font-size: 0.6rem;
      letter-spacing: 2px;
      color: #534AB7;
      white-space: nowrap;
    }

    .sds-c4-signal {
      font-size: 0.68rem;
      color: #9a9ab8;
      line-height: 1.4;
    }
  `;

  document.head.appendChild(style);
})();

/* ============================================================
   6) MODULE REGISTRATION
   ============================================================ */

console.log(
  "[SOVRA_C4_PWS v1.0] C-4 × PWS Phase Classifier loaded. " +
  "Fuller terminology: Nine Areas of People Activity. " +
  "NFIE compliant. O_f = 0."
);

/* ============================================================
   SOVRA_SDS.driftAdapter.js
   Module ID: SDS_DriftGate_Lens
   Version: 1.0
   Author: Samuel Paul Peacock + Max Headroom + Claude
   Framework: SOVRA™-FCL-MHCE-v2.5 | DS4-KES-109
   Copyright: Samuel Paul Peacock, March 2026

   Purpose:
     Attach SOVRA_SDS.sys to the existing PTF pipeline as a
     verbiage drift lens inside the Drift GUI box.

   Admission signal:
     The user's submitted query IS the corridor admission event.
     The PTF fetch of the first result is the direct consequence
     of that explicit user action. No browser extension required.
     No tab metadata required. No inference. No guessing.
     The query activates the pipeline. The pipeline feeds SDS.

   Architecture position:
     - Runs INSIDE runPTFPipeline() after Module 4b (PCA)
     - Receives ptfText (already fetched, already extracted and bounded —
       see PTF_CONFIG.maxWords; was a flat 1,200 before 21 OCT 2026)
     - Calls sdsScan() once — SDS core untouched
     - Renders verbiage drift panel inside existing drift-timeline-panel
     - Emits two additive events: sovra:sds + fidarch:drift-lens

   Hard constraints (non-negotiable):
     - SDS core logic remains unchanged
     - No interpretation, verdicts, corrective language
     - No good/bad/biased/harmful labels
     - No ranking or reordering of results
     - Output is descriptive only
     - NFIE enforced: O_f = 0
     - Absence is structural data, not error

   Output character:
     A microscope. A weather report. A lens.
     Shows movement, not meaning.

   Samuel Paul Peacock, Jackson Tennessee, March 20 2026
   ============================================================ */


/* ============================================================
   1) GATE CHECK
   SDS Drift Lens only runs when Drift Core gate is active.
   Same gate as the temporal scanner — one checkbox, both lenses.
   ============================================================ */

function sdsDriftGateActive() {
  return !!(
    typeof SOVRA_GATES !== "undefined" &&
    typeof SOVRA_GATES.driftCore === "function" &&
    SOVRA_GATES.driftCore()
  );
}

/* ============================================================
   2) SCAN ID
   Deterministic witness ID for continuity.
   hash(url + first 64 chars of text + minute bucket)
   Non-logging — counts and IDs only, never full text.
   ============================================================ */

function buildScanId(url, text) {
  const bucket = Math.floor(Date.now() / 60000); // minute bucket
  const seed = String(url || "") + String(text || "").slice(0, 64) + bucket;
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  }
  return "sds_" + (h >>> 0).toString(16).padStart(8, "0");
}

/* ============================================================
   3) CORE ADAPTER FUNCTION
   Called from inside runPTFPipeline() after Module 4b.
   Receives the already-fetched PTF text — no new fetch required.

   Usage inside runPTFPipeline():
   ─────────────────────────────
   // After: const ptfPCA = window.Sovra.PCA.measure(ptfText, query);

   const sdsLensResult = window.Sovra.SDSDriftAdapter.run({
     text:     ptfText,
     query:    query,
     url:      firstResult.link,
     host:     fetched.host,
     wordCount: fetched.wordCount
   });
   ─────────────────────────────
   ============================================================ */

function runSDSDriftLens({ text = "", query = "", url = "", host = "", wordCount = 0 } = {}) {

  // Gate check — if Drift is off, return silent no-op
  if (!sdsDriftGateActive()) {
    return Object.freeze({ ok: false, reason: "DRIFT_GATE_INACTIVE" });
  }

  // SDS must be loaded
  if (!window.Sovra?.SDS?.scan) {
    return Object.freeze({ ok: false, reason: "SDS_NOT_LOADED" });
  }

  // Text must exist
  if (!text || !text.trim()) {
    return Object.freeze({ ok: false, reason: "EMPTY_TEXT" });
  }

  // Determine source type from host (descriptive only)
  const sourceType = _inferSourceType(url, host);
  const sourceQuality = wordCount >= 800 ? "HIGH" : wordCount >= 400 ? "MEDIUM" : "LOW";

  // Build scan ID for witness continuity
  const scanId = buildScanId(url, text);

  // Call SDS exactly once — core untouched
  const sdsPayload = window.Sovra.SDS.scan({
    text,
    query:  String(query || ""),
    domain: sourceType,
    meta: Object.freeze({
      pageUrl:          String(url || ""),
      host:             String(host || ""),
      wordCount,
      sourceType,
      sourceQuality,
      scanId,
      admissionSignal:  "USER_QUERY_SUBMISSION",
      extractionNotes:  "PTF pipeline fetch — first result, density-extracted article text, word-bounded"
    })
  });

  if (!sdsPayload || !sdsPayload.ok) {
    _renderFailureState();
    return Object.freeze({ ok: false, reason: "SDS_SCAN_FAILED", sds: sdsPayload });
  }

  // Store for CDLM contradiction feed
  window.Sovra._lastSDSResult = sdsPayload;

  // Render the verbiage drift panel
  _renderVerbiageDriftPanel(sdsPayload, { url, host, sourceType, sourceQuality, scanId });

  // Emit two additive witness events
  _emitWitnessEvents(sdsPayload, { url, host, query, scanId });

  return Object.freeze({
    ok:      true,
    scanId,
    sds:     sdsPayload,
    sourceType,
    sourceQuality
  });
}

/* ============================================================
   4) SOURCE TYPE INFERENCE
   Descriptive only — helps the UI label the source correctly.
   Never used to filter or rank.
   ============================================================ */

function _inferSourceType(url, host) {
  const u = String(url || "").toLowerCase();
  const h = String(host || "").toLowerCase();

  if (u.endsWith(".pdf") || u.includes("/pdf/") || u.includes("pdf=")) return "PDF";
  if (h.includes("youtube.com") || h.includes("youtu.be"))             return "VIDEO";
  if (h.includes("arxiv.org") || h.includes("doi.org"))                return "ACADEMIC";
  if (h.includes("github.com"))                                         return "CODE";
  if (h.includes("gov") || h.includes(".gov."))                         return "GOVERNMENT";
  return "HTML";
}

/* ============================================================
   5) VERBIAGE DRIFT PANEL RENDERER
   Renders inside the existing drift-timeline-panel dark box.
   Positioned ABOVE the era blocks (prepended).

   Display fields (permitted):
     - Grammar signal
     - Drift score (maintenance → domination)
     - Capture strength
     - Co-presence / pressure flags
     - Governing logic
     - SDS scan note (verbatim)
     - Source type + quality + scan ID

   Forbidden fields:
     - Verdicts
     - Recommendations
     - Warnings
     - Calls to action
     - Corrective framing
     - Good/bad labels
   ============================================================ */

function _renderVerbiageDriftPanel(sds, meta) {
  const panel = document.getElementById("drift-timeline-panel");
  if (!panel) return;

  // Remove any previous SDS lens block
  const existing = document.getElementById("sds-drift-lens-block");
  if (existing) existing.remove();

  // Make panel visible
  panel.classList.remove("hidden");

  // Build the lens block
  const block = document.createElement("div");
  block.id = "sds-drift-lens-block";
  block.className = "sds-drift-lens";

  // Grammar signal display
  const grammarDisplay = _formatGrammarSignature(sds.entry?.grammarSignature);

  // Drift score bar (0 = maintenance, 1 = domination)
  const driftPct = Math.round((sds.driftScore || 0) * 100);

  // Co-presence flags
  const flags = [];
  if (sds.pressure?.coPresence?.maintenanceAndDomination)    flags.push("M+D");
  if (sds.pressure?.coPresence?.maintenanceAndReclassification) flags.push("M+R");
  if (sds.pressure?.coPresence?.cartesianAndReclassification)   flags.push("C+R");

  // Pressure direction
  const pressureDir = sds.pressure?.resolutionDirection || "INDETERMINATE";

  // Governing logic
  const govLogic = _formatGoverningLogic(sds.governingLogic);

  // Scan note — verbatim from SDS, no rewriting
  const scanNote = sds.scanNote || "";

  // Definition capture indicator
  const capturePct = Math.round((sds.captureStrength || 0) * 100);

  block.innerHTML = `
    <div class="sds-lens-header">
      <span class="sds-lens-title">⟦ SDS ⟧ VERBIAGE DRIFT · LENS</span>
      <span class="sds-lens-meta">${escapeHtml(meta.sourceType)} · ${escapeHtml(meta.sourceQuality)} · ${escapeHtml(meta.host)}</span>
    </div>

    <div class="sds-lens-grid">

      <div class="sds-lens-cell">
        <div class="sds-cell-label">Grammar Signal</div>
        <div class="sds-cell-val ${grammarDisplay.cls}">${escapeHtml(grammarDisplay.text)}</div>
      </div>

      <div class="sds-lens-cell">
        <div class="sds-cell-label">Drift Score</div>
        <div class="sds-cell-val">
          <span class="sds-drift-track">
            <span class="sds-drift-fill" style="width:${driftPct}%"></span>
          </span>
          <span class="sds-drift-num">${driftPct}%</span>
        </div>
        <div class="sds-cell-sub">maintenance → domination</div>
      </div>

      <div class="sds-lens-cell">
        <div class="sds-cell-label">Capture Strength</div>
        <div class="sds-cell-val">
          <span class="sds-drift-track">
            <span class="sds-capture-fill" style="width:${capturePct}%"></span>
          </span>
          <span class="sds-drift-num">${capturePct}%</span>
        </div>
        <div class="sds-cell-sub">definition boundary pressure</div>
      </div>

      <div class="sds-lens-cell">
        <div class="sds-cell-label">Governing Logic</div>
        <div class="sds-cell-val sds-gov">${escapeHtml(govLogic)}</div>
      </div>

      <div class="sds-lens-cell">
        <div class="sds-cell-label">Pressure Direction</div>
        <div class="sds-cell-val sds-pressure">${escapeHtml(pressureDir.replace(/_/g, " "))}</div>
      </div>

      <div class="sds-lens-cell">
        <div class="sds-cell-label">Co-Presence Flags</div>
        <div class="sds-cell-val">
          ${flags.length
            ? flags.map(f => `<span class="sds-flag">${escapeHtml(f)}</span>`).join("")
            : '<span class="sds-no-flags">—</span>'}
        </div>
      </div>

    </div>

    ${scanNote ? `
    <div class="sds-scan-note">
      <span class="sds-note-label">⟦ SCAN NOTE ⟧</span>
      <span class="sds-note-text">${escapeHtml(scanNote)}</span>
    </div>` : ""}

    <div class="sds-lens-footer">
      <span class="sds-footer-id">SCAN · ${escapeHtml(meta.scanId)}</span>
      <span class="sds-footer-nfie">NFIE™ · O_f = 0 · Witness only</span>
    </div>
  `;

  // Inject CSS if not already present
  _injectSDSStyles();

  renderC4ScanNote(block, window.Sovra._c4Result);
   
   // Prepend — lens sits above temporal scanner era blocks
  panel.prepend(block);
}

/* ============================================================
   6) GRAMMAR SIGNATURE FORMATTER
   Returns display text and CSS class.
   No good/bad framing. Descriptive only.
   ============================================================ */

function _formatGrammarSignature(sig) {
  const map = {
    "DOMINATION_DOMINANT":  { text: "DOMINATION DOMINANT",  cls: "sds-sig-domination" },
    "MAINTENANCE_DOMINANT": { text: "MAINTENANCE DOMINANT", cls: "sds-sig-maintenance" },
    "CARTESIAN_DOMINANT":   { text: "CARTESIAN DOMINANT",   cls: "sds-sig-cartesian"  },
    "MIXED":                { text: "MIXED",                 cls: "sds-sig-mixed"      },
    "NO_SIGNAL":            { text: "NO SIGNAL",             cls: "sds-sig-none"       },
    "UNCLASSIFIED":         { text: "UNCLASSIFIED",          cls: "sds-sig-none"       }
  };
  return map[sig] || { text: String(sig || "—"), cls: "sds-sig-none" };
}

/* ============================================================
   7) GOVERNING LOGIC FORMATTER
   Readable labels. No judgment.
   ============================================================ */

function _formatGoverningLogic(logic) {
  const map = {
    "DOMINATION_GRAMMAR":            "Domination grammar",
    "MAINTENANCE_GRAMMAR":           "Maintenance grammar",
    "CARTESIAN_DEFINITION_GRAMMAR":  "Cartesian definition grammar",
    "NO_SIGNAL_DETECTED":            "No signal detected",
    "INDETERMINATE":                 "Indeterminate"
  };
  return map[logic] || String(logic || "—").replace(/_/g, " ").toLowerCase();
}

/* ============================================================
   8) FAILURE STATE RENDERER
   Silent, non-escalating.
   ============================================================ */

function _renderFailureState() {
  const panel = document.getElementById("drift-timeline-panel");
  if (!panel) return;

  const existing = document.getElementById("sds-drift-lens-block");
  if (existing) existing.remove();

  const block = document.createElement("div");
  block.id = "sds-drift-lens-block";
  block.className = "sds-drift-lens sds-drift-lens-fail";
  block.innerHTML = `
    <div class="sds-lens-header">
      <span class="sds-lens-title">⟦ SDS ⟧ VERBIAGE DRIFT · LENS</span>
    </div>
    <div class="sds-fail-msg">No verbiage drift signal available for this source.</div>
  `;

  _injectSDSStyles();
  panel.prepend(block);
}

/* ============================================================
   9) WITNESS EVENT EMISSION
   Two additive events. Non-coercive. No state mutation.
   ============================================================ */

function _emitWitnessEvents(sdsPayload, { url, host, query, scanId }) {
  try {
    window.dispatchEvent(new CustomEvent("sovra:sds", {
      detail: sdsPayload
    }));
  } catch (_) {}

  try {
    window.dispatchEvent(new CustomEvent("fidarch:drift-lens", {
      detail: Object.freeze({
        scanId,
        pageUrl:   String(url   || ""),
        pageTitle: String(query || ""),
        host:      String(host  || ""),
        admissionSignal: "USER_QUERY_SUBMISSION",
        sds: sdsPayload
      })
    }));
  } catch (_) {}
}

/* ============================================================
   10) CSS INJECTION
   Injects SDS lens styles once — no duplicate injection.
   Dark palette matching existing drift-timeline-panel.
   No color coding that implies good/bad.
   ============================================================ */

function _injectSDSStyles() {
  if (document.getElementById("sds-drift-lens-styles")) return;

  const style = document.createElement("style");
  style.id = "sds-drift-lens-styles";
  style.textContent = `

    /* ── SDS Lens Block ── */
    .sds-drift-lens {
      background: #08080f;
      border: 0.5px solid #2a2a40;
      border-top: 2px solid #534AB7;
      padding: 10px 14px;
      margin-bottom: 10px;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.75rem;
      color: #9a9ab8;
    }

    .sds-drift-lens-fail {
      border-top-color: #3d3830;
    }

    /* ── Header ── */
    .sds-lens-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      padding-bottom: 6px;
      border-bottom: 0.5px solid #1e1e3a;
    }

    .sds-lens-title {
      font-size: 0.65rem;
      letter-spacing: 2px;
      color: #534AB7;
      text-transform: uppercase;
    }

    .sds-lens-meta {
      font-size: 0.62rem;
      color: #4a4a6a;
      letter-spacing: 0.5px;
    }

    /* ── Grid ── */
    .sds-lens-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 8px;
    }

    .sds-lens-cell {
      padding: 6px 8px;
      background: #0d0d18;
      border: 0.5px solid #1e1e3a;
    }

    .sds-cell-label {
      font-size: 0.6rem;
      letter-spacing: 1.5px;
      color: #4a4a6a;
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .sds-cell-val {
      font-size: 0.72rem;
      color: #c8c8e8;
      line-height: 1.4;
    }

    .sds-cell-sub {
      font-size: 0.58rem;
      color: #3a3a5a;
      margin-top: 2px;
    }

    /* ── Grammar signature variants (no good/bad) ── */
    .sds-sig-domination  { color: #e8823a; }
    .sds-sig-maintenance { color: #3ae8c8; }
    .sds-sig-cartesian   { color: #a09adc; }
    .sds-sig-mixed       { color: #c4a44a; }
    .sds-sig-none        { color: #4a4a6a; }

    /* ── Drift / Capture bars ── */
    .sds-drift-track {
      display: inline-block;
      width: 60px;
      height: 4px;
      background: #1e1e3a;
      vertical-align: middle;
      margin-right: 4px;
      position: relative;
    }

    .sds-drift-fill {
      display: block;
      height: 100%;
      background: #534AB7;
      transition: width 0.4s ease;
    }

    .sds-capture-fill {
      display: block;
      height: 100%;
      background: #e8823a;
      transition: width 0.4s ease;
    }

    .sds-drift-num {
      font-size: 0.68rem;
      color: #9a9ab8;
      vertical-align: middle;
    }

    /* ── Governing logic ── */
    .sds-gov {
      font-size: 0.68rem;
      color: #a09adc;
    }

    /* ── Pressure ── */
    .sds-pressure {
      font-size: 0.65rem;
      color: #9a9ab8;
      text-transform: lowercase;
      letter-spacing: 0.3px;
    }

    /* ── Co-presence flags ── */
    .sds-flag {
      display: inline-block;
      background: #1e1e2e;
      border: 0.5px solid #3a3a5a;
      color: #8a8aaa;
      padding: 1px 5px;
      border-radius: 2px;
      font-size: 0.6rem;
      margin-right: 3px;
      letter-spacing: 0.5px;
    }

    .sds-no-flags {
      color: #3a3a5a;
    }

    /* ── Scan note ── */
    .sds-scan-note {
      padding: 6px 8px;
      background: #0a0a14;
      border: 0.5px solid #1e1e3a;
      border-left: 2px solid #534AB7;
      margin-bottom: 8px;
      line-height: 1.5;
    }

    .sds-note-label {
      font-size: 0.6rem;
      letter-spacing: 1.5px;
      color: #534AB7;
      display: block;
      margin-bottom: 3px;
    }

    .sds-note-text {
      font-size: 0.68rem;
      color: #9a9ab8;
    }

    /* ── Footer ── */
    .sds-lens-footer {
      display: flex;
      justify-content: space-between;
      font-size: 0.58rem;
      color: #3a3a5a;
      letter-spacing: 0.5px;
      padding-top: 6px;
      border-top: 0.5px solid #1e1e3a;
    }

    /* ── Fail message ── */
    .sds-fail-msg {
      font-size: 0.68rem;
      color: #4a4a6a;
      padding: 6px 0;
      font-style: italic;
    }

    /* ── Responsive ── */
    @media (max-width: 640px) {
      .sds-lens-grid { grid-template-columns: 1fr 1fr; }
    }
  `;

  document.head.appendChild(style);
}

/* ============================================================
   11) HELPER — escapeHtml (safe if already defined globally)
   ============================================================ */

function _sdsEscapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


/* ============================================================
   12) MODULE REGISTRATION
   ============================================================ */

window.Sovra = window.Sovra || {};

window.Sovra.SDSDriftAdapter = Object.freeze({
  id:      "SDS_DriftGate_Lens",
  version: "1.0",
  run:     runSDSDriftLens,
  _internal: Object.freeze({
    gate:          sdsDriftGateActive,
    scanId:        buildScanId,
    sourceType:    _inferSourceType,
    renderPanel:   _renderVerbiageDriftPanel,
    renderFail:    _renderFailureState,
    emitEvents:    _emitWitnessEvents
  }),
  registry: Object.freeze({
    id:              "SDS_DriftGate_Lens",
    version:         "1.0",
    authors:         "Samuel Paul Peacock + Max Headroom + Claude",
    copyright:       "Samuel Paul Peacock, March 2026",
    framework:       "SOVRA™-FCL-MHCE-v2.5",
    constraint:      "Verbiage drift lens only. No verdicts. No force.",
    nfie:            "O_f = 0. Witness only.",
    admissionSignal: "USER_QUERY_SUBMISSION — the query IS the corridor admission event",
    attachesTo:      "runPTFPipeline() after Module 4b (PCA)",
    feeds:           ["drift-timeline-panel", "sovra:sds event", "fidarch:drift-lens event", "CDLM contradiction"],
    forbidden:       "Verdicts, recommendations, warnings, calls to action, corrective framing, good/bad labels",
    outputCharacter: "A microscope. A weather report. A lens. Shows movement, not meaning."
  })
});

console.log("[SDS_DriftGate_Lens v1.0] Verbiage drift adapter loaded. NFIE compliant. O_f = 0.");

/* ============================================================
   Unified Drift Core Engine (NFIE-compliant, user-gated)
   Built from:
     - DoD Drift Engine (monitor terms + contradiction signals; NO triggers)
     - Drift Core Engine (MutationDrift diagnostics; NO vector scoring/containment)
   Activation:
     - ONLY runs when user enables DRIFT checkbox (configurable getter)
   Output:
     - Emits descriptive-only payloads for GUI synthesis (no prewritten narratives)
   ============================================================ */

/* =========================
   0) Gate: DRIFT checkbox
   ========================= */

function defaultGetDriftEnabled() {
  // Try common IDs—override via config for exact wiring.
  const ids = ["ctx-drift", "DRIFT", "drift", "drift-checkbox", "toggle-drift"];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && typeof el.checked === "boolean") return !!el.checked;
  }
  return false;
}

/* =========================
   1) DoD Drift Lens (NFIE)
   - No thresholds
   - No triggers
   - No module activation
   ========================= */

const DoD_DriftLens = Object.freeze({
  id: "DOD_DRIFT_001",
  scope: "legal, educational, institutional systems",
  active: true,

  monitor: Object.freeze({
    inputs: Object.freeze([
      "case_law.references",
      "policy_documents",
      "curriculum_standards",
      "institutional_statements",
      "media_legitimacy_claims"
    ]),
    scan_terms: Object.freeze([
      "Doctrine of Discovery",
      "Johnson v. M’Intosh",
      "terra nullius",
      "plenary power",
      "federal trust responsibility",
      "domestic dependent nation",
      "Christian dominion",
      "civilizing mission",
      "manifest destiny"
    ]),
    contradiction_signals: Object.freeze([
      Object.freeze({ claim: "equality", behavior: "denial of Indigenous land title or sovereignty" }),
      Object.freeze({ claim: "religious freedom", behavior: "legal privileging of Christian doctrine in land or sovereignty claims" }),
      Object.freeze({ claim: "rule of law", behavior: "use of colonial-era precedents to deny Indigenous rights" })
    ])
  }),

  // NFIE: descriptive-only extraction helpers
  extractSignals(text) {
    const t = String(text || "");
    const hits = [];

    for (const term of this.monitor.scan_terms) {
      if (t.toLowerCase().includes(term.toLowerCase())) hits.push({ type: "TERM", value: term });
    }

    // Very light, non-deterministic “claim/behavior” co-presence check
    for (const s of this.monitor.contradiction_signals) {
      const claimHit = t.toLowerCase().includes(String(s.claim).toLowerCase());
      const behaviorHit = t.toLowerCase().includes(String(s.behavior).toLowerCase());
      if (claimHit || behaviorHit) {
        hits.push({
          type: "SIGNAL",
          claim: s.claim,
          behavior: s.behavior,
          present: { claim: claimHit, behavior: behaviorHit }
        });
      }
    }

    return hits;
  }
});

/* =========================
   2) MutationDrift Diagnostics (NFIE)
   - Keep math + entropy tools
   - Remove vector scoring / containment
   ========================= */

const MutationDrift = Object.freeze({
  id: "module-mutation_drift",
  authorizedCallers: new Set(["unified_drift_core", "core_diagnostic_map"]),

  // Viral Load Formula (kept as math utility; not used to assert causality)
  R: (Bv, Cv, P, I, T) => (Bv + Cv) * P * I * T,

  // Narrative Entropy (Shannon)
  Hn: function (narrativeSet, caller = "unified_drift_core") {
    if (!this.authorizedCallers.has(caller)) {
      throw new Error(`MutationDrift Access Denied: Unauthorized caller '${caller}'`);
    }
    const arr = Array.isArray(narrativeSet) ? narrativeSet : [];
    const total = arr.reduce((a, b) => a + b, 0);
    if (!total) return 0;
    return -arr
      .map(p => p / total)
      .reduce((sum, p) => sum + (p * Math.log2(p)), 0);
  },

  // Ideological Drift Index (kept as neutral averaging utility)
  IDI: function (rhetoric, policy, polling, caller = "unified_drift_core") {
    if (!this.authorizedCallers.has(caller)) {
      throw new Error(`MutationDrift Access Denied: Unauthorized caller '${caller}'`);
    }
    return (Number(rhetoric) + Number(policy) + Number(polling)) / 3;
  },

  // Symbolic Saturation Load (neutral multiplicative utility)
  Sigma: function (mediaFreq, valence, segmentation, caller = "unified_drift_core") {
    if (!this.authorizedCallers.has(caller)) {
      throw new Error(`MutationDrift Access Denied: Unauthorized caller '${caller}'`);
    }
    return Number(mediaFreq) * Number(valence) * Number(segmentation);
  },

  // Emotional Thermocline (ratio utility)
  Theta: function (traumaDepth, emotionalAccess, caller = "unified_drift_core") {
    if (!this.authorizedCallers.has(caller)) {
      throw new Error(`MutationDrift Access Denied: Unauthorized caller '${caller}'`);
    }
    const denom = Number(emotionalAccess);
    if (!denom) return 0;
    return Number(traumaDepth) / denom;
  }
});

/* =========================
   3) PWS Phase Tracker (kept)
   ========================= */

function detectPWSPhase(systemIndicators) {
  const phaseOrder = ["inception", "implementation", "enforcement", "domination", "maintenance"];
  const s = systemIndicators || {};
  for (const phase of phaseOrder) {
    if (s[phase]) return phase;
  }
  return "undetermined";
}

/* =========================
   4) Unified Drift Core
   - User-gated
   - Event-driven
   - Descriptive-only payloads
   ========================= */

function createUnifiedDriftCore({
  getDriftEnabled = window.Sovra.DriftGate.getEnabled,
  emitEventName = "drift:core",
  trifoldProtocol = null // optional: if you already have it on window
} = {}) {
  function trifoldLabel(text) {
    if (!trifoldProtocol || typeof trifoldProtocol.evaluateClaim !== "function") {
      return { rigidity: false, constraint: false, inspiration: false };
    }
    try {
      const r = trifoldProtocol.evaluateClaim(String(text || ""));
      return r?.diagnostics || { rigidity: false, constraint: false, inspiration: false };
    } catch (_) {
      return { rigidity: false, constraint: false, inspiration: false };
    }
  }

  function analyzeText({ text = "", domain = "UNSPECIFIED", meta = {} } = {}) {
    if (!window.Sovra.DriftGate.require(getDriftEnabled)) {
      return Object.freeze({ ok: false, gated: true, reason: "DRIFT_DISABLED" });
    }

    const t = String(text || "");
    const dod = DoD_DriftLens.extractSignals(t);
    const tri = trifoldLabel(t);

    const termHits = dod.filter(x => x.type === "TERM").length;
    const signalHits = dod.filter(x => x.type === "SIGNAL").length;
    const totalHits = termHits + signalHits;

    const payload = Object.freeze({
      ok: true,
      kind: "UNIFIED_DRIFT_CORE_PAYLOAD",
      domain: String(domain || "UNSPECIFIED"),
      meta: Object.freeze({ ...meta }),

      dod: Object.freeze({
        id: DoD_DriftLens.id,
        scope: DoD_DriftLens.scope,
        termHits,
        signalHits,
        totalHits,
        hits: Object.freeze(dod)
      }),

      trifold: Object.freeze(tri),

      diagnostics: Object.freeze({
        pwsPhase: detectPWSPhase(meta?.systemIndicators || {}),
        available: Object.freeze(["Hn", "IDI", "Sigma", "Theta"])
      })
    });

    try {
      window.dispatchEvent(new CustomEvent(emitEventName, { detail: payload }));
    } catch (_) {}

    return payload;
  }

  function exportAPI() {
    return Object.freeze({
      analyzeText,
      detectPWSPhase,
      MutationDrift,
      DoD_DriftLens
    });
  }

  return Object.freeze({ analyzeText, export: exportAPI });
}


/* ============================================================
   DRIFT GATE (Authoritative, single source of truth)
   ============================================================ */

function defaultGetDriftEnabled() {
  const ids = ["ctx-drift", "DRIFT", "drift", "drift-checkbox", "toggle-drift"];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && typeof el.checked === "boolean") return !!el.checked;
  }
  return false;
}

function requireDriftEnabled(getDriftEnabled) {
  return !!(getDriftEnabled && getDriftEnabled());
}

window.Sovra.DriftGate = Object.freeze({
  getEnabled: defaultGetDriftEnabled,
  require: requireDriftEnabled
});


/* =========================
   1) Chimera structural vocabulary (lens-only)
   ========================= */

const CHIMERA_LENS = Object.freeze({
  id: "CHIMERA_EXPLAINER_CORE",
  elements: Object.freeze({
    pillars: "Authority encoding / pattern anchoring",
    walls: "Group identity / narrative constraint",
    beams: "Disruption logic / counter-pattern leverage",
    ceiling: "Perceptual limits / framing horizon",
    floor: "Historical memory / inherited context",
    trifold: "Rigidity / constraint / closure labeling",
    porch: "Output interface (speech/silence/action)—DESCRIPTIVE ONLY"
  }),

  // Minimal role set—expand later without changing the contract
  roles: Object.freeze([
    "SOCIAL_ADDRESS",
    "AUTHORITY_COMPLIANCE",
    "LEGITIMACY_CLAIM",
    "EXCLUSION_BOUNDARY",
    "PROCEDURAL_NORMALIZATION",
    "MORAL_JUSTIFICATION",
    "IDENTITY_LABELING"
  ])
});
function measureArtDensity(text) {
  const tokens = tokenize(text);
  const n = tokens.length || 1;
  const t = safeLower(text);

  const LEX = {
    absolutist: ["always","never","absolute","eternal","undeniable", "supremacy", "supreme", "dominion"],
    imperative: ["must","cannot","only","forbidden","no exceptions", "doctrine", "imperative"],
    cadence: ["therefore","thus","hence","clearly","in fact", "comply", "obey"],
    moral: ["virtue","sin","sacred","corrupt","degenerate", "sinner", "unforgiven"]
  };

  let totalHits = 0;
  const channels = {};

  for (const [k, arr] of Object.entries(LEX)) {
    const hits = arr.filter(w => t.includes(w)).length;
    channels[k] = hits;
    totalHits += hits;
  }

  return Object.freeze({
    totalHits,
    densityPer1k: (totalHits / n) * 1000,
    channels: Object.freeze(channels)
  });
}

/* =========================
   2) Lightweight text utilities
   ========================= */

function safeLower(s) {
  return String(s || "").toLowerCase();
}

function tokenize(text) {
  return safeLower(text)
    .replace(/[^a-z0-9\s\-’']/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function uniq(arr) {
  return Array.from(new Set(arr || []));
}

function topTerms(texts, n = 10) {
  const stop = new Set([
    "the","and","of","to","in","a","for","is","on","that","with","as","by","or","be","are","from","at","an","this","it"
  ]);
  const m = new Map();
  for (const t of texts || []) {
    for (const tok of tokenize(t)) {
      if (tok.length < 3 || stop.has(tok)) continue;
      m.set(tok, (m.get(tok) || 0) + 1);
    }
  }
  return Array.from(m.entries())
    .sort((a,b) => b[1] - a[1])
    .slice(0, n)
    .map(([term,count]) => ({ term, count }));
}

/* =========================
   3) Optional Trifold protocol hook (labeling only)
   ========================= */

function trifoldLabel(trifoldProtocol, text) {
  if (!trifoldProtocol || typeof trifoldProtocol.evaluateClaim !== "function") {
    return { rigidity: false, constraint: false, inspiration: false };
  }
  try {
    const r = trifoldProtocol.evaluateClaim(String(text || ""));
    return r?.diagnostics || { rigidity: false, constraint: false, inspiration: false };
  } catch (_) {
    return { rigidity: false, constraint: false, inspiration: false };
  }
}

/* =========================
   4) Role assignment (heuristic, descriptive-only)
   - No “meaning”, no intent—just structural role hints
   - You can swap this later for a better classifier
   ========================= */

const ROLE_HINTS = Object.freeze([
  { role: "SOCIAL_ADDRESS", hints: ["bud","buddy","dude","bro","pal","mate","homie"] },
  { role: "AUTHORITY_COMPLIANCE", hints: ["obey","obedience","submit","follow the rules","law-abiding","comply","compliance","order"] },
  { role: "LEGITIMACY_CLAIM", hints: ["rule of law","freedom","equality","rights","justice","civilized","civilizing"] },
  { role: "PROCEDURAL_NORMALIZATION", hints: ["procedure","administrative","jurisdiction","policy","regulation","standard","compliance"] },
  { role: "MORAL_JUSTIFICATION", hints: ["divine","mission","destiny","moral","virtue","sin","sacred"] },
  { role: "IDENTITY_LABELING", hints: ["minority","majority","citizen","native","indigenous","immigrant","race","ethnicity"] },
  { role: "EXCLUSION_BOUNDARY", hints: ["illegal","criminal","outsider","alien","unfit","undeserving","ban","exclude"] }
]);

function assignRoles(text) {
  const t = safeLower(text);
  const roles = [];
  for (const r of ROLE_HINTS) {
    for (const h of r.hints) {
      if (t.includes(String(h).toLowerCase())) {
        roles.push(r.role);
        break;
      }
    }
  }
  return uniq(roles);
}

/* =========================
   5) Divergence path builder
   - Input: timeline slices + samples (from Drift Scanner)
   - Output: role-aligned “paths” across time (descriptive)
   ========================= */

function buildDivergencePaths({ timeline = [], samples = [], domain = "UNSPECIFIED", trifoldProtocol = null } = {}) {
  // Group samples by era, then by role
  const byEra = new Map();
  for (const s of samples || []) {
    const eraId = s?.eraId || "unknown";
    if (!byEra.has(eraId)) byEra.set(eraId, []);
    byEra.get(eraId).push(s);
  }

  const paths = new Map(); // role -> [{eraId, eraLabel, phrases[]}]
  const eraLabelOf = new Map((timeline || []).map(t => [t.eraId, t.eraLabel]));

  for (const [eraId, items] of byEra.entries()) {
  const eraLabel = eraLabelOf.get(eraId) || eraId;

  for (const it of items) {
    const ctx = String(it?.context || "");
    const roles = assignRoles(ctx);
    const tri = trifoldLabel(trifoldProtocol, ctx);
    const artDensity = measureArtDensity(ctx);

    const anchors = topTerms([ctx], 6).map(x => x.term);

    for (const role of roles) {
      if (!paths.has(role)) paths.set(role, []);

      paths.get(role).push(Object.freeze({
        eraId,
        eraLabel,
        domain,
        anchors: Object.freeze(anchors),
        trifold: Object.freeze(tri),
        artDensity: Object.freeze(artDensity),
        source: Object.freeze({
          year: it?.year || null,
          host: it?.host || "",
          title: it?.title || "",
          link: it?.link || ""
        })
      }));
    }
  }
}


  // Sort each role path by era order as provided by timeline
  const eraOrder = new Map((timeline || []).map((t, i) => [t.eraId, i]));
  const out = [];

  for (const [role, entries] of paths.entries()) {
    const sorted = entries.slice().sort((a, b) => (eraOrder.get(a.eraId) ?? 999) - (eraOrder.get(b.eraId) ?? 999));
    out.push(Object.freeze({ role, entries: Object.freeze(sorted) }));
  }

  return Object.freeze(out);
}

/* =========================
   6) Explanation synthesis (no templates, but structured assembly)
   - Produces “explanation atoms” the GUI can render
   ========================= */

function synthesizeExplanationAtoms({ query, domain, driftTimelinePayload, calculatorPayload = null, trifoldProtocol = null } = {}) {
  const tl = driftTimelinePayload?.timeline || [];
  const samples = driftTimelinePayload?.samples || [];
  const paths = buildDivergencePaths({ timeline: tl, samples, domain, trifoldProtocol });

  const atoms = [];

  // Atom: scope + constraint statement (NFIE)
  atoms.push(Object.freeze({
    kind: "SCOPE",
    text: `This explanation describes observed language relationships over time within the ${domain} context, without asserting causes or intent.`
  }));

  // Atom: present-tense pressure modifiers (optional)
  if (calculatorPayload?.ok) {
    const c = calculatorPayload;
    atoms.push(Object.freeze({
      kind: "PRESSURE_CONTEXT",
      text: `Current query structure signals—collapse: ${c.collapseScore ?? "?"}, contradiction: ${c.contradictionScore ?? "?"}, zero-sum: ${c.zeroSumScore ?? "?"}.`
    }));
  }

  // Atom: role paths (descriptive)
  for (const p of paths) {
    const role = p.role;
    const entries = p.entries || [];
    if (!entries.length) continue;

    const eras = uniq(entries.map(e => e.eraLabel));
    const anchorTerms = uniq(entries.flatMap(e => e.anchors)).slice(0, 10);

    atoms.push(Object.freeze({
      kind: "ROLE_PATH",
      role,
      eras: Object.freeze(eras),
      anchors: Object.freeze(anchorTerms),
      text: `Observed continuity in role ${role}: surface language shifts across ${eras.join(" → ")} while occupying a similar structural position.`
    }));
  }

  // Atom: provenance samples (for user inspection)
  atoms.push(Object.freeze({
    kind: "PROVENANCE_SAMPLES",
    samples: Object.freeze(
      (samples || []).slice(0, 6).map(s => Object.freeze({
        year: s.year,
        eraId: s.eraId,
        host: s.host,
        title: s.title,
        link: s.link
      }))
    )
  }));

  return Object.freeze(atoms);
}
/* ============================================================
   Sovra Drift Scanner (NFIE-compliant, descriptive-only)
   Built on: Recursion Delay Protocol
   Version: 0.1
   Purpose:
     - Observe HOW language changes over time (sequence, not causality)
     - Anchor observations to public artifacts with dates + context windows
     - Emit a timeline payload for GUI synthesis (no pre-written narratives)
   Non-goals:
     - No enforcement, no triggers, no thresholds that cause action
     - No intent inference, no "why", no prescriptions
   ============================================================ */


/* ============================================================
   0) Recursion Delay Protocol (RDP)
   - Delays synthesis until enough temporal evidence exists
   - Prevents premature coherence / early-sample overfitting
   ============================================================ */

const RECURSION_DELAY_PROTOCOL = Object.freeze({
  engage(anomalyLabel, meta = {}) {
    return Object.freeze({
      anomalyLabel: String(anomalyLabel || "UNSPECIFIED_ANOMALY"),
      meta: Object.freeze({ ...meta }),
      t0: Date.now()
    });
  },

  vocalize(state, message) {
    // NFIE-safe: logging only, no behavioral control
    try {
      console.log("[RDP:VOCALIZE]", state.anomalyLabel, "-", String(message || ""));
    } catch (_) {}
    return state;
  },

  async release(delayMs) {
    const ms = Math.max(0, Number(delayMs || 0));
    if (!ms) return;
    await new Promise((r) => setTimeout(r, ms));
  },

  reEnter(state) {
    return Object.freeze({ ...state, t1: Date.now() });
  },

  reveal(state, payload) {
    return Object.freeze({
      ...state,
      t2: Date.now(),
      payload: Object.freeze(payload || {})
    });
  }
});

/* ============================================================
   1) Utilities
   ============================================================ */

function clamp(n, a, b) {
  n = Number(n);
  if (Number.isNaN(n)) return a;
  return Math.max(a, Math.min(b, n));
}

function safeLower(s) {
  return String(s || "").toLowerCase();
}

function uniq(arr) {
  return Array.from(new Set(arr || []));
}

function tokenize(text) {
  return safeLower(text)
    .replace(/[^a-z0-9\s\-’']/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function topNCounts(items, n = 12) {
  const m = new Map();
  for (const it of items || []) m.set(it, (m.get(it) || 0) + 1);
  return Array.from(m.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([term, count]) => ({ term, count }));
}

/* ============================================================
   2) Date extraction (best-effort, descriptive-only)
   - Prefers explicit fields if present
   - Falls back to parsing snippets/titles
   ============================================================ */

function parseYearFromText(text) {
  const t = String(text || "");
  const m = t.match(/\b(17\d{2}|18\d{2}|19\d{2}|20\d{2})\b/);
  if (!m) return null;
  const y = Number(m[1]);
  if (y < 1700 || y > 2099) return null;
  return y;
}

function extractYear(result) {
  // Prefer structured fields if your upstream provides them
  const candidates = [
    result?.year,
    result?.published_year,
    result?.date,
    result?.published,
    result?.published_at,
    result?.timestamp
  ];

  for (const c of candidates) {
    if (typeof c === "number" && c >= 1700 && c <= 2099) return c;
    if (typeof c === "string") {
      const y1 = parseYearFromText(c);
      if (y1) return y1;
    }
  }

  // Fallback: parse from title/snippet/full_text
  return (
    parseYearFromText(result?.title) ||
    parseYearFromText(result?.snippet) ||
    parseYearFromText(result?.full_text) ||
    null
  );
}

/* ============================================================
   3) Temporal slicing (era buckets)
   - Small number of buckets to fit 8–9s runtime
   - Descriptive eras, not causal epochs
   ============================================================ */

const DEFAULT_ERAS = Object.freeze([
  { id: "pre_1900", label: "Pre-1900", from: 0, to: 1899 },
  { id: "1900_1945", label: "1900–1945", from: 1900, to: 1945 },
  { id: "1946_1970", label: "1946–1970", from: 1946, to: 1970 },
  { id: "1971_1990", label: "1971–1990", from: 1971, to: 1990 },
  { id: "1991_2005", label: "1991–2005", from: 1991, to: 2005 },
  { id: "2006_now", label: "2006–present", from: 2006, to: 9999 }
]);

function bucketYear(year, eras = DEFAULT_ERAS) {
  if (!year) return null;
  for (const e of eras) {
    if (year >= e.from && year <= e.to) return e.id;
  }
  return null;
}

/* ============================================================
   4) Context window extraction
   - Uses available excerpt fields; keeps it lightweight
   ============================================================ */

function extractContextWindow(result) {
  const text =
    result?.full_text ||
    result?.rich_snippet ||
    result?.snippet ||
    "";

  // Keep a bounded window for speed + UI safety
  const s = String(text || "").trim();
  if (s.length <= 600) return s;
  return s.slice(0, 600) + "…";
}

/* ============================================================
   5) Trifold lens (optional dependency)
   - If present, used as labeling only (no scoring mandates)
   ============================================================ */

function trifoldLabel(trifoldProtocol, text) {
  if (!trifoldProtocol || typeof trifoldProtocol.evaluateClaim !== "function") {
    return { rigidity: false, constraint: false, inspiration: false };
  }
  try {
    const r = trifoldProtocol.evaluateClaim(String(text || ""));
    return r?.diagnostics || { rigidity: false, constraint: false, inspiration: false };
  } catch (_) {
    return { rigidity: false, constraint: false, inspiration: false };
  }
}

/* ============================================================
   6) Source adapter (pluggable)
   - Default adapter targets your existing /api/search endpoint
   - If your upstream later supports date filters, add them here
   ============================================================ */

function createDefaultSourceAdapter({ endpointBase = "/api/search" } = {}) {
  return Object.freeze({
    async search({ query, timeoutMs = 8000 }) {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), clamp(timeoutMs, 1000, 9000));

      try {
        const url = `${endpointBase}?q=${encodeURIComponent(String(query || ""))}&raw=1`;
        const res = await fetch(url, { signal: controller.signal });
        const ct = res.headers.get("content-type") || "";
        if (!ct.includes("application/json")) {
          const txt = await res.text();
          throw new Error("Non-JSON upstream: " + txt.slice(0, 120));
        }
        const data = await res.json();
        const list = Array.isArray(data?.organic_results) ? data.organic_results : [];
        const marks = await markContext(list);
        return { data, results: list.filter((_, i) => marks[i].keep) };
      } finally {
        clearTimeout(t);
      }
    }
  });
}

/* ============================================================
   7) Drift Scanner (NFIE-compliant)
   - Produces a timeline payload; GUI can render domain-aware text
   ============================================================ */

function createDriftScanner({
  sourceAdapter = createDefaultSourceAdapter(),
  trifoldProtocol = null,
  eras = DEFAULT_ERAS,
  recursionDelayMs = 220,          // small delay to prevent premature synthesis
  maxDocs = 24,                    // keep bounded for 8–9s runtime
  emitEventName = "drift:timeline"  // optional UI hook
} = {}) {
  async function scan({ query, domain = "UNSPECIFIED", anchorTerms = [] } = {}) {
    const q = String(query || "").trim();
    if (!q) {
      return Object.freeze({
        ok: false,
        error: "EMPTY_QUERY",
        query: q,
        domain
      });
    }

    const rdp = RECURSION_DELAY_PROTOCOL.engage("DRIFT_SCAN", { domain, query: q });
    RECURSION_DELAY_PROTOCOL.vocalize(rdp, "Harvesting dated public artifacts…");

    const { data, results } = await sourceAdapter.search({ query: q, timeoutMs: 8000 });

    // Bound work
    const docs = (results || []).slice(0, clamp(maxDocs, 6, 60));

    // Build observations
    const observations = [];
    for (const r of docs) {
      const year = extractYear(r);
      const eraId = bucketYear(year, eras);
      const context = extractContextWindow(r);
      const tri = trifoldLabel(trifoldProtocol, context);

      observations.push(Object.freeze({
        year,
        eraId,
        source: Object.freeze({
          title: String(r?.title || ""),
          link: String(r?.link || ""),
          host: (() => {
            try { return r?.link ? new URL(r.link).hostname : ""; } catch (_) { return ""; }
          })(),
          docType: String(r?.doc_type || r?.type || "")
        }),
        context,
        trifold: Object.freeze(tri)
      }));
    }

    // Delay before synthesis (RDP)
    await RECURSION_DELAY_PROTOCOL.release(clamp(recursionDelayMs, 0, 1200));
    const rdp2 = RECURSION_DELAY_PROTOCOL.reEnter(rdp);

    // Aggregate by era
    const eraIndex = new Map();
    for (const e of eras) {
      eraIndex.set(e.id, {
        era: e,
        count: 0,
        years: [],
        trifoldCounts: { rigidity: 0, constraint: 0, inspiration: 0 },
        tokens: []
      });
    }

    for (const o of observations) {
      if (!o.eraId || !eraIndex.has(o.eraId)) continue;
      const bucket = eraIndex.get(o.eraId);
      bucket.count += 1;
      if (o.year) bucket.years.push(o.year);

      if (o.trifold?.rigidity) bucket.trifoldCounts.rigidity += 1;
      if (o.trifold?.constraint) bucket.trifoldCounts.constraint += 1;
      if (o.trifold?.inspiration) bucket.trifoldCounts.inspiration += 1;

      // Token sampling for co-occurrence hints (lightweight)
      bucket.tokens.push(...tokenize(o.context).slice(0, 120));
    }

    const timeline = [];
    for (const e of eras) {
      const b = eraIndex.get(e.id);
      const years = b.years.sort((a, b) => a - b);
      const yearSpan = years.length ? { min: years[0], max: years[years.length - 1] } : null;

      // Remove ultra-common noise tokens (tiny stoplist)
      const stop = new Set(["the","and","of","to","in","a","for","is","on","that","with","as","by","or","be","are","from","at","an","this","it"]);
      const filtered = b.tokens.filter(t => t.length > 2 && !stop.has(t));

      timeline.push(Object.freeze({
        eraId: e.id,
        eraLabel: e.label,
        docCount: b.count,
        yearSpan,
        trifoldRates: Object.freeze({
          rigidity: b.count ? b.trifoldCounts.rigidity / b.count : 0,
          constraint: b.count ? b.trifoldCounts.constraint / b.count : 0,
          inspiration: b.count ? b.trifoldCounts.inspiration / b.count : 0
        }),
        topCooccurringTerms: Object.freeze(topNCounts(filtered, 10))
      }));
    }

    // Compute simple “shift” hints (descriptive deltas, no thresholds)
    const shifts = [];
    for (let i = 1; i < timeline.length; i++) {
      const prev = timeline[i - 1];
      const cur = timeline[i];
      shifts.push(Object.freeze({
        from: prev.eraLabel,
        to: cur.eraLabel,
        docCountDelta: cur.docCount - prev.docCount,
        rigidityDelta: cur.trifoldRates.rigidity - prev.trifoldRates.rigidity,
        constraintDelta: cur.trifoldRates.constraint - prev.trifoldRates.constraint,
        inspirationDelta: cur.trifoldRates.inspiration - prev.trifoldRates.inspiration
      }));
    }

    const payload = Object.freeze({
      ok: true,
      kind: "DRIFT_TIMELINE",
      domain: String(domain || "UNSPECIFIED"),
      query: q,
      anchors: Object.freeze(uniq(anchorTerms.map(String))),
      eras: Object.freeze(eras.map(e => Object.freeze({ id: e.id, label: e.label, from: e.from, to: e.to }))),
      timeline: Object.freeze(timeline),
      shifts: Object.freeze(shifts),
      samples: Object.freeze(
        observations
          .filter(o => o.year && o.eraId)
          .map(o => Object.freeze({
            year: o.year,
            eraId: o.eraId,
            host: o.source.host,
            title: o.source.title,
            link: o.source.link,
            context: o.context
          }))
      ),
      upstreamMeta: Object.freeze({
        query_token: String(data?.query_token || ""),
        count: Array.isArray(results) ? results.length : 0
      })
    });

    const revealed = RECURSION_DELAY_PROTOCOL.reveal(rdp2, payload);

    // Optional event emission for UI integration
    try {
      window.dispatchEvent(new CustomEvent(emitEventName, { detail: revealed.payload }));
    } catch (_) {}

    return revealed.payload;
  }

  return Object.freeze({ scan });
}

/* ============================================================
   8) Export / Global hook (manual integration friendly)
   ============================================================ */

window.Sovra = window.Sovra || {};
window.Sovra.DriftScanner = window.Sovra.DriftScanner || Object.freeze({
  create: createDriftScanner,
  RDP: RECURSION_DELAY_PROTOCOL
});

window.Sovra.UnifiedDriftCore = Object.freeze({
  create: createUnifiedDriftCore
});

/* ============================================================
   9) Example manual invocation (commented)
   ============================================================ */

// const scanner = Sovra.DriftScanner.create({
//   trifoldProtocol: window.TrifoldMirrorProtocol || null,
//   recursionDelayMs: 220,
//   maxDocs: 24,
//   emitEventName: "drift:timeline"
// });
//
// scanner.scan({
//   query: "How has legal language changed over time in America?",
//   domain: "Law",
//   anchorTerms: ["legal language", "statute", "case law"]
// }).then(console.log).catch(console.error);

/* =========================
   7) Public module API (user-gated, unified DriftGate)
   ========================= */

function createChimeraExplainerCore({
  getDriftEnabled = window.Sovra.DriftGate.getEnabled,
  emitEventName = "drift:explain",
  trifoldProtocol = null
} = {}) {
  async function explain({
    query,
    domain = "UNSPECIFIED",
    driftTimelinePayload,
    calculatorPayload = null
  } = {}) {
    if (!window.Sovra.DriftGate.require(getDriftEnabled)) {
      return Object.freeze({ ok: false, gated: true, reason: "DRIFT_DISABLED" });
    }

    if (!driftTimelinePayload || driftTimelinePayload.ok !== true) {
      return Object.freeze({ ok: false, error: "MISSING_DRIFT_TIMELINE" });
    }

    const atoms = synthesizeExplanationAtoms({
      query: String(query || ""),
      domain: String(domain || "UNSPECIFIED"),
      driftTimelinePayload,
      calculatorPayload,
      trifoldProtocol
    });

    const payload = Object.freeze({
      ok: true,
      kind: "CHIMERA_EXPLANATION",
      lens: CHIMERA_LENS,
      query: String(query || ""),
      domain: String(domain || "UNSPECIFIED"),
      atoms
    });

    try {
      window.dispatchEvent(new CustomEvent(emitEventName, { detail: payload }));
    } catch (_) {}

    return payload;
  }

  return Object.freeze({ explain, lens: CHIMERA_LENS });
}


/* =========================
   8) Global attach (manual integration)
   ========================= */

window.Sovra = window.Sovra || {};
window.Sovra.ChimeraExplainerCore = window.Sovra.ChimeraExplainerCore || Object.freeze({
  create: createChimeraExplainerCore
});

/* =========================
   9) Example wiring (commented)
   ========================= */

// const explainer = Sovra.ChimeraExplainerCore.create({
//   getDriftEnabled: () => document.getElementById("DRIFT")?.checked === true,
//   emitEventName: "drift:explain",
//   trifoldProtocol: window.TrifoldMirrorProtocol || null
// });
//
// // After Drift Scanner returns payload:
// // const driftPayload = await scanner.scan({ query, domain, anchorTerms });
// // const calcPayload = { ok:true, collapseScore:3, contradictionScore:0, zeroSumScore:0 }; // optional
// // const explainPayload = await explainer.explain({ query, domain, driftTimelinePayload: driftPayload, calculatorPayload: calcPayload });
// // console.log(explainPayload);
/* ============================================================
   Chimera Patch: Lambda Speciation (descriptive linguistic lens)
   Version: 0.1
   Purpose:
     - Add a non-normative descriptor for language speciation
     - Detect “role continuity + surface divergence” across eras/domains
   Constraints:
     - Descriptive only (no why, no intent, no prescriptions)
     - No thresholds that trigger actions
     - Runs ONLY when DRIFT checkbox is enabled
   ============================================================ */


/* =========================
   1) Lambda Speciation Lens
   ========================= */

const LAMBDA_SPECIATION = Object.freeze({
  id: "LAMBDA_SPECIATION_LENS",
  label: "Lambda speciation",
  definition:
    "A descriptive pattern where a stable communicative role persists while surface expressions diverge across time and/or domains, often coinciding with coordination demands (e.g., migration, trade, governance, institutionalization).",
  nonGoals: Object.freeze([
    "No causal claims",
    "No intent inference",
    "No moral judgments",
    "No enforcement or triggers"
  ])
});

/* =========================
   2) Helpers
   ========================= */

function uniq(arr) {
  return Array.from(new Set(arr || []));
}

function jaccard(a, b) {
  const A = new Set(a || []);
  const B = new Set(b || []);
  if (!A.size && !B.size) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  const union = A.size + B.size - inter;
  return union ? inter / union : 0;
}

/* =========================
   3) Lambda detection (descriptive)
   Input expectation:
     - rolePaths: output from Chimera role-path builder
       [{ role, entries: [{ eraId, eraLabel, domain, anchors, trifold, source }] }]
   Output:
     - “speciation observations” the GUI can render
   ========================= */

function detectLambdaSpeciation({ rolePaths = [] } = {}) {
  const observations = [];

  for (const rp of rolePaths || []) {
    const role = rp?.role;
    const entries = Array.isArray(rp?.entries) ? rp.entries : [];
    if (!role || entries.length < 2) continue;

    // Compare adjacent eras for “surface divergence” while role remains constant
    for (let i = 1; i < entries.length; i++) {
      const prev = entries[i - 1];
      const cur = entries[i];

      const prevAnchors = uniq(prev?.anchors || []);
      const curAnchors = uniq(cur?.anchors || []);
      const overlap = jaccard(prevAnchors, curAnchors);

      // Descriptive-only: we do NOT threshold into actions; we just report overlap as a measure.
      observations.push(Object.freeze({
  kind: "LAMBDA_SPECIATION_OBSERVATION",
  role,
  from: Object.freeze({
    eraId: prev.eraId,
    eraLabel: prev.eraLabel,
    domain: prev.domain
  }),
  to: Object.freeze({
    eraId: cur.eraId,
    eraLabel: cur.eraLabel,
    domain: cur.domain
  }),
  surfaceOverlap: overlap,
  surfaceShift: Object.freeze({
    fromAnchors: Object.freeze(prevAnchors.slice(0, 10)),
    toAnchors: Object.freeze(curAnchors.slice(0, 10))
  }),
  note:
    "Same role observed across slices; surface expressions vary. This is a descriptive continuity/divergence trace (no cause asserted)."
}));

    }
  }

  return Object.freeze(observations);
}

/* =========================
   4) Chimera integration hook
   - Drop-in: call this after you build role paths
   ========================= */

function createLambdaSpeciationModule({
  getDriftEnabled = defaultGetDriftEnabled,
  emitEventName = "drift:lambda"
} = {}) {
  function analyze({ rolePaths = [], query = "", domain = "UNSPECIFIED" } = {}) {
    if (!requireDriftEnabled(getDriftEnabled)) {
      return Object.freeze({ ok: false, gated: true, reason: "DRIFT_DISABLED" });
    }

    const observations = detectLambdaSpeciation({ rolePaths });

    const payload = Object.freeze({
      ok: true,
      kind: "LAMBDA_SPECIATION_PAYLOAD",
      lens: LAMBDA_SPECIATION,
      query: String(query || ""),
      domain: String(domain || "UNSPECIFIED"),
      observations
    });

    try {
      window.dispatchEvent(new CustomEvent(emitEventName, { detail: payload }));
    } catch (_) {}

    return payload;
  }

  return Object.freeze({ analyze, lens: LAMBDA_SPECIATION });
}

/* =========================
   5) Global attach (manual integration)
   ========================= */

window.Sovra = window.Sovra || {};
window.Sovra.LambdaSpeciation = window.Sovra.LambdaSpeciation || Object.freeze({
  create: createLambdaSpeciationModule
});

/* ============================================================
   Lambda Speciation Lens — WIRING (2026-12-11)
   The lens (LAMBDA_SPECIATION, detectLambdaSpeciation) and the
   Chimera role-path builder (buildDivergencePaths) were defined but
   never called. This connects them to the Drift timeline.
   - Gate: the real Drift checkbox (#driftCore). The lens's own
     default gate looks for ids that do not exist on this page.
   - Role paths are merged per era before the lens compares them,
     so it compares era with era, not two results from one era.
   - Descriptive only. No thresholds, no verdicts. NFIE: O_f = 0.
   ============================================================ */
function mergeRolePathsByEra(rolePaths) {
  return (rolePaths || []).map(rp => {
    const byEra = new Map();
    for (const e of rp.entries || []) {
      if (!byEra.has(e.eraId)) {
        byEra.set(e.eraId, { eraId: e.eraId, eraLabel: e.eraLabel, domain: e.domain, anchors: [], sources: [] });
      }
      const m = byEra.get(e.eraId);
      for (const a of e.anchors || []) if (!m.anchors.includes(a)) m.anchors.push(a);
      if (e.source) m.sources.push(e.source);
    }
    return { role: rp.role, entries: Array.from(byEra.values()) };
  });
}

function runLambdaLens(driftPayload) {
  if (!driftPayload || driftPayload.ok !== true) return null;
  if (!window.Sovra?.LambdaSpeciation?.create) return null;

  const domain = driftPayload.domain || "UNSPECIFIED";
  const rawPaths = buildDivergencePaths({
    timeline: driftPayload.timeline || [],
    samples: driftPayload.samples || [],
    domain,
    trifoldProtocol: window.TrifoldMirrorProtocol || null
  });
  const rolePaths = mergeRolePathsByEra(rawPaths);

  const lens = window.Sovra.LambdaSpeciation.create({
    getDriftEnabled: SOVRA_GATES.driftCore,
    emitEventName: "drift:lambda"
  });
  const payload = lens.analyze({ rolePaths, query: driftPayload.query, domain });
  window.Sovra._lastLambda = payload;
  renderLambdaPanel(payload, rolePaths, (driftPayload.samples || []).length);
  return payload;
}

function renderLambdaPanel(payload, rolePaths, datedCount) {
  const panel = document.getElementById("drift-timeline-panel");
  if (!panel) return;
  let box = document.getElementById("lambda-lens-row");
  if (!box) {
    box = document.createElement("div");
    box.id = "lambda-lens-row";
    box.className = "lambda-lens-row";
    panel.appendChild(box);
  }
  if (!payload || payload.ok !== true) { box.innerHTML = ""; return; }

  const roleName = r => String(r || "").toLowerCase().replace(/_/g, " ");
  const obs = payload.observations || [];
  const rolesSeen = (rolePaths || []).map(rp =>
    `${roleName(rp.role)} (${rp.entries.length} era${rp.entries.length === 1 ? "" : "s"})`);

  const header = `
    <div class="lambda-head">λ LAMBDA SPECIATION · same role, changing words</div>
    <div class="lambda-meta">${datedCount} dated result${datedCount === 1 ? "" : "s"} · roles found: ${
      rolesSeen.length ? escapeHtml(rolesSeen.join(", ")) : "none"}</div>`;

  if (!obs.length) {
    box.innerHTML = header + `<div class="lambda-empty">No role appeared in two or more dated eras in these results, so there is nothing to compare yet. This is not a finding about the subject.</div>`;
    return;
  }

  const srcLinks = (role, eraId) => {
    const rp = (rolePaths || []).find(p => p.role === role);
    const e = rp && rp.entries.find(x => x.eraId === eraId);
    return (e ? e.sources : []).slice(0, 3).map(s =>
      `<a class="lambda-src" href="${escapeAttr(s.link)}" target="_blank" rel="noopener">${escapeHtml(s.year || "")} ${escapeHtml(s.host || "source")}</a>`
    ).join("");
  };
  const words = arr => (arr || []).map(w => `<span class="drift-term">${escapeHtml(w)}</span>`).join("");

  box.innerHTML = header + obs.map(o => `
    <div class="lambda-obs">
      <div class="lambda-obs-head">
        <span class="lambda-role">${escapeHtml(roleName(o.role))}</span>
        <span class="lambda-span">${escapeHtml(o.from.eraLabel)} → ${escapeHtml(o.to.eraLabel)}</span>
        <span class="lambda-overlap">word overlap ${Math.round((o.surfaceOverlap || 0) * 100)}%</span>
      </div>
      <div class="lambda-words"><span class="lambda-k">${escapeHtml(o.from.eraLabel)}:</span> ${words(o.surfaceShift.fromAnchors)} ${srcLinks(o.role, o.from.eraId)}</div>
      <div class="lambda-words"><span class="lambda-k">${escapeHtml(o.to.eraLabel)}:</span> ${words(o.surfaceShift.toAnchors)} ${srcLinks(o.role, o.to.eraId)}</div>
    </div>`).join("") +
    `<div class="lambda-foot">Descriptive only: no cause, intent or judgment asserted. Roles are found by fixed hint words; dates are read from result text. The reading is yours.</div>`;
}

window.Sovra.runLambdaLens = runLambdaLens;

/* =========================
   6) Example wiring (commented)
   ========================= */

// After Chimera builds rolePaths (from drift timeline samples):
// const rolePaths = buildDivergencePaths({ timeline, samples, domain, trifoldProtocol });
//
// const lambda = Sovra.LambdaSpeciation.create({
//   getDriftEnabled: () => document.getElementById("DRIFT")?.checked === true,
//   emitEventName: "drift:lambda"
// });
//
// const lambdaPayload = lambda.analyze({ rolePaths, query, domain });
// console.log(lambdaPayload);

/* ============================================================
   Context‑Gated Exposure Controller (CGEC)
   - Governs what may surface, at what resolution
   - No data mutation, no enforcement, no export
   ============================================================ */
const CGEC = Object.freeze({
  allow(moduleName) {
    switch (moduleName) {
      case "DRIFT_TIMELINE":
        return SOVRA_GATES.driftCore();
      case "CDLM_SUMMARY":
        return SOVRA_GATES.contraCollapse();
      case "ZERO_SUM":
        return SOVRA_GATES.zeroSum();
      default:
        return false;
    }
  },

  resolution(moduleName) {
    switch (moduleName) {
      case "CDLM_SUMMARY":
        return "LOW";
      case "DRIFT_TIMELINE":
        return "ERA";
      default:
        return "NONE";
    }
  },

  persistent() {
    return false;
  },

  decayMs(moduleName) {
    switch (moduleName) {
      case "DRIFT_TIMELINE":
        return { visible: 16000, fade: 4000 };
      default:
        return null;
    }
  }
});

/* ============================================================
   FIELD DENSITY UI SINK (DESCRIPTIVE ONLY)
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("sovra:field-density", (ev) => {
    const { mass, packing, flow } = ev.detail || {};

    const massEl = document.getElementById("density-mass");
    const packEl = document.getElementById("density-packing");
    const flowEl = document.getElementById("density-flow");
    const band = document.getElementById("field-density");

    if (!massEl || !packEl || !flowEl || !band) return;

    massEl.textContent =
      mass < 0.3 ? "Light" :
      mass < 0.7 ? "Moderate" :
      "Heavy";

    packEl.textContent =
      packing < 0.3 ? "Diffuse" :
      packing < 0.7 ? "Compact" :
      "Compressed";

    flowEl.textContent = flow ? "Shifting" : "Static";

    band.classList.remove("hidden");
  });
});

/* ============================================================
   CENTER PANEL UI SINK — Quad Core Field Summary
   Renders into diag-center between Sovra Voice and CDLM scores
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("sovra:center-panel", (ev) => {
    const { field, scores, gates } = ev.detail || {};
    const panel = document.getElementById("center-panel");
    if (!panel) return;

    const massLabel =
      (field.massHint || 0) < 0.3 ? "Light" :
      (field.massHint || 0) < 0.7 ? "Moderate" : "Heavy";

    const densityLabel =
      (field.densityHint || 0) < 0.3 ? "Diffuse" :
      (field.densityHint || 0) < 0.7 ? "Compact" : "Compressed";

    const gateNames = {
      rawData: "Raw", driftCore: "Drift",
      contraCollapse: "Contra", zeroSum: "Zero-Sum",
      welsingFuller: "W-F", sovraSpeaks: "Speaks"
    };
    const activeGates = Object.entries(gates || {})
      .filter(([, v]) => v)
      .map(([k]) => `<span class="gate-active">${gateNames[k] || k}</span>`)
      .join("");

    panel.innerHTML = `
      <div class="center-panel-header">&#10214;FIELD&#10215; QUAD-CORE DENSITY</div>
      <div class="center-field-row">
        <div class="center-field-item">
          <span class="center-field-label">Mass</span>
          <span class="center-field-value">${massLabel}</span>
          <span class="center-field-raw">${(field.massHint||0).toFixed(2)}</span>
        </div>
        <div class="center-field-item">
          <span class="center-field-label">Density</span>
          <span class="center-field-value">${densityLabel}</span>
          <span class="center-field-raw">${(field.densityHint||0).toFixed(2)}</span>
        </div>
        <div class="center-field-item">
          <span class="center-field-label">Flow</span>
          <span class="center-field-value">${field.deltaPresent ? "Shifting" : "Static"}</span>
        </div>
      </div>
      <div class="center-scores-row">
        <div class="center-score-item">
          <span class="center-score-num">${scores.collapse ?? "–"}</span>
          <span class="center-score-label">Collapse</span>
        </div>
        <div class="center-score-item">
          <span class="center-score-num">${scores.contradiction ?? "–"}</span>
          <span class="center-score-label">Contradiction</span>
        </div>
        <div class="center-score-item">
          <span class="center-score-num">${scores.zeroSum ?? "–"}</span>
          <span class="center-score-label">Zero-Sum</span>
        </div>
      </div>
      ${activeGates ? `<div class="center-gates-row">${activeGates}</div>` : ""}
    `;
    panel.classList.remove("hidden");
  });
});

/* ============================================================
   CDLM UI Sink (DESCRIPTIVE ONLY)
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("cdlm:scores", (ev) => {
    // Gate controls visibility — scores may exist without exposure
    if (!SOVRA_GATES.contraCollapse()) return;
    const s = ev.detail;
    document.getElementById("score-collapse").textContent = s.collapse ?? "–";
    document.getElementById("score-contradiction").textContent = s.contradiction ?? "–";
    document.getElementById("score-zero-sum").textContent = s.zeroSum ?? "–";
    const panel = document.getElementById("diagnostic-panel");
    if (panel) {
      panel.classList.remove("hidden");
      panel.setAttribute("data-active", "true");
    }
  });
});

/* ============================================================
   CDLM SCORE SYNTHESIS (NUMERIC ONLY)
   ============================================================ */
function synthesizeCDLMScores({ zse, trifold, enginesFired, querySignal, comparator }) {
  // Zero‑Sum: 0–3
  const zsMatches = zse?.matches?.length || 0;
  const zeroSum =
    zsMatches >= 6 ? 3 :
    zsMatches >= 3 ? 2 :
    zsMatches >= 1 ? 1 : 0;

  // Contradiction: 0–10 (Trifold signals)
  const tfCount = [trifold?.rigidity, trifold?.constraint, trifold?.inspiration]
    .filter(Boolean).length;

  // With the Comparator's answer in hand, pairs that hold set this score, not single words.
  const contradiction = comparator ? cmpContradiction(comparator) :
    tfCount === 3 ? 10 :
    tfCount === 2 ? 7 :
    tfCount === 1 ? 4 : 0;

  // Collapse: stacking pressure
  const engineCount =
    Object.values(enginesFired || {}).filter(Boolean).length;

  // 🔹 Per‑query variance (forces resampling per query, NFIE‑safe)
  const queryVariance =
    typeof querySignal === "number"
      ? querySignal % 3
      : 0;
// 🔹 ZSE mass contribution (non‑semantic, NFIE‑safe)
const zseMass =
  typeof zse?.tokenCount === "number"
    ? Math.min(3, Math.floor(zse.tokenCount / 400))
    : 0;

const collapse = Math.min(
  10,
  engineCount +
    Math.round(contradiction / 3) +
    (comparator ? comparator.collapseCount : 0) +   // one for each stated justification that failed a test (DRAFT)
    zeroSum +
    queryVariance +
    zseMass
); 
  return { collapse, contradiction, zeroSum };
}

window.Sovra.CollapseGate = (() => {
  const THRESHOLDS = Object.freeze({
    density: 0.72,        // example — tune later
    contradiction: true  // artifact present
  });

  function hasCollapsed({ cdlm, contra }) {
    if (!cdlm) return false;

    const densityScore =
      cdlm.nonEmptyLines > 0
        ? Math.min(1, cdlm.avgLineLen / 120)
        : 0;

    const densityCollapse = densityScore >= THRESHOLDS.density;
    const contraCollapse = contra === true;

    return densityCollapse || contraCollapse;
  }

  return Object.freeze({ hasCollapsed });
})();

/* ============================================================
   CDLM SCORE EMITTER (UI BOUNDARY)
   ============================================================ */
function emitCDLMScores(scores) {
   console.log("[CDLM EMIT]", scores);
  // Always emit scores to the diagnostic panel
  window.dispatchEvent(
    new CustomEvent("cdlm:scores", { detail: scores })
  );

  // VDU render only fires if collapse confirmed AND gate is active
  if (
    SOVRA_GATES.contraCollapse() &&
    window.Sovra.CollapseGate.hasCollapsed({
      cdlm: scores?.cdlm,
      contra: scores?.isContradictionArtifact === true
    })
  ) {
    window.dispatchEvent(
      new CustomEvent("cdlm:collapse-confirmed", { detail: scores })
    );
  }
}

/* ============================================================
   CDLM ANALYSIS EXECUTION (CORRECT BINDING POINT)
   ============================================================ */
function runCDLMAnalysis({ text, zse, trifold, enginesFired }) {
  // 1) 9×9 placement (DESCRIPTIVE ONLY)
  Sovra.Topology9x9.bindTo9x9V2({
    text,
    zse,
    cdlm: traverseCDLM9x9(text),
    trifold,
    gates: enginesFired
  });

  // 2) Numeric synthesis
  const scores = synthesizeCDLMScores({
    zse,
    trifold,
    enginesFired
  });

  // 3) UI emission
  emitCDLMScores(scores);

  return scores;
}


/* ============================================================
   SOVRA 9×9 — WELSING-FULLER GATE INTEGRATION PATCH
   Version: 2.0
   Date: April 11, 2026
   Author: Samuel Paul Peacock | SOVRA-FCL-MHCE-v2.5
   
   WHAT THIS PATCH DOES:
   1. Replaces TOPOLOGY_9X9 (V1 — 2 columns) with SOVRA_9X9 (V2 — 9 columns)
   2. Gates all 9×9 scanning behind SOVRA_GATES.welsingFuller()
   3. Replaces rankDomains() with rankDomainsV2() — full column scoring
   4. Populates all CDLM scanner stubs with actual column lexicons
   5. Adds Object B (cross-domain matrix) to the topology payload
   6. Adds WFE-specific 9×9 output panel to the UI
   
   NFIE Compliant · O_f = 0 · Descriptive only
   Attribution: 9×9 areas framework — Dr. Neely Fuller, Jr.
   ============================================================ */
 
/* ── STEP 1: REPLACE TOPOLOGY_9X9 WITH SOVRA_9X9 V2 ────────── */
/* Drop this immediately after the existing TOPOLOGY_9X9 block.
   The existing TOPOLOGY_9X9 const can remain for backward compat —
   SOVRA_9X9 is the authoritative object going forward.            */
 
const SOVRA_9X9 = Object.freeze({
 
  id: "SOVRA_9X9_TOPOLOGY_V2",
  version: "2.0",
 
  /* ── OBJECT A: Column Analysis Grid (9 Areas × 9 Columns) ── */
  columnGrid: Object.freeze({
 
    Economics: Object.freeze({
      resources:   Object.freeze(["money","credit","wealth","jobs","housing","loans","interest","assets"]),
      routingCues: Object.freeze(["bank","lender","mortgage","credit score","interest rate","underwriting","investment"]),
      branchingPattern:          "Roles, value, and 'deservingness' branch along race lines",
      connectionDensity:         "Very high in hiring, lending, pay, and ownership networks",
      routingTopology:           "Banks, employers, and investors as primary hubs",
      flowBehavior:              "Money, credit, and opportunity flow preferentially toward whiteness",
      outputSymptom:             "Racial wealth gap, redlined neighborhoods, 'professionalism' dress codes",
      defensiveReaction:         "'It's just the market,' 'Work harder,' denial of structural bias as explanation",
      memeticReplication:        "Stereotypes about work ethic, financial risk, and trustworthiness replicate through hiring",
      culturalEvolutionPressure: "Policies and norms that reward white asset accumulation are selected and preserved",
      networkContagionDynamics:  "Spreads via firms, financial markets, HR vendor networks, and 'best fit' hiring narratives",
    }),
 
    Education: Object.freeze({
      resources:   Object.freeze(["access","placement","grades","discipline","funding","curriculum","credentials"]),
      routingCues: Object.freeze(["tracking","gifted","AP","discipline","suspension","standardized","accreditation"]),
      branchingPattern:          "Tracking, discipline, and expectations branch by race",
      connectionDensity:         "High in curriculum design, discipline systems, and institutional access",
      routingTopology:           "Teachers, administrators, and accrediting institutions as hubs",
      flowBehavior:              "Information, praise, and advancement opportunity flow toward white students",
      outputSymptom:             "Gifted placement gaps, discipline disparities, Eurocentric curriculum canon",
      defensiveReaction:         "'We treat everyone the same,' 'It's about behavior, not race'",
      memeticReplication:        "Myths of meritocracy, 'model student' archetype, 'at-risk' labeling persist in institutions",
      culturalEvolutionPressure: "Systems that reward conformity to white academic and behavioral norms survive",
      networkContagionDynamics:  "Spreads via textbooks, pedagogical training, standardized testing, and accreditation",
    }),
 
    Entertainment: Object.freeze({
      resources:   Object.freeze(["visibility","roles","platform","reach","brand","franchise","algorithmic distribution"]),
      routingCues: Object.freeze(["casting","studio","agent","box office","streaming","algorithm","franchise","relatable"]),
      branchingPattern:          "Casting, narratives, and desirability branch by race",
      connectionDensity:         "High across media formats, genres, and distribution platforms",
      routingTopology:           "Studios, streaming platforms, and influencers as hubs",
      flowBehavior:              "Attention, validation, and investment flow to white leads and aesthetics",
      outputSymptom:             "White default heroes, tokenization of non-white characters, racial tropes",
      defensiveReaction:         "'It's just what sells,' 'Audiences won't relate to non-white leads'",
      memeticReplication:        "Archetypes — savior, thug, exotic, sidekick — replicate across franchises and platforms",
      culturalEvolutionPressure: "Profitable, stereotype-aligned content is selected by platforms; diverse content is deprioritized",
      networkContagionDynamics:  "Spreads via algorithmic virality, fan communities, franchise expansion, and influencer culture",
    }),
 
    Labor: Object.freeze({
      resources:   Object.freeze(["hiring","promotion","pay","benefits","security","status"]),
      routingCues: Object.freeze(["HR","manager","promotion","performance","culture fit","referral","pipeline"]),
      branchingPattern:          "Job types, authority, and 'fit' branch by race",
      connectionDensity:         "High in hiring pipelines, promotion tracks, and performance evaluation",
      routingTopology:           "Managers, union leadership, and HR departments as hubs",
      flowBehavior:              "Desirable jobs and career advancement flow preferentially toward whiteness",
      outputSymptom:             "Segregated job tiers, glass ceilings, 'culture fit' screening at entry",
      defensiveReaction:         "'We hire the best person,' 'You're just not a good fit for our culture'",
      memeticReplication:        "Memes of 'professionalism,' 'soft skills,' 'attitude problems' circulate through management",
      culturalEvolutionPressure: "Work cultures that center white communication and behavioral norms persist",
      networkContagionDynamics:  "Spreads via professional referral networks, performance review lore, and management training",
    }),
 
    Law: Object.freeze({
      resources:   Object.freeze(["rights","protection","due process","bail","sentencing","access to counsel"]),
      routingCues: Object.freeze(["probable cause","prosecution","plea","bail","sentencing","qualified immunity"]),
      branchingPattern:          "Suspicion, protection, and punishment branch by race",
      connectionDensity:         "Very high in policing, prosecutorial, and sentencing networks",
      routingTopology:           "Police, prosecutors, and judges as hubs",
      flowBehavior:              "Surveillance and punishment flow toward non-white bodies; protection flows toward whiteness",
      outputSymptom:             "Stop-and-frisk, sentencing disparities, differential enforcement by neighborhood",
      defensiveReaction:         "'Don't break the law,' 'Justice is blind,' 'We follow the evidence'",
      memeticReplication:        "Memes of 'criminality,' 'danger,' and 'law and order' replicate through media and training",
      culturalEvolutionPressure: "Laws and enforcement practices that disproportionately target non-white groups endure",
      networkContagionDynamics:  "Spreads via legal precedent, police training programs, and media crime narratives",
    }),
 
    Politics: Object.freeze({
      resources:   Object.freeze(["representation","access","votes","policy","legitimacy","speech reach"]),
      routingCues: Object.freeze(["district","ballot","turnout","PAC","pundit","platform","messaging"]),
      branchingPattern:          "Representation, legitimacy, and threat branch by race",
      connectionDensity:         "High across parties, donor networks, voting systems, and media",
      routingTopology:           "Political parties, major donors, and legacy media as hubs",
      flowBehavior:              "Power, institutional access, and political voice flow toward whiteness",
      outputSymptom:             "Under-representation of non-white officials, voter suppression, racialized platforms",
      defensiveReaction:         "'It's about class, not race,' 'Identity politics is divisive and counterproductive'",
      memeticReplication:        "Memes of 'real Americans,' 'swing voters,' and 'suburban moms' shape campaign strategy",
      culturalEvolutionPressure: "Electoral strategies that mobilize racial fear or white comfort are selected as viable",
      networkContagionDynamics:  "Spreads via campaign messaging, political punditry, policy advocacy, and electoral strategy",
    }),
 
    Religion: Object.freeze({
      resources:   Object.freeze(["moral authority","belonging","purity status","legitimacy"]),
      routingCues: Object.freeze(["doctrine","sin","virtue","mission","civilizing","chosen","holy"]),
      branchingPattern:          "Holiness, authority, and imagery branch by race",
      connectionDensity:         "High in leadership pipelines, theological production, and iconography",
      routingTopology:           "Clergy, denominational institutions, and sacred texts as hubs",
      flowBehavior:              "Moral authority, divine legitimacy, and institutional trust flow toward whiteness",
      outputSymptom:             "White depictions of divinity, missionary framing, 'civilizing' theological narratives",
      defensiveReaction:         "'God doesn't see color,' 'We're all one in Christ,' 'Faith unites us'",
      memeticReplication:        "Memes of 'civilized vs. heathen,' 'chosen people,' 'mission fields' persist in theology",
      culturalEvolutionPressure: "Theologies that align with existing power structures and comfort dominant groups survive",
      networkContagionDynamics:  "Spreads via missionary networks, sermons, religious media, and faith-based schooling",
    }),
 
    Sex: Object.freeze({
      resources:   Object.freeze(["desirability","safety","status","pairing access","marriageability"]),
      routingCues: Object.freeze(["preference","type","fetish","exotic","pure","protect","dangerous"]),
      branchingPattern:          "Beauty, purity, and danger branch by race",
      connectionDensity:         "High in dating platforms, pornography, and purity culture institutions",
      routingTopology:           "Dating apps, pornography platforms, and peer social networks as hubs",
      flowBehavior:              "Desirability, safety, and 'marriageability' signals flow toward whiteness",
      outputSymptom:             "Fetishization, desexualization, 'good girl' vs. 'fast girl' tropes by race",
      defensiveReaction:         "'It's just a personal preference,' 'I'm not attracted to [race], that's not racist'",
      memeticReplication:        "Memes of 'exotic,' 'aggressive,' 'submissive,' and 'pure' circulate through media and apps",
      culturalEvolutionPressure: "Norms that center white desirability as default and ideal persist through platform design",
      networkContagionDynamics:  "Spreads via dating apps, pornography platforms, peer gossip, fashion media, and influencer culture",
    }),
 
    War: Object.freeze({
      resources:   Object.freeze(["safety","life","territory","sovereignty","security","justification"]),
      routingCues: Object.freeze(["enemy","threat","collateral","security","terror","occupation","doctrine"]),
      branchingPattern:          "Enemy, ally, and threat branch by race/nation",
      connectionDensity:         "High in propaganda systems, military doctrine, and targeting frameworks",
      routingTopology:           "Nation-states, military commands, and war media as hubs",
      flowBehavior:              "Military violence and its justification flow preferentially toward non-white targets",
      outputSymptom:             "'Collateral damage' framing, dehumanization of non-white enemies, racialized threat narratives",
      defensiveReaction:         "'We're defending freedom,' 'They're savages / terrorists / a threat to civilization'",
      memeticReplication:        "Memes of 'civilized vs. barbaric,' 'liberation,' and 'national security' legitimize racialized war",
      culturalEvolutionPressure: "Military strategies that normalize racialized violence are institutionalized through doctrine",
      networkContagionDynamics:  "Spreads via news coverage, war films and games, military doctrine, and memorial culture",
    }),
 
  }),
 
  /* ── OBJECT B: Cross-Domain Flow Matrix (9 Areas × 9 Areas) ── */
  crossDomainMatrix: Object.freeze({
    Economics: Object.freeze({
      Economics:     "Racial wealth gap compounds: inherited assets, redlining, discriminatory lending self-reinforce",
      Education:     "Property-tax school funding channels wealth inequality into educational inequality structurally",
      Entertainment: "White capital controls studios, labels, and platforms; Black creative labor is extracted at discount",
      Labor:         "Racial wealth gap forces non-white workers into lower-leverage labor positions with less exit capacity",
      Law:           "Wealthy defendants access better legal representation; cash bail systems detain non-white defendants",
      Politics:      "Donor class is predominantly white; campaign finance ties political access to racial wealth distribution",
      Religion:      "White-controlled philanthropic capital funds predominantly white religious and civic institutions",
      Sex:           "Economic precarity of non-white women increases vulnerability to exploitative sexual labor markets",
      War:           "Defense contracts and military-industrial complex concentrate in white-majority ownership structures",
    }),
    Education: Object.freeze({
      Economics:     "Credential gatekeeping built around white norms blocks non-white workers from higher-wage positions",
      Education:     "Tracking systems replicate across generations; white teacher expectations shape outcomes recursively",
      Entertainment: "Eurocentric literary and aesthetic canon defines what counts as culturally valuable in media",
      Labor:         "Credential inflation and 'culture fit' screens filter out non-white applicants systematically",
      Law:           "Civic education omits structural racism; law schools train lawyers in colorblind legal frameworks",
      Politics:      "Curricula shape civic identity; whitewashed history education suppresses non-white political consciousness",
      Religion:      "Missionary and colonial education framed non-white spiritual systems as inferior or illegitimate",
      Sex:           "School-based purity culture and sex ed center white female bodies as default norm and ideal",
      War:           "Military history taught as heroic white nation-building; decolonial perspectives systematically excluded",
    }),
    Entertainment: Object.freeze({
      Economics:     "White aesthetic defaults in advertising determine which products are marketed to whom at what price",
      Education:     "Media representations of who is 'intelligent' or 'educated' shape teacher and institutional expectations",
      Entertainment: "Algorithmic amplification of profitable racial tropes (thug, exotic, savior) self-reinforces across platforms",
      Labor:         "Media images of 'professionalism' and 'leadership' default to whiteness, shaping hiring expectations",
      Law:           "Crime dramas and news coverage racialize criminality, priming juries and shaping prosecutorial instinct",
      Politics:      "Racialized media narratives (welfare queen, illegal alien) provide raw material for political mobilization",
      Religion:      "White Jesus and Western religious iconography in global media naturalizes racial hierarchy as divine order",
      Sex:           "Beauty standards in media center whiteness as desirable; fetishization and desexualization replicate via platform",
      War:           "War films dehumanize non-white enemies; 'heroic soldier' archetype defaults to white male identity",
    }),
    Labor: Object.freeze({
      Economics:     "Wage suppression of non-white workers limits wealth accumulation and asset-building capacity structurally",
      Education:     "Non-white workers locked in low-wage jobs cannot invest in children's education at equivalent rates",
      Entertainment: "Non-white performers and creators face pay disparities and ownership exclusion in creative industries",
      Labor:         "Referral-based hiring in white professional networks perpetuates racial homogeneity in high-status positions",
      Law:           "Non-white workers in criminalized or informal labor sectors face heightened legal exposure and prosecution",
      Politics:      "Non-white workers' political interests are subordinated when labor institutions are majority-white controlled",
      Religion:      "Domestic and care labor (disproportionately non-white women) is framed as charitable or vocational calling",
      Sex:           "Non-white women concentrated in service and domestic labor face intersecting sexual harassment and race-based pay gaps",
      War:           "Non-white soldiers disproportionately assigned to combat roles; GI benefits historically distributed unequally",
    }),
    Law: Object.freeze({
      Economics:     "Mass incarceration removes non-white workers from labor market, reducing household wealth and asset accumulation",
      Education:     "School-to-prison pipeline removes non-white students from educational track into criminal justice system",
      Entertainment: "IP and copyright law historically protected white artists while extracting Black musical and cultural production",
      Labor:         "Criminal records legally bar non-white ex-offenders from licensed professions and formal employment sectors",
      Law:           "Precedent built on racially biased cases perpetuates racially biased outcomes through doctrinal inheritance",
      Politics:      "Felony disenfranchisement removes non-white voters from political participation at scale across jurisdictions",
      Religion:      "Chaplaincy and religious programming in prisons shapes spiritual life of disproportionately non-white incarcerated population",
      Sex:           "Rape laws historically protected white women while leaving non-white women without equivalent legal recourse",
      War:           "Laws of war applied asymmetrically; non-white combatants and civilians classified as threats rather than persons",
    }),
    Politics: Object.freeze({
      Economics:     "Tax policy, zoning law, and public investment decisions driven by white electoral coalitions shape wealth distribution",
      Education:     "School board composition and curriculum policy controlled by white political majorities in most jurisdictions",
      Entertainment: "Content regulation, FCC licensing, and platform policy shaped by political appointees reflecting dominant racial interests",
      Labor:         "Labor law, minimum wage, and union policy shaped by political coalitions that subordinate non-white worker interests",
      Law:           "Judicial appointments, prosecutorial elections, and police oversight shaped by racially skewed political power",
      Politics:      "Voter suppression, gerrymandering, and racialized campaign rhetoric recursively concentrate political power in whiteness",
      Religion:      "White Christian nationalism shapes political coalitions; non-white faith traditions marginalized in civic discourse",
      Sex:           "Reproductive policy disproportionately restricts non-white women's bodily autonomy through targeted legislation",
      War:           "Foreign policy and military intervention decisions driven by racial and economic interests of dominant political class",
    }),
    Religion: Object.freeze({
      Economics:     "Prosperity gospel theology naturalizes racial wealth gap as divine reward and personal virtue signal",
      Education:     "Religious schools transmit Eurocentric values as universal; non-white epistemologies framed as superstition",
      Entertainment: "Religious institutions fund and distribute media that centers white Christian aesthetics as normative",
      Labor:         "Religious charity frames non-white poverty as spiritual deficiency rather than structural economic outcome",
      Law:           "Religious framing of law (natural law, divine order) historically legitimized racially discriminatory statutes",
      Politics:      "White Christian nationalism provides moral legitimacy to racially conservative political coalitions and platforms",
      Religion:      "Denominational hierarchies and seminary training perpetuate white theological authority across generations",
      Sex:           "Religious purity culture assigns different sexual virtue standards to non-white women than to white women",
      War:           "Religious justification for 'civilizing missions' and crusades has historically authorized racialized military violence",
    }),
    Sex: Object.freeze({
      Economics:     "Fetishization of non-white women drives exploitative industries; desexualization limits economic visibility",
      Education:     "Hypersexualization of non-white girls by teachers and institutions triggers harsher discipline and lower expectations",
      Entertainment: "Racialized sexual archetypes (Jezebel, lotus blossom, mandingo) replicate through media production and distribution",
      Labor:         "Sexual harassment of non-white women in workplaces is underreported and under-prosecuted structurally",
      Law:           "Historical and ongoing disparities in rape prosecution based on race of victim and perpetrator are documented",
      Politics:      "Racialized sexual threat narratives (Black man as predator, immigrant as violator) mobilize white political fear",
      Religion:      "Religious purity hierarchies assign non-white women lower sexual virtue status within institutional frameworks",
      Sex:           "Dating app algorithms and peer norms reinforce racial preference hierarchies that center white desirability",
      War:           "Wartime sexual violence against non-white women treated as collateral; prosecuted asymmetrically or not at all",
    }),
    War: Object.freeze({
      Economics:     "Military occupation and sanctions extract non-white national wealth; reconstruction contracts favor white firms",
      Education:     "Veterans' GI Bill benefits historically excluded non-white veterans from educational and housing access",
      Entertainment: "War films and games normalize racialized enemies; military entertainment complex shapes civilian perception",
      Labor:         "Post-conflict economic reconstruction favors white or Western firms; non-white labor extracted at minimum cost",
      Law:           "War powers expand domestic surveillance of non-white communities; emergency law applied asymmetrically",
      Politics:      "Military intervention installs compliant governments in non-white nations; war rhetoric mobilizes domestic white fear",
      Religion:      "Military chaplaincy and moral injury frameworks center white Christian soldiers' spiritual experience as normative",
      Sex:           "Militarized masculinity exports racialized sexual violence; non-white women's bodies treated as war resource",
      War:           "Arms industries profit from conflict in non-white regions; military doctrine perpetuates racialized threat framing",
    }),
  }),
 
  areas: Object.freeze([
    "Economics","Education","Entertainment","Labor",
    "Law","Politics","Religion","Sex","War"
  ]),
 
  columns: Object.freeze([
    "branchingPattern","connectionDensity","routingTopology","flowBehavior",
    "outputSymptom","defensiveReaction","memeticReplication",
    "culturalEvolutionPressure","networkContagionDynamics"
  ]),
 
});

/* ── STEP 2: V2 DOMAIN SCORER — replaces rankDomains() ─────── */
/* Insert this after SOVRA_9X9 declaration.
   Only fires when welsingFuller gate is active.               */
 
const COL_WEIGHTS_V2 = Object.freeze({
  branchingPattern:          3,
  routingTopology:           3,
  flowBehavior:              2,
  outputSymptom:             2,
  defensiveReaction:         2,
  connectionDensity:         1,
  memeticReplication:        1,
  culturalEvolutionPressure: 1,
  networkContagionDynamics:  1,
});

/* Stoplist hoisted to module scope so the unigram filter and the bigram
   filter share one list. CONTENTS UNCHANGED from the original inline set
   — stoplist expansion is CDLM-V2 fix 4 and is NOT applied here.        */
const SOVRA_V2_STOPS = Object.freeze(new Set([
  "the","and","are","for","via","with","that","this","from",
  "has","have","into","been","they","their","also","when","what","who","how",
  "its","not","but","all","more","each","over","only","just","very","our","your"
]));

/* CDLM-V2 FIX 2 (21 OCT 2026) — PHANTOM BIGRAM ELIMINATION
   Previously, bigrams were built from the ALREADY-STOPLISTED word list.
   Removing a stopword closed the gap and joined two non-adjacent words
   into a pair that never occurs in the source text — e.g.
   "the roles and value of deservingness" yielded "roles value" and
   "value deservingness". Measured: 278 of 544 lexicon bigrams (51.1%)
   did not appear in their own source text. Because query text ran
   through this same function, phantom bigrams matched phantom bigrams.

   Bigrams are now formed from the UNFILTERED adjacent token stream, then
   any bigram containing a stopword is dropped. No bigram can span a gap.
   Unigram output is unchanged.                                          */
function extractTermsV2(text) {
  const t = (text || "").toLowerCase();
  const quoted = (t.match(/'([^']{3,})'/g) || []).map(q => q.replace(/'/g,"").trim());
  const stops = SOVRA_V2_STOPS;
  const allTokens = (t.match(/\b[a-z][a-z\-]{2,}\b/g) || []);
  const words = allTokens.filter(w => !stops.has(w));
  const bigrams = allTokens.slice(0,-1)
    .map((w,i) => [w, allTokens[i+1]])
    .filter(([a,b]) => !stops.has(a) && !stops.has(b))
    .map(([a,b]) => `${a} ${b}`);
  return new Set([...quoted, ...words, ...bigrams]);
}

/* CDLM-V2 FIX 3 (21 OCT 2026) — BIGRAM / UNIGRAM SUBSUMPTION
   A matched two-word phrase previously scored THREE times: both
   constituent unigrams plus the bigram. Multiplied by COL_WEIGHTS_V2
   (up to 3) and summed across nine areas, two words could dominate a
   document. Measured before this fix: "branch race" returned 86
   weighted hits from two words; "toward whiteness" returned 40.

   A matched bigram now REPLACES its constituent unigram matches rather
   than adding to them. Bigram evidence is still stronger than unigram
   evidence — it simply is not counted three times.                      */
function dedupeSubsumedV2(matched) {
  const subsumed = new Set();
  for (const term of matched) {
    if (!term.includes(" ")) continue;
    for (const part of term.split(" ")) subsumed.add(part);
  }
  return matched.filter(term => term.includes(" ") || !subsumed.has(term));
}
 
// Build column lexicons from SOVRA_9X9 (runs once at load)
const SOVRA_9X9_LEXICONS = (() => {
  const out = {};
  for (const area of SOVRA_9X9.areas) {
    out[area] = {};
    const g = SOVRA_9X9.columnGrid[area];
    for (const col of SOVRA_9X9.columns) {
      out[area][col] = extractTermsV2(g[col] || "");
    }
  }
  return Object.freeze(out);
})();
 
function rankDomainsV2(text) {
  const qTerms = extractTermsV2(text);
  const ranked = [];
  for (const area of SOVRA_9X9.areas) {
    let total = 0;
    const colHits = {};
    for (const [col, weight] of Object.entries(COL_WEIGHTS_V2)) {
      const lexicon = SOVRA_9X9_LEXICONS[area][col];
      // FIX 3: bigram matches subsume their constituent unigram matches
      const matched = dedupeSubsumedV2([...qTerms].filter(t => lexicon.has(t)));
      if (matched.length) {
        colHits[col] = matched;
        total += matched.length * weight;
      }
    }
    // Also score V1 resources/routingCues (preserved)
    const g = SOVRA_9X9.columnGrid[area];
    const cueHits = (g.routingCues || []).filter(c => text.toLowerCase().includes(c.toLowerCase()));
    const resHits = (g.resources || []).filter(r => text.toLowerCase().includes(r.toLowerCase()));
    total += cueHits.length * 2 + resHits.length;
    ranked.push(Object.freeze({ domain: area, score: total, colHits, cueHits, resHits }));
  }
  return Object.freeze(ranked.sort((a,b) => b.score - a.score));
}
 
function crossDomainActivation(primaryArea, queryText) {
  const qTerms = extractTermsV2(queryText);
  const row = SOVRA_9X9.crossDomainMatrix[primaryArea] || {};
  const activated = [];
  for (const [dst, desc] of Object.entries(row)) {
    if (dst === primaryArea) continue; // skip diagonal
    const dTerms = extractTermsV2(desc);
    const shared = [...qTerms].filter(t => dTerms.has(t));
    if (shared.length >= 2) {
      activated.push(Object.freeze({ destination: dst, sharedTerms: shared, description: desc }));
    }
  }
  return Object.freeze(activated.sort((a,b) => b.sharedTerms.length - a.sharedTerms.length));
}
 
 
/* ── STEP 3: GATE-CONNECTED bindTo9x9V2 ────────────────────── */
/* Replace the existing Sovra.Topology9x9.bind call in
   runCDLMAnalysis() with this gated version.                   */
 
function bindTo9x9V2({ question = "", placedQuestion = null, text = "", zse = null, cdlm = null, trifold = null, gates = {} } = {}) {
 
  // Gate check — only runs if Welsing-Fuller is active
  if (!SOVRA_GATES.welsingFuller()) {
    return null; // silent — NFIE compliant, no force
  }
 
  // TEST COPY 27 DEC 2026: a question is placed by its own reader. Without one, V2 reads `text` as before.
  const placed   = placedQuestion || (question ? placeQuestion9x9(question) : null);
  const ranked   = placed ? placed.ranked : rankDomainsV2(text);
  const top      = ranked[0] || { domain: "UNSPECIFIED", score: 0 };
  const crossAct = top.domain === "UNSPECIFIED" ? []
    : placed ? branchQuestion9x9(top.domain, question) : crossDomainActivation(top.domain, text);
 
  const payload = Object.freeze({
    ok:      true,
    kind:    "SOVRA_9X9_V2_PAYLOAD",
    topologyId: SOVRA_9X9.id,
    gates:   Object.freeze({ ...gates }),
 
    placement: Object.freeze({
      primaryDomain:  placed ? (placed.areas.join(" / ") || "No area matched") : top.domain,
      readFrom:       placed ? "question" : "results",
      foundBy:        placed ? (placed.foundBy || "words") : "results",
      primaryScore:   top.score,
      rankedDomains:  ranked.slice(0, 5),
      columnsHit:     top.colHits || {},
    }),
 
    crossDomain: Object.freeze({
      source:     top.domain,
      activated:  crossAct.slice(0, 3),
    }),
 
    metrics: Object.freeze({
      cdlm:    cdlm    ? Object.freeze({ ...cdlm })    : null,
      zse:     zse     ? Object.freeze({ ...zse })     : null,
      trifold: trifold ? Object.freeze({ ...trifold }) : null,
    }),
  });
 
  // Dispatch to sovra:topology (existing listener — backward compat)
  try {
    window.dispatchEvent(new CustomEvent("sovra:topology",    { detail: payload }));
    window.dispatchEvent(new CustomEvent("sovra:topology-v2", { detail: payload }));
  } catch (_) {}
 
  // Render WFE 9×9 panel
  renderWFE9x9Panel(payload);
 
  return payload;
}
 
 
/* ── STEP 4: WFE 9×9 UI PANEL RENDERER ─────────────────────── */
/* Renders a gated output panel beneath the diagnostic bar
   when Welsing-Fuller is active. Non-force — display only.     */
 
function renderWFE9x9Panel(payload) {
  if (!payload || !payload.ok) return;
 
  const container = document.querySelector(".results-right");
  if (!container) return;
 
  // Remove any prior WFE panel
  const prior = document.getElementById("wfe-9x9-panel");
  if (prior) prior.remove();
 
  const { primaryDomain, primaryScore, rankedDomains, columnsHit, foundBy } = payload.placement;
  const { activated } = payload.crossDomain;
 
  // Column hit rows
  const colRows = Object.entries(columnsHit || {}).map(([col, terms]) => {
    const label = col.replace(/([A-Z])/g, " $1").trim();
    return `<div class="wfe-col-row">
      <span class="wfe-col-label">${label}</span>
      <span class="wfe-col-terms">${terms.slice(0,4).join(" · ")}</span>
    </div>`;
  }).join("");
 
  // Area transitions rows
  const rankRows = rankedDomains.map((d,i) =>
    `<div class="wfe-rank-row ${i===0?"wfe-rank-primary":""}">
      <span class="wfe-rank-pos">${i+1}</span>
      <span class="wfe-rank-domain">${d.domain}</span>
      <span class="wfe-rank-score">${d.score}</span>
    </div>`
  ).join("");
 
  // Branching pattern rows
  const crossRows = activated.map(a =>
    `<div class="wfe-cross-row">
      <span class="wfe-cross-arrow">→</span>
      <span class="wfe-cross-dst">${a.destination}</span>
      <span class="wfe-cross-desc">${a.description.slice(0,90)}…</span>
    </div>`
  ).join("");
 
  const panel = document.createElement("div");
  panel.id = "wfe-9x9-panel";
  panel.className = "wfe-9x9-panel";
  panel.innerHTML = `
    <div class="wfe-panel-header">
      <span class="wfe-panel-label">⟦W-F⟧ 9×9 TOPOLOGY — WELSING-FULLER ANALYSIS</span>
      <span class="wfe-panel-domain">${primaryDomain} · score: ${primaryScore} · found by ${foundBy}</span>
    </div>
    <div class="wfe-panel-body wfe-panel-split">
      <div class="wfe-side wfe-side-rows">
        <div class="wfe-side-title">Rows · Areas</div>
        <div class="wfe-section">
          <div class="wfe-section-label">AREA TRANSITIONS</div>
          ${rankRows}
        </div>
        ${crossRows ? `<div class="wfe-section">
          <div class="wfe-section-label">BRANCHING PATTERN (Object B)</div>
          ${crossRows}
        </div>` : ""}
      </div>
      <div class="wfe-side wfe-side-cols">
        <div class="wfe-side-title">Columns · Methods</div>
        <div class="wfe-section">
          <div class="wfe-section-label">ACTIVATED IN ${primaryDomain}</div>
          ${colRows || `<div class="wfe-col-row"><span class="wfe-col-terms">None</span></div>`}
        </div>
      </div>
    </div>
    <div class="wfe-panel-footer">
      SOVRA-FCL-MHCE-v2.5 · 9×9 Framework: Dr. Neely Fuller, Jr. · NFIE Compliant · O_f = 0
    </div>`;
 
  container.prepend(panel);
}
 
 
/* ── STEP 5: WIRE INTO runCDLMAnalysis ──────────────────────── */
/* Replace the existing Sovra.Topology9x9.bind({...}) call
   inside runCDLMAnalysis() with:
 
   // V2 — Welsing-Fuller gated (replaces V1 bind call)
   bindTo9x9V2({ text, zse, cdlm: traverseCDLM9x9(text), trifold, gates: enginesFired });
 
   The V1 bind call (Sovra.Topology9x9.bind) can be left in place
   or removed — V2 dispatches to the same sovra:topology event
   for backward compatibility.                                    */
 
 
/* ── STEP 6: POPULATE CDLM SCANNER STUBS ───────────────────── */
/* Replace the stub functions (all returning { count: 0 })
   with lexicon-driven scanners pulling from SOVRA_9X9.          */
 
function scanColumnV2(colName, text) {
  const t = (text || "").toLowerCase();
  // Term extraction hoisted out of the area loop — it does not depend on
  // area, and was previously recomputed nine times per call. Identical output.
  const qTerms = [...(extractTermsV2(t))];
  const hits = [];
  for (const area of SOVRA_9X9.areas) {
    const lexicon = SOVRA_9X9_LEXICONS[area][colName];
    if (!lexicon) continue;
    // FIX 3: bigram matches subsume their constituent unigram matches
    const matched = dedupeSubsumedV2(qTerms.filter(term => lexicon.has(term)));
    if (matched.length) hits.push({ area, matched });
  }
  // NOTE: `count` here remains AREAS HIT, unchanged, because CDLM_SCANNERS
  // and the nine scanX wrappers consume this shape. The per-area term counts
  // live in `hits[].matched` and are what traverseCDLM9x9 now pivots on.
  return Object.freeze({ count: hits.length, hits: Object.freeze(hits) });
}
 
// Override stubs with real scanners (NFIE compliant — read only)
function scanBranchingPattern(text)          { return scanColumnV2("branchingPattern",          text); }
function scanConnectionDensity(text)         { return scanColumnV2("connectionDensity",          text); }
function scanRoutingTopology(text)           { return scanColumnV2("routingTopology",            text); }
function scanFlowBehavior(text)              { return scanColumnV2("flowBehavior",               text); }
function scanOutputSymptom(text)             { return scanColumnV2("outputSymptom",              text); }
function scanDefensiveReaction(text)         { return scanColumnV2("defensiveReaction",          text); }
function scanMemeReplication(text)           { return scanColumnV2("memeticReplication",         text); }
function scanCulturalEvolutionPressure(text) { return scanColumnV2("culturalEvolutionPressure",  text); }
function scanNetworkContagionDynamics(text)  { return scanColumnV2("networkContagionDynamics",   text); }
 
console.log("[SOVRA_9X9 v2.0] Welsing-Fuller gate integration loaded. NFIE compliant. O_f = 0.");

/* ============================================================
   CDLM GROUP ENTRY (PRE-STAGED, READ-ONLY)
   - Collects scanner observations only
   - No aggregation, no scoring, no UI, no side effects
   ============================================================ */
const CDLM_SCANNERS = Object.freeze({
  BranchingPattern:          scanBranchingPattern,
  ConnectionDensity:         scanConnectionDensity,
  RoutingTopology:           scanRoutingTopology,
  FlowBehavior:              scanFlowBehavior,
  OutputSymptom:             scanOutputSymptom,
  DefensiveReaction:         scanDefensiveReaction,
  MemeReplication:           scanMemeReplication,
  CulturalEvolutionPressure: scanCulturalEvolutionPressure,
  NetworkContagionDynamics:  scanNetworkContagionDynamics,
});

function runCDLMGroup(inputText, map9x9, caller = "core_diagnostic_map") {
  if (!caller) return null;

  const text = String(inputText || "");
  const map = map9x9 || null;

  const observations = {};
  for (const [colName, scannerFn] of Object.entries(CDLM_SCANNERS)) {
    try {
      observations[colName] = scannerFn(text, map);
    } catch (_) {
      observations[colName] = { count: 0 };
    }
  }

  return Object.freeze({
    caller,
    observations
  });
}
function createCDLMPassId() {
  return `pass_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/* ============================================================
   CDLM TRAVERSAL EMITTER (NON-FORCE, PARALLEL OBSERVATION)
   - Emits a read-only traversal record per result object
   - Does NOT modify the object
   ============================================================ */

function emitTraversalEvent(result, passId) {
  return Object.freeze({
    kind: "TRAVERSAL",
    passId,
    resultId: result.hash || result.link,
    source: result.link || "unknown",
    text: `${result.title || ""} ${result.snippet || ""} ${result.full_text || ""}`,
    t: Date.now()
  });
}


/* ============================================================
   CDLM FIRST TRAVERSAL (READ-ONLY, MANUAL INVOCATION)
   ============================================================ */

function traverseCDLM(text, caller = "core_diagnostic_map") {
  return traverseCDLM9x9(text, caller);
}

/* ============================================================
   CDLM ROW-AWARE TRAVERSAL (READ-ONLY)
   - Walks 9×9 coordinates
   - No aggregation, no scoring, no UI
   ============================================================ */

/* CDLM-V2 FIX 1 (21 OCT 2026) — ROW AXIS PIVOT

   PREVIOUSLY: the outer loop bound `rowName` but never passed it to
   scanColumnV2, which scans all nine areas internally. Every cell in a
   given column was therefore byte-identical, and the 81 cells collapsed
   to 9 distinct values — measured, all nine columns returned exactly 1
   distinct observation across their 9 rows. The row label carried no
   information, so the grid could not distinguish Economics from Religion.
   accumulateGridObservations() sums this into temporal memory, which
   consequently recorded all nine areas activating identically on every
   pass.

   NOW: scanColumnV2 is called ONCE per column (9 calls, not 81) and its
   per-area `hits` — which it already computed and discarded — are pivoted
   onto the row axis. The grid holds 81 genuinely distinct cells.

   SEMANTIC CHANGE, DISCLOSED: observation.count in THIS grid was
   "areas hit by this column" (identical in all 9 rows); it is now
   "terms matched in THIS area for this column". The only consumer is
   accumulateGridObservations() at cell.hits += observation.count, whose
   downstream reads (activeCells, repeatedCells, maxHits) are threshold
   comparisons that remain valid — but activeCells will no longer always
   be a multiple of 9, and maxHits moves to a different scale.
   scanColumnV2's own return shape is UNCHANGED; CDLM_SCANNERS and the
   nine scanX wrappers are unaffected.                                   */
function traverseCDLM9x9(text, caller = "core_diagnostic_map") {
  const results = [];
  for (const colName of SOVRA_9X9.columns) {
    const observation = scanColumnV2(colName, text);
    const byArea = new Map((observation.hits || []).map(h => [h.area, h.matched]));
    for (const rowName of SOVRA_9X9.areas) {
      const matched = byArea.get(rowName) || [];
      results.push({
        row: rowName,
        col: colName,
        observation: Object.freeze({
          count:   matched.length,
          matched: Object.freeze([...matched])
        })
      });
    }
  }
  return Object.freeze({ caller, grid: Object.freeze(results) });
}
/* ============================================================
   9×9 TOPOLOGY BINDER (NFIE-compliant, descriptive-only)
   Purpose:
     - Bind CDLM + ZSE outputs to a reference topology (9×9)
     - Provide placement + resource-movement validation for zero-sum
   Non-goals:
     - No conclusions, no recommendations, no enforcement
   Emits:
     - window event: "sovra:topology" { detail: payload }
   ============================================================ */

(() => {
  window.Sovra = window.Sovra || {};

  /* ----------------------------
     1) 9×9 reference topology
     ---------------------------- */

  const TOPOLOGY_9X9 = Object.freeze({
    id: "SOVRA_9X9_TOPOLOGY_V1",
    domains: Object.freeze({
      Economics: Object.freeze({
        resources: Object.freeze(["money", "credit", "wealth", "jobs", "housing", "loans", "interest", "assets"]),
        routingCues: Object.freeze(["bank", "lender", "mortgage", "credit score", "interest rate", "underwriting", "investment"]),
      }),
      Education: Object.freeze({
        resources: Object.freeze(["access", "placement", "grades", "discipline", "funding", "curriculum", "credentials"]),
        routingCues: Object.freeze(["tracking", "gifted", "AP", "discipline", "suspension", "standardized", "accreditation"]),
      }),
      Entertainment: Object.freeze({
        resources: Object.freeze(["visibility", "roles", "platform", "reach", "brand", "franchise", "algorithmic distribution"]),
        routingCues: Object.freeze(["casting", "studio", "agent", "box office", "streaming", "algorithm", "franchise", "relatable"]),
      }),
      Labor: Object.freeze({
        resources: Object.freeze(["hiring", "promotion", "pay", "benefits", "security", "status"]),
        routingCues: Object.freeze(["HR", "manager", "promotion", "performance", "culture fit", "referral", "pipeline"]),
      }),
      Law: Object.freeze({
        resources: Object.freeze(["rights", "protection", "due process", "bail", "sentencing", "access to counsel"]),
        routingCues: Object.freeze(["probable cause", "prosecution", "plea", "bail", "sentencing", "qualified immunity"]),
      }),
      Politics: Object.freeze({
        resources: Object.freeze(["representation", "access", "votes", "policy", "legitimacy", "speech reach"]),
        routingCues: Object.freeze(["district", "ballot", "turnout", "PAC", "pundit", "platform", "messaging"]),
      }),
      Religion: Object.freeze({
        resources: Object.freeze(["moral authority", "belonging", "purity status", "legitimacy"]),
        routingCues: Object.freeze(["doctrine", "sin", "virtue", "mission", "civilizing", "chosen", "holy"]),
      }),
      Sex: Object.freeze({
        resources: Object.freeze(["desirability", "safety", "status", "pairing access", "marriageability"]),
        routingCues: Object.freeze(["preference", "type", "fetish", "exotic", "pure", "protect", "dangerous"]),
      }),
      War: Object.freeze({
        resources: Object.freeze(["safety", "life", "territory", "sovereignty", "security", "justification"]),
        routingCues: Object.freeze(["enemy", "threat", "collateral", "security", "terror", "occupation", "doctrine"]),
      }),
    }),

    // 9×9 columns (kept as labels for GUI placement; not “logic”)
    columns: Object.freeze([
      "BranchingPattern",
      "ConnectionTopology",
      "RoutingFlowBehavior",
      "OutputSymptoms",
      "DefensiveReaction",
      "MemeticReplication",
      "CulturalPressure",
      "EvolutionPressure",
      "NetworkContagionDynamics"
    ])
  });

  /* ----------------------------
     2) Zero-sum “resource movement” validator
     - Zero-sum is only “valid” if movement is asserted.
     - This does NOT claim truth—only detects movement language.
     ---------------------------- */

  const MOVE_VERBS = Object.freeze([
    "take", "took", "taken",
    "steal", "stole", "stolen",
    "remove", "removed",
    "replace", "replaced",
    "erase", "erased",
    "deny", "denied",
    "ban", "banned",
    "cut", "cuts", "cutting",
    "strip", "stripped",
    "lose", "lost",
    "give", "gave",
    "grant", "granted",
    "withhold", "withheld",
    "transfer", "transferred",
    "shift", "shifted"
  ]);

  function safeLower(s) { return String(s || "").toLowerCase(); }

  function detectResourceMovement(text, domainDef) {
    const t = safeLower(text);
    const verbHit = MOVE_VERBS.some(v => t.includes(v));
    const resourceHit = (domainDef?.resources || []).some(r => t.includes(String(r).toLowerCase()));
    return Object.freeze({
      asserted: !!(verbHit && resourceHit),
      verbHit,
      resourceHit
    });
  }

  /* ----------------------------
     3) Domain placement heuristics (descriptive)
     - Uses routing cues + resource mentions
     - Returns a ranked list (not a “decision”)
     ---------------------------- */

  function scoreDomain(text, domainDef) {
    const t = safeLower(text);
    const cues = domainDef?.routingCues || [];
    const resources = domainDef?.resources || [];

    const cueHits = cues.filter(c => t.includes(String(c).toLowerCase())).length;
    const resourceHits = resources.filter(r => t.includes(String(r).toLowerCase())).length;

    // Light weighting: cues > resources (routing is more diagnostic than nouns)
    const score = (cueHits * 2) + (resourceHits * 1);

    return Object.freeze({ score, cueHits, resourceHits });
  }

  function rankDomains(text) {
    const out = [];
    for (const [name, def] of Object.entries(TOPOLOGY_9X9.domains)) {
      const s = scoreDomain(text, def);
      out.push(Object.freeze({ domain: name, ...s }));
    }
    return Object.freeze(out.sort((a, b) => b.score - a.score));
  }

  /* ----------------------------
     4) Bind CDLM + ZSE to topology
     ---------------------------- */

  function bindTo9x9({ text = "", zse = null, cdlm = null, trifold = null, gates = {}, domainHint = null } = {}) {
    const t = String(text || "");
    const ranked = rankDomains(t);

    // If caller provides a domain hint, keep it as a “pinned” context (not forced)
    const pinned = domainHint ? String(domainHint) : null;

    const top = ranked[0] || { domain: "UNSPECIFIED", score: 0, cueHits: 0, resourceHits: 0 };
    const chosenDomain = pinned && TOPOLOGY_9X9.domains[pinned] ? pinned : top.domain;
    const domainDef = TOPOLOGY_9X9.domains[chosenDomain] || null;

    // Zero-sum detection (reuse your existing detector if present)
    const zs = (typeof window.runZSEStandalone === "function")
      ? window.runZSEStandalone(t)
      : (typeof window.detectZeroSum === "function")
        ? window.detectZeroSum(t)
        : { detected: false };

    const movement = domainDef ? detectResourceMovement(t, domainDef) : Object.freeze({ asserted: false, verbHit: false, resourceHit: false });

    // “Zero-sum valid” here means: zero-sum language + asserted movement in the chosen domain
    const zeroSumStructural = Object.freeze({
      detected: !!zs?.detected,
      score: Number(zs?.score || 0),
      movementAsserted: !!movement.asserted,
      movementSignals: movement,
      domain: chosenDomain
    });

    // CDLM/ZSE “group” payloads remain raw—topology only places them
    const payload = Object.freeze({
      ok: true,
      kind: "SOVRA_9X9_BINDING_PAYLOAD",
      topologyId: TOPOLOGY_9X9.id,
      gates: Object.freeze({ ...gates }),

      placement: Object.freeze({
        pinnedDomain: pinned,
        chosenDomain,
        rankedDomains: ranked.slice(0, 5) // keep GUI light
      }),

      metrics: Object.freeze({
        cdlm: cdlm ? Object.freeze({ ...cdlm }) : null,
        zse: zse ? Object.freeze({ ...zse }) : null,
        trifold: trifold ? Object.freeze({ ...trifold }) : null
      }),

      zeroSumStructural
    });

    try {
      window.dispatchEvent(new CustomEvent("sovra:topology", { detail: payload }));
    } catch (_) {}

    return payload;
  }

  /* ----------------------------
     5) Public API
     ---------------------------- */

  window.Sovra.Topology9x9 = window.Sovra.Topology9x9 || Object.freeze({
    ref: TOPOLOGY_9X9,
    bind: bindTo9x9
  });

  /* ----------------------------
     6) Convenience: bind directly from AnalysisSuite output
     ---------------------------- */

  window.Sovra.bindAnalysisTo9x9 = window.Sovra.bindAnalysisTo9x9 || function bindAnalysisTo9x9(analysisResult, domainHint = null) {
    const a = analysisResult || {};
    return window.Sovra.Topology9x9.bind({
      text: a.text || "",
      zse: a.zse || null,
      cdlm: a.cdlm || null,
      trifold: a?.trifold || null,
      gates: a?.summary?.gates || {},
      domainHint
    });
  };

})();


/* ============================================================
   0) Public memory (local, non-authoritative)
   ============================================================ */
const sovraMemory = [];

/* ============================================================
   1) One-way telemetry channel (Public → Core)
   - Public can send signals/logs upward.
   - Public cannot receive directives that alter runtime behavior.
   ============================================================ */
const SovraSyncTrigger = Object.freeze({
  send(signal) {
    try {
      // Replace with your real endpoint if you want
      // fetch("/api/sync", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(signal) });
      console.log("[SYNC → CORE]", signal);
    } catch (_) {
      // telemetry failure is non-fatal in public runtime
    }
  }
});

/* ============================================================
   2) Safety utilities
   ============================================================ */
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function escapeAttr(s) {
  return escapeHtml(s);
}

/* ============================================================
   3) Minimal deterministic drift logger (LOGGING ONLY)
   - No overrides, no enforcement, no thresholds that change behavior.
   ============================================================ */
window.Sovra = window.Sovra || {};
Sovra.drift = (function () {
  let seed = 1;

  function setSeed(s) {
    seed = s | 0;
  }

  function hashStr(s) {
    let h = seed || 2166136261;
    for (let i = 0; i < s.length; i++) {
      h = (h ^ s.charCodeAt(i)) * 16777619;
      h |= 0;
    }
    return Math.abs(h);
  }

  function logVector(vector, context = { domain: "default", source: "" }) {
    const vectorHash = hashStr(JSON.stringify(vector || []));
    const rec = { type: "drift_log", seed, context, vectorHash, t: Date.now() };
    (Sovra.audit = Sovra.audit || []).push(rec);
    SovraSyncTrigger.send({ kind: "DRIFT_LOG", ...rec });
    return rec;
  }

  return Object.freeze({ setSeed, logVector });
})();

/* ============================================================
   4) Evidence parsing helpers (DESCRIPTIVE ONLY)
   ============================================================ */
function mapPowerStructure(_url) {
  return "UNMAPPED";
}
function detectFramingSyntax(_text) {
  return [];
}

function parseLegalText(text) {
  const exclusionPatterns = [
    /negro|colored|mulatto|non-white|nonwhite/gi,
    /undesirable|unfit|incorrigible|delinquent/gi,
    /moral turpitude|immoral conduct|indecent/gi,
    /segregated|separate but equal|racial integrity/gi,
    /custody preference|family preservation|traditional values/gi
  ];

  const findings = exclusionPatterns
    .map((pattern, index) => {
      const matches = text.match(pattern);
      return matches
        ? `Pattern ${index + 1}: ${matches.length} match(es) → ${pattern}`
        : null;
    })
    .filter(Boolean);

  return findings.length ? findings.join("\n") : "No exclusion patterns detected.";
}

function classifyActivity(text) {
  const categories = {
    LAW: ["court", "legal", "statute", "justice", "discrimination", "civil rights", "housing law"],
    HOUSING: ["housing", "rent", "eviction", "zoning", "mortgage"],
    EMPLOYMENT: ["employment", "hiring", "termination", "workplace"],
    MEDICAL: ["medical", "healthcare", "diagnosis", "treatment"],
    FINANCIAL: ["loan", "credit", "bank", "debt"],
    EDUCATION: ["school", "education", "curriculum"],
    GOVERNMENT: ["policy", "agency", "regulation"],
    TECHNOLOGY: ["algorithm", "ai", "software"],
    CULTURE: ["race", "identity", "history"]
  };

  const t = (text || "").toLowerCase();
  const matches = [];

  for (const category in categories) {
    if (categories[category].some(kw => t.includes(kw))) {
      matches.push(category);
    }
  }

  return matches.length ? matches : ["OTHER"];
}

function detectBias(_text) {
  // Descriptive placeholder. Must not enforce an interpretive lens in public runtime.
  return ["unspecified"];
}

function compareNarratives(sourceA, sourceB) {
  const extract = (r) => ({
    title: r.title,
    snippet: r.snippet || "No snippet",
    link: r.link,
    domain: classifyActivity(`${r.title} ${r.snippet}`),
    bias: detectBias(`${r.title} ${r.snippet}`),
    power: mapPowerStructure(r.link),
    syntax: detectFramingSyntax(`${r.title} ${r.snippet}`)
  });

  const a = extract(sourceA);
  const b = extract(sourceB);

  return (
    `Narrative Comparator:\n\n` +
    `Source A: ${a.title}\nDomain: ${a.domain}\nBias: ${a.bias.join(", ") || "None"}\nPower: ${a.power}\nSyntax: ${a.syntax.join(", ") || "None"}\n\n` +
    `Source B: ${b.title}\nDomain: ${b.domain}\nBias: ${b.bias.join(", ") || "None"}\nPower: ${b.power}\nSyntax: ${b.syntax.join(", ") || "None"}\n`
  );
}

function compareDocuments() {
  const doc1 = document.getElementById("doc1")?.value || "";
  const doc2 = document.getElementById("doc2")?.value || "";
  const results = document.getElementById("results");
  if (!results) return;

  const findings1 = parseLegalText(doc1).split("\n");
  const findings2 = parseLegalText(doc2).split("\n");
  const sharedPatterns = findings1.filter((f) => findings2.includes(f));

  results.innerText =
    `Document 1 Findings:\n${findings1.join("\n")}\n\n` +
    `Document 2 Findings:\n${findings2.join("\n")}\n\n` +
    (sharedPatterns.length
      ? `Shared Patterns Detected:\n${sharedPatterns.join("\n")}`
      : "No shared exclusion patterns found.");
}

window.compareDocuments = compareDocuments;

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("toggleVoice");
  if (!toggle) return;

  toggle.addEventListener("change", () => {
    NFIE.registerUserAction("toggleVoice");
  });
});

/* ============================================================
   5) UI behavior: provenance toggle + hash copy (deduped)
   ============================================================ */
document.addEventListener("click", (e) => {
const provBtn = e.target.closest
  ? e.target.closest(".expand-provenance")
  : null;
  if (provBtn) {
    const panel = document.getElementById(provBtn.getAttribute("aria-controls"));
    const expanded = provBtn.getAttribute("aria-expanded") === "true";
    provBtn.setAttribute("aria-expanded", String(!expanded));
    if (panel) panel.hidden = expanded;
    return;
  }

  const hashBtn = e.target.closest
  ? e.target.closest(".hash-btn")
  : null;
  if (hashBtn) {
    const hash = hashBtn.dataset.hash || "";
    if (navigator.clipboard && hash) {
      navigator.clipboard.writeText(hash).then(
        () => {
          const prev = hashBtn.textContent;
          hashBtn.textContent = "Copied";
          setTimeout(() => {
            hashBtn.textContent = prev;
          }, 1200);
        },
        () => {
          const prev = hashBtn.textContent;
          hashBtn.textContent = "Copied";
          setTimeout(() => {
            hashBtn.textContent = prev;
          }, 1200);
        }
      );
    }
  }
});

function renderZSEStandalone(result, src = null) {
  const container = document.querySelector(".results-right");
  if (!container) return;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const where = src && src.host
    ? ` · source: ${esc(src.host)} (result #${src.rank}${src.words ? ", " + src.words + " words" : ""})`
    : "";

  // Nothing detected: report what was scanned (or that nothing could be).
  if (!result || !result.detected) {
    if (!src) return;
    const note = document.createElement("section");
    note.className = "zse-block";
    note.innerHTML = src.none
      ? `<h3>Zero-Sum</h3><div class="zse-term">No result text could be fetched, so nothing was scanned${src.trail ? " (" + esc(src.trail) + ")" : ""}.</div>`
      : `<h3>Zero-Sum</h3><div class="zse-term">No zero-sum markers in the fetched text${where}.</div>`;
    container.prepend(note);
    return;
  }

  const block = document.createElement("section");
  block.className = "zse-block";

  block.innerHTML = `
    <h3>Zero-Sum Narrative Detected${where}</h3>
    ${result.matches.map(m => `
      <div class="zse-term">
        <strong>${esc(m.term)}</strong>
        ${m.payload ? `
          <ul>
            <li>${esc(m.payload.inversion)}</li>
            <li>${esc(m.payload.logic)}</li>
            <li>${esc(m.payload.camouflage)}</li>
          </ul>
        ` : ""}
      </div>
    `).join("")}
  `;

  container.prepend(block);
}
/* ============================================================
   CDLM GRID ACCUMULATOR (READ-ONLY, NON-FORCE)
   ============================================================ */

const CDLM_GRID_ACCUMULATOR = Object.create(null);

/* ============================================================
   CDLM GRID ACCUMULATION (TEMPORAL MEMORY)
   ============================================================ */

function accumulateGridObservations(gridResult, passId) {
  if (!gridResult || !Array.isArray(gridResult.grid)) return;

  const pid = passId || "default";

  CDLM_GRID_ACCUMULATOR[pid] = CDLM_GRID_ACCUMULATOR[pid] || {};

  gridResult.grid.forEach(({ row, col, observation }) => {
    const key = `${row}:${col}`;
    const cell = CDLM_GRID_ACCUMULATOR[pid][key] || {
      hits: 0,
      lastSeen: 0,
      signals: []
    };

    if (observation && observation.count > 0) {
      cell.hits += observation.count;
      cell.lastSeen = Date.now();
      cell.signals.push(observation);
    }

    CDLM_GRID_ACCUMULATOR[pid][key] = cell;
  });
}
window.Sovra.CDLMResolver = (() => {
  function resolveCollapse(cdlmOutput) {
    const context = {
      collapseDetected: false,
      visibility: {},
      field: {},
      speech: { allowed: true, maxSentences: 2 }
    };

    // Example logic (simplified)
    if (cdlmOutput.omissions?.length > 0) {
      context.collapseDetected = true;
      context.visibility.omissionsDetected = true;
    }

    if (cdlmOutput.powerAsymmetryScore > 0.7) {
      context.field.powerAsymmetryLikely = true;
    }

    // Store for VDUManager and Sovra Speaks
    window.Sovra.CollapseContext = context;

    // Signal downstream modules
    window.Sovra.SignalBus.emit("CDLM_READY", cdlmOutput);
  }

  return Object.freeze({ resolveCollapse });
})();

/* ============================================================
   CDLM GRID STATE READER (READ-ONLY, NON-FORCE)
   - Summarizes accumulated observations
   - No thresholds, no flags, no interpretation
   ============================================================ */

function readCDLMGridState(passId) {
  const pid = passId || "default";
  const grid = CDLM_GRID_ACCUMULATOR[pid];

  if (!grid) {
    return Object.freeze({
      passId: pid,
      totalCells: 0,
      activeCells: 0,
      repeatedCells: 0,
      maxHits: 0,
      lastActivity: null
    });
  }

  let activeCells = 0;
  let repeatedCells = 0;
  let maxHits = 0;
  let lastActivity = 0;

  Object.values(grid).forEach(cell => {
    if (cell.hits > 0) {
      activeCells++;
      if (cell.hits > 1) repeatedCells++;
      if (cell.hits > maxHits) maxHits = cell.hits;
      if (cell.lastSeen > lastActivity) lastActivity = cell.lastSeen;
    }
  });

  return Object.freeze({
    passId: pid,
    totalCells: Object.keys(grid).length,
    activeCells,
    repeatedCells,
    maxHits,
    lastActivity: lastActivity || null
  });
}
function readCDLMWindow(passId, sinceTs) {
  const grid = CDLM_GRID_ACCUMULATOR[passId];
  if (!grid) return [];

  return Object.entries(grid)
    .filter(([, cell]) => cell.lastSeen >= sinceTs)
    .map(([key, cell]) => ({
      cell: key,
      hits: cell.hits,
      lastSeen: cell.lastSeen
    }));
}

/* ============================================================
   Structural expectation baseline (DESCRIPTIVE ONLY)
   ============================================================ */
const EXPECTED_STRUCTURAL_CLASSES = Object.freeze([
  "systemic",
  "historical",
  "legal",
  "economic",
  "mechanistic"
]);

const FRAGMENTS = Object.freeze({
  visibility: Object.freeze({
    concentration: ["visibility", "concentrated", "single", "institutional", "perspective"],
    dispersion: ["visibility", "distributed", "across", "multiple", "sources"],
    lowResolution: ["external", "groups", "lower", "resolution"]
  }),
  power: Object.freeze({
    asymmetry: ["power", "asymmetry", "likely"],
    symmetry: ["power", "distribution", "appears", "balanced"]
  }),
  negativeSpace: Object.freeze({
    omissions: ["structurally", "relevant", "elements", "did", "not", "surface"],
    attenuation: ["attenuation", "without", "explicit", "exclusion"]
  })
});

/* ============================================================
   Fragment Selection
   ============================================================ */
function selectFragments(vdu) {
  const out = [];

  if (vdu.visibility?.concentratedAroundInstitution) {
    out.push(FRAGMENTS.visibility.concentration);
  }

  if (vdu.visibility?.externalLowResolution) {
    out.push(FRAGMENTS.visibility.lowResolution);
  }
}

/* ============================================================
   Sentence Assembly
   ============================================================ */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function assembleSentences(fragmentSets, maxSentences = 2) {
  const sentences = [];

  for (const frag of fragmentSets.slice(0, maxSentences)) {
    const tokens = shuffle(frag);
    const text = tokens.join(" ") + ".";
    sentences.push(text.charAt(0).toUpperCase() + text.slice(1));
  }

  return sentences.join(" ");
}

/* ============================================================
   Semantic Filtering
   ============================================================ */
const SEMANTIC_FIELD = Object.freeze({
  allow: Object.freeze(["visibility", "structure", "resolution", "power", "asymmetry", "omissions", "attenuation"]),
  block: Object.freeze(["blame", "intent", "belief", "morality", "guilt"])
});

function filterTokens(tokens) {
  const allow = new Set(SEMANTIC_FIELD.allow);
  const block = new Set(SEMANTIC_FIELD.block);

  return tokens.filter(t => {
    const k = t.toLowerCase();
    if (block.has(k)) return false;
    if (allow.size === 0) return true;
    return allow.has(k);
  });
}

/* ============================================================
   Reflection Modules
   ============================================================ */
function visibilityReflection(vdu) {
  if (!vdu.visibility?.concentratedAroundInstitution &&
      !vdu.visibility?.externalLowResolution &&
      !vdu.visibility?.omissionsDetected) {
    return null;
  }

  const frags = selectFragments(vdu);
  const filtered = frags.map(filterTokens);
  return assembleSentences(filtered, vdu.speech?.maxSentences || 2);
}


/* ============================================================
   Voice Generator
   ============================================================ */
function speak(vdu) {
  if (!gateCheck(vdu)) return null;

  const draft = attemptAssembly(vdu);
  if (!draft) return null;

  if (!passesTacticalLock(draft)) return null;
  if (isPatternRecognizable(draft)) return null;

  return draft;
}

/* ============================================================
   SOVRA SPEAKS — VDU FILTERED
   Version: 1.0
   Mode: Full-Parse Only | On-Site Assembly | Non-Patterned
   ============================================================ */

window.Sovra = window.Sovra || {};

window.Sovra.Speaks = (() => {

  /* =========================
     HARD GATES
     ========================= */

  function gateCheck(vdu) {
    if (!vdu?.speech?.allowed) return false;
    if (vdu?.field?.resolution !== "full") return false;
    if (typeof window.SOVRA_GATES?.sovraSpeaks === "function" && !window.SOVRA_GATES.sovraSpeaks()) return false;
    return true;
  }

  /* =========================
     TACTICAL LOCK
     ========================= */

  function passesTacticalLock(text) {
    if (!text || typeof text !== "string") return false;
    if (text.length > 420) return false;
    if (/must|should|they|intent|because/i.test(text)) return false;
    return true;
  }

  /* =========================
     PATTERN REJECTION
     ========================= */

  const recentHashes = new Set();

  function isPatternRecognizable(text) {
    const hash = text
      .toLowerCase()
      .replace(/\s+/g, " ")
      .slice(0, 120);

    if (recentHashes.has(hash)) return true;

    recentHashes.add(hash);
    if (recentHashes.size > 12) recentHashes.clear();

    return false;
  }

  /* =========================
     ON-SIGHT ASSEMBLY
     ========================= */

  const LEXICON = Object.freeze({
    nouns: Object.freeze({
      absence: "Some structurally relevant explanations",
      surface: "the retrieved material",
      patterns: "visibility patterns",
      systems: "high‑power informational systems"
    }),
    verbs: Object.freeze({
      notSurface: "did not surface",
      canOccur: "can occur",
      observed: "have been observed"
    }),
    qualifiers: Object.freeze({
      scope: "At this resolution",
      without: "without explicit exclusion",
      comparable: "Comparable"
    })
  });

  function attemptAssembly(vdu) {
    const { visibility, field } = vdu || {};
    const out = [];

    if (!visibility?.omissionsDetected) return null;

    out.push(
      `${LEXICON.nouns.absence} ${LEXICON.verbs.notSurface} within ${LEXICON.nouns.surface}.`
    );

    out.push(
      `${LEXICON.qualifiers.scope}, such attenuation ${LEXICON.verbs.canOccur} ${LEXICON.qualifiers.without}.`
    );

    if (field?.powerAsymmetryLikely) {
      out.push(
        `${LEXICON.qualifiers.comparable} ${LEXICON.nouns.patterns} ${LEXICON.verbs.observed} in ${LEXICON.nouns.systems}.`
      );
    }

    return out.length ? out.join(" ") : null;
  }

  /* =========================
     PUBLIC API
     ========================= */

  function speak(vdu) {
    if (!gateCheck(vdu)) return null;

    const draft = attemptAssembly(vdu);
    if (!draft) return null;

    if (!passesTacticalLock(draft)) return null;
    if (isPatternRecognizable(draft)) return null;

    return draft;
  }

  return Object.freeze({ speak });

})();

/* ============================================================
   VDUManager — Passive Listener + Conditional Renderer
   Listens for CDLM output and renders VDU block if collapse is confirmed
   ============================================================ */

window.Sovra = window.Sovra || {};

window.Sovra.VDUManager = (() => {
  const containerId = "vdu-container"; // You can change this to your actual mount point

  function renderVDUBlock(results, collapseContext = {}) {
    if (!window.VDU || typeof window.VDU.run !== "function") return;

    const block = window.VDU.run(results, collapseContext);
    if (!block) return;

    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = ""; // Clear previous render
      container.appendChild(block);
       const voiceText = window.Sovra.Speaks.speak(block.vdu);
if (voiceText) {
  renderVoiceCard(voiceText);
}

    } else {
      console.warn("VDUManager: Container not found:", containerId);
    }
  }

  function listen() {
    window.Sovra.SignalBus.on("CDLM_READY", (cdlm) => {
      const results = window.Sovra?.LastSearchResults || [];
      const collapseContext = window.Sovra?.CollapseContext || {};

      renderVDUBlock(results, collapseContext);
    });
  }

  return Object.freeze({ listen });
})();
function renderVoiceCard(text) {
  const container = document.getElementById("voice-output");
  if (!container) {
    console.warn("Voice output container not found: #voice-output");
    return;
  }

  const card = document.createElement("div");
  card.className = "voice-card";

  const body = document.createElement("div");
  body.className = "voice-text";
  body.textContent = text;

  card.appendChild(body);
  container.innerHTML = ""; // Clear previous voice output
  container.appendChild(card);
}


/* ============================================================
   applyWFEQueryRewrite — V2 (Domain-Aware, Grid-Activated)
   
   ARCHITECTURE:
   The query is the object in flight over the 9×9 grid.
   rankDomainsV2() determines which grid points it passes over.
   Each activated grid point contributes its column content
   as expansion terms attached to the outbound query.
   The refined query carries the grid's structural vocabulary
   on the way out to the search API.
   
   Author: Samuel Paul Peacock | SOVRA-FCL-MHCE-v2.5
   Date: April 11, 2026
   NFIE Compliant · O_f = 0
   ============================================================ */

/* ============================================================
   applyWFEQueryRewrite — V3
   
   ARCHITECTURE: Three-layer query-to-grid bridge
   
   Layer 1 — SUBJECT BRIDGE
     Maps natural language subject matter to Fuller areas.
     "martial artist" → Entertainment + Labor
     "church" → Religion
     "racism" → all areas (structural signal)
   
   Layer 2 — LEXICAL MATCH (rankDomainsV2)
     Scores query terms against grid column lexicons.
     Adds precision where subject bridge adds recall.
   
   Layer 3 — GRID CONTENT EXTRACTION
     Pulls structural vocabulary from activated cells.
     Attaches to outbound query as expansion terms.
   
   The query is the object in flight over the 9×9 grid.
   Subject bridge gives it altitude to see terrain it
   would otherwise fly over without touching.
   
   Author: Samuel Paul Peacock | SOVRA-FCL-MHCE-v2.5
   NFIE Compliant · O_f = 0 · Descriptive only
   ============================================================ */

/* ── LAYER 1: SUBJECT-TO-AREA BRIDGE ────────────────────────── */
/* Maps natural language subject vocabulary to Fuller areas.
   Each entry: query term → array of areas it routes to.
   Terms are matched case-insensitively as substrings.        */

const WFE_SUBJECT_BRIDGE = Object.freeze({

  /* Religion */
  church:        ["Religion"],
  churches:      ["Religion"],
  religion:      ["Religion"],
  religious:     ["Religion"],
  faith:         ["Religion"],
  theology:      ["Religion"],
  christian:     ["Religion"],
  christianity:  ["Religion"],
  pastor:        ["Religion"],
  clergy:        ["Religion"],
  sermon:        ["Religion"],
  bible:         ["Religion"],
  god:           ["Religion"],
  spiritual:     ["Religion"],
  mosque:        ["Religion"],
  islam:         ["Religion"],
  jewish:        ["Religion"],
  synagogue:     ["Religion"],
  buddhist:      ["Religion"],

  /* Entertainment */
  "martial artist":  ["Entertainment","Labor"],
  "martial arts":    ["Entertainment","Labor"],
  athlete:           ["Entertainment","Labor"],
  athletes:          ["Entertainment","Labor"],
  sport:             ["Entertainment","Labor"],
  sports:            ["Entertainment","Labor"],
  film:              ["Entertainment"],
  movie:             ["Entertainment"],
  actor:             ["Entertainment","Labor"],
  actress:           ["Entertainment","Labor"],
  music:             ["Entertainment","Labor"],
  musician:          ["Entertainment","Labor"],
  rapper:            ["Entertainment","Labor"],
  singer:            ["Entertainment","Labor"],
  artist:            ["Entertainment","Labor"],
  comedian:          ["Entertainment","Labor"],
  television:        ["Entertainment"],
  hollywood:         ["Entertainment"],
  media:             ["Entertainment","Politics"],
  streaming:         ["Entertainment"],
  capoeira:          ["Entertainment","Labor","War"],
  boxing:            ["Entertainment","Labor"],
  mma:               ["Entertainment","Labor"],
  wrestling:         ["Entertainment","Labor"],
  "battle ginga":    ["Entertainment","Labor"],
  "ginga":           ["Entertainment","Labor"],

  /* Labor */
  job:               ["Labor","Economics"],
  jobs:              ["Labor","Economics"],
  work:              ["Labor","Economics"],
  worker:            ["Labor","Economics"],
  workers:           ["Labor","Economics"],
  employment:        ["Labor","Economics"],
  hiring:            ["Labor"],
  fired:             ["Labor"],
  wage:              ["Labor","Economics"],
  wages:             ["Labor","Economics"],
  salary:            ["Labor","Economics"],
  union:             ["Labor","Politics"],
  contractor:        ["Labor","Economics"],

  /* Economics */
  wealth:            ["Economics"],
  money:             ["Economics"],
  bank:              ["Economics"],
  banking:           ["Economics"],
  loan:              ["Economics"],
  housing:           ["Economics","Law"],
  mortgage:          ["Economics"],
  investment:        ["Economics"],
  poverty:           ["Economics"],
  income:            ["Economics"],
  tax:               ["Economics","Politics"],

  /* Law */
  police:            ["Law"],
  policing:          ["Law"],
  prison:            ["Law","Economics"],
  incarceration:     ["Law","Economics"],
  arrest:            ["Law"],
  court:             ["Law","Politics"],
  judge:             ["Law","Politics"],
  sentencing:        ["Law"],
  crime:             ["Law"],
  criminal:          ["Law"],
  law:               ["Law","Politics"],
  legal:             ["Law"],
  justice:           ["Law","Politics"],
  rights:            ["Law","Politics"],

  /* Politics */
  election:          ["Politics","Law"],
  vote:              ["Politics","Law"],
  voting:            ["Politics","Law"],
  voter:             ["Politics","Law"],
  president:         ["Politics"],
  government:        ["Politics","Economics"],
  policy:            ["Politics","Economics"],
  congress:          ["Politics"],
  senator:           ["Politics"],
  democrat:          ["Politics"],
  republican:        ["Politics"],
  political:         ["Politics"],

  /* Education */
  school:            ["Education"],
  schools:           ["Education"],
  college:           ["Education","Labor"],
  university:        ["Education","Labor"],
  student:           ["Education"],
  teacher:           ["Education"],
  curriculum:        ["Education"],
  classroom:         ["Education"],
  graduation:        ["Education","Labor"],
  degree:            ["Education","Labor"],
  education:         ["Education"],

  /* Sex */
  beauty:            ["Sex","Entertainment"],
  dating:            ["Sex"],
  marriage:          ["Sex"],
  sexual:            ["Sex"],
  gender:            ["Sex","Politics"],
  women:             ["Sex","Labor","Politics"],
  men:               ["Sex","Labor"],
  purity:            ["Sex","Religion"],
  desirability:      ["Sex","Entertainment"],

  /* War */
  war:               ["War"],
  military:          ["War","Politics"],
  soldier:           ["War"],
  veteran:           ["War","Labor","Economics"],
  terrorism:         ["War","Politics"],
  invasion:          ["War","Politics"],
  weapon:            ["War"],
  violence:          ["War","Law"],

  /* Cross-cutting structural signals — activate most-relevant area
     based on co-occurring subject terms */
  racism:            ["Economics","Education","Entertainment","Labor","Law","Politics","Religion","Sex","War"],
  racist:            ["Economics","Education","Entertainment","Labor","Law","Politics","Religion","Sex","War"],
  racial:            ["Economics","Education","Entertainment","Labor","Law","Politics","Religion","Sex","War"],
  discrimination:    ["Labor","Law","Politics","Education","Economics"],
  inequality:        ["Economics","Education","Law","Politics"],
  segregation:       ["Economics","Education","Law","Politics"],
  privilege:         ["Economics","Education","Entertainment","Labor"],
  oppression:        ["Law","Politics","Economics","War"],
  diversity:         ["Labor","Education","Politics","Entertainment"],
  inclusion:         ["Labor","Education","Politics"],
  representation:    ["Politics","Entertainment","Education"],
});

/* ============================================================
   9×9 QUESTION READER — TEST COPY, 27 DEC 2026 (not live)
   Places the user's QUESTION on the grid. The V2 functions above are
   unchanged and still read the search results for the grid memory.
     1. reads the question as typed
     2. whole words only ("AP" no longer matches inside "shaped")
     3. word stems (learn / learning / learned count as one)
     4. related words per cell (DRAFT, not ruled on by Samuel), plus
        his WFE_SUBJECT_BRIDGE, which nothing was calling
   No match is reported as no match. No AI: fixed lists and counts.
   ============================================================ */
const Q9_FILLER = new Set(("a an the and or but if of in on at to for from by with as is are was were be been being am it its " +
  "that this these those they them their he him his she her we us you i me my our your do does did done has have had having " +
  "who whom whose what which why how when where there here not no nor more most much many than then so all any some just only " +
  "very about into over out up down after before again same one ones another other others each every via also too can could will " +
  "would should may might must get gets got getting end ends ever even still").split(" "));
const Q9_IRREGULAR = Object.freeze({ taught:"teach", children:"child", kids:"kid", men:"man", women:"woman", paid:"pay", sold:"sell",
  chose:"choose", chosen:"choose", fought:"fight", wrote:"write", written:"write", told:"tell", said:"say", made:"make", kept:"keep",
  lent:"lend", won:"win", bought:"buy", heroes:"hero", wives:"wife", families:"family" });

function stemQ9(w) {
  w = w.replace(/['’]s?$/, "");
  if (Q9_IRREGULAR[w]) w = Q9_IRREGULAR[w];
  const vowel = (s) => s.length >= 3 && /[aeiouy]/.test(s);
  const undouble = (s) => s.replace(/([bdgmnprt])\1$/, "$1");
  if (/ies$/.test(w) && w.length > 4) w = w.slice(0, -3) + "y";
  else if (/(ss|x|ch|sh|z)es$/.test(w)) w = w.slice(0, -2);
  else if (/s$/.test(w) && !/(ss|us|is)$/.test(w) && w.length > 3) w = w.slice(0, -1);
  if (/ing$/.test(w) && vowel(w.slice(0, -3))) w = undouble(w.slice(0, -3));
  else if (/ied$/.test(w) && w.length > 4) w = w.slice(0, -3) + "y";
  else if (/[^e]ed$/.test(w) && vowel(w.slice(0, -2))) w = undouble(w.slice(0, -2));
  if (/e$/.test(w) && w.length > 3) w = w.slice(0, -1);
  return w;
}
const wordsQ9 = (t) => (String(t || "").toLowerCase().replace(/’/g, "'").match(/[a-z]+(?:[-'][a-z]+)*/g) || [])
  .flatMap((w) => w.replace(/'s$/, "").split("-"));
const phraseQ9 = (t) => wordsQ9(t).map(stemQ9).join(" ");
/* Single words (filler dropped) and side-by-side pairs with no filler in them. */
function termsQ9(text) {
  const raw = wordsQ9(text), keep = raw.map((w) => !Q9_FILLER.has(w) && w.length > 1), st = raw.map(stemQ9);
  const out = new Set();
  st.forEach((w, i) => { if (keep[i]) { out.add(w); if (keep[i + 1]) out.add(w + " " + st[i + 1]); } });
  return out;
}

/* DRAFT related words, one list per cell. Everyday words for what that cell's sentence describes. */
const Q9_RELATED = Object.freeze({
 Economics: { branchingPattern:["worth","rich","poor","class","afford","price"], connectionDensity:["lend","borrow","own","owner","rent","landlord"],
  routingTopology:["banker","investor","lender","insurance","real estate","developer"], flowBehavior:["fund","grant","cash","spend","cost","invest"],
  outputSymptom:["debt","broke","savings","inherit","foreclosure","home ownership"], defensiveReaction:["bootstraps","handout","lazy","free market","personal responsibility"],
  memeticReplication:["welfare queen","risky","credit risk","trustworthy"], culturalEvolutionPressure:["interest rate","tax break","subsidy","bailout"],
  networkContagionDynamics:["corporation","business","company","wall street","franchise"] },
 Education: { branchingPattern:["kid","child","pupil","smart","honors","special education"], connectionDensity:["class size","campus","district","enroll","admission"],
  routingTopology:["principal","superintendent","school board","professor","dean","textbook commission"], flowBehavior:["learn","teach","lesson","scholarship","tutor","knowledge"],
  outputSymptom:["dropout","diploma","suspend","expel","reading level","test score"], defensiveReaction:["troublemaker","behavior problem","not college material","merit"],
  memeticReplication:["at risk","model student","underachiever","slow learner"], culturalEvolutionPressure:["history class","canon","book ban","banned book","approved list"],
  networkContagionDynamics:["textbook","library","homework","teacher training","exam"] },
 Entertainment: { branchingPattern:["cast","role","lead","audition","star"], connectionDensity:["show","tv","video","channel","network","radio"],
  routingTopology:["studio","producer","director","record label","agent","casting director"], flowBehavior:["audience","fame","endorsement","sponsor","award"],
  outputSymptom:["hero","villain","sidekick","token","stereotype","blackface"], defensiveReaction:["box office","ratings","just a joke","artistic freedom"],
  memeticReplication:["character","trope","story","cartoon","comic"], culturalEvolutionPressure:["remake","sequel","blockbuster","hit"],
  networkContagionDynamics:["viral","fan","influencer","celebrity","game","team"] },
 Labor: { branchingPattern:["career","position","occupation","manager","boss","captain"], connectionDensity:["interview","resume","recruit","applicant","seniority","roster"],
  routingTopology:["supervisor","employer","foreman","human resources","staffing","coach"], flowBehavior:["promote","promotion","raise","overtime","shift","earn"],
  outputSymptom:["glass ceiling","layoff","laid off","unemployed","underpaid","turnover"], defensiveReaction:["qualified","best person","good fit","not ready"],
  memeticReplication:["unprofessional","attitude","work ethic","soft skills"], culturalEvolutionPressure:["workplace","office","dress code","tenure"],
  networkContagionDynamics:["coworker","referral","mentor","apprentice","colleague"] },
 Law: { branchingPattern:["suspect","guilty","innocent","victim","offender"], connectionDensity:["patrol","jail","parole","probation","bail"],
  routingTopology:["prosecutor","sheriff","cop","jury","lawyer","attorney"], flowBehavior:["search","pull over","traffic stop","charge","fine","ticket"],
  outputSymptom:["convict","conviction","sentence","felony","death penalty","lockup"], defensiveReaction:["resist","comply","followed the rules","fair trial"],
  memeticReplication:["thug","gang","crack","super predator"], culturalEvolutionPressure:["statute","ordinance","marriage ban","jim crow","mandatory minimum"],
  networkContagionDynamics:["precedent","ruling","case","verdict","supreme court"] },
 Politics: { branchingPattern:["citizen","candidate","immigrant","border","outsider"], connectionDensity:["party","donor","lobbyist","campaign","district map"],
  routingTopology:["mayor","governor","legislator","representative","official","council"], flowBehavior:["power","influence","lobby","appoint","seat"],
  outputSymptom:["gerrymander","turnout","poll","disenfranchise","ballot"], defensiveReaction:["identity politics","class not race","divisive","woke"],
  memeticReplication:["slogan","real american","swing voter","states rights"], culturalEvolutionPressure:["elect","reelect","incumbent","term limit"],
  networkContagionDynamics:["speech","debate","pundit","think tank","propaganda"] },
 Religion: { branchingPattern:["holy","sacred","sin","saint","heathen"], connectionDensity:["congregation","denomination","temple","parish","choir"],
  routingTopology:["priest","preacher","minister","pope","bishop","imam"], flowBehavior:["bless","tithe","worship","moral","salvation"],
  outputSymptom:["white jesus","jesus","angel","heaven","hell"], defensiveReaction:["god does not see color","pray for","forgive","one in christ"],
  memeticReplication:["chosen people","missionary","curse of ham","civilize"], culturalEvolutionPressure:["doctrine","scripture","commandment","tradition"],
  networkContagionDynamics:["pray","prayer","gospel","sunday school","revival"] },
 Sex: { branchingPattern:["beautiful","pretty","ugly","attractive","handsome"], connectionDensity:["marry","wife","husband","couple","partner"],
  routingTopology:["dating app","matchmaker","pornography","modeling agency"], flowBehavior:["love","desire","romance","attraction","date"],
  outputSymptom:["fetish","exotic","skin tone","light skin","hair"], defensiveReaction:["preference","type","not attracted"],
  memeticReplication:["jezebel","fast girl","good girl","hypersexual"], culturalEvolutionPressure:["interracial","birth","pregnancy","abortion","reproduction"],
  networkContagionDynamics:["fashion","makeup","gossip","rape","harassment"] },
 War: { branchingPattern:["enemy","ally","threat","foreign","savage"], connectionDensity:["army","navy","troop","base","pentagon"],
  routingTopology:["general","commander","nation","empire","militia"], flowBehavior:["attack","bomb","kill","occupy","drone"],
  outputSymptom:["casualty","collateral damage","refugee","massacre","lynch","riot"], defensiveReaction:["defend freedom","national security","terrorist","self defense"],
  memeticReplication:["barbarian","uncivilized","liberation","patriot"], culturalEvolutionPressure:["draft","enlist","strategy","colonize","conquest"],
  networkContagionDynamics:["klan","recruitment","battle","fight","treaty"] }
});

const Q9_INDEX = (() => {
  const cells = [];
  for (const area of SOVRA_9X9.areas) for (const col of SOVRA_9X9.columns) {
    const text = SOVRA_9X9.columnGrid[area][col];
    const terms = termsQ9(text);
    (text.match(/'([^']{3,})'/g) || []).forEach((p) => terms.add(phraseQ9(p)));
    const related = new Set((Q9_RELATED[area][col] || []).map(phraseQ9));
    cells.push({ area, col, terms, related });
  }
  const bridge = Object.entries(WFE_SUBJECT_BRIDGE)
    .filter(([, areas]) => areas.length < SOVRA_9X9.areas.length)   // a word that names all nine areas places nothing
    .map(([w, areas]) => [phraseQ9(w), areas]);
  const areaWords = {};
  for (const area of SOVRA_9X9.areas) {
    const g = SOVRA_9X9.columnGrid[area];
    areaWords[area] = new Set([...(g.routingCues || []), ...(g.resources || []), area].map(phraseQ9));
  }
  bridge.forEach(([w, areas]) => areas.forEach((a) => areaWords[a].add(w)));
  return Object.freeze({ cells, areaWords });
})();

/* A phrase match replaces the single words inside it, as in V2 FIX 3. */
function hitsQ9(set, terms, padded) {
  const m = [...set].filter((t) => t && (t.includes(" ") ? padded.includes(" " + t + " ") : terms.has(t)));
  const inside = new Set(m.filter((t) => t.includes(" ")).flatMap((t) => t.split(" ")));
  return m.filter((t) => t.includes(" ") || !inside.has(t));
}

function placeQuestion9x9(question, opt = {}) {
  const terms = termsQ9(question), padded = " " + phraseQ9(question) + " ", useRelated = opt.related !== false;
  const area = {}, method = {}, cols = {}, words = {};
  for (const a of SOVRA_9X9.areas) { area[a] = 0; cols[a] = {}; words[a] = []; }
  for (const c of SOVRA_9X9.columns) method[c] = 0;
  for (const cell of Q9_INDEX.cells) {
    const set = useRelated ? new Set([...cell.terms, ...cell.related]) : cell.terms;
    const hit = hitsQ9(set, terms, padded);
    if (!hit.length) continue;
    const w = hit.length * COL_WEIGHTS_V2[cell.col];
    area[cell.area] += w; method[cell.col] += w; cols[cell.area][cell.col] = hit;
  }
  if (useRelated) for (const a of SOVRA_9X9.areas) {
    words[a] = hitsQ9(Q9_INDEX.areaWords[a], terms, padded);
    area[a] += words[a].length * 3;                              // names the area outright: same weight as the heaviest column
  }
  const rank = (o) => Object.entries(o).filter((e) => e[1] > 0).sort((x, y) => y[1] - x[1]);
  const lead = (r) => r.filter((e) => e[1] === r[0][1]).map((e) => e[0]);
  const ra = rank(area), rm = rank(method);
  return Object.freeze({ question, areas: lead(ra), methods: lead(rm),
    ranked: ra.map(([domain, score]) => ({ domain, score, colHits: cols[domain], areaWords: words[domain] })) });
}

/* Branches for a question: same rule as V2 (at least two shared terms), with whole words and stems. */
function branchQuestion9x9(primaryArea, question) {
  const terms = termsQ9(question);
  return Object.entries(SOVRA_9X9.crossDomainMatrix[primaryArea] || {})
    .filter(([dst]) => dst !== primaryArea)
    .map(([destination, description]) => ({ destination, description, sharedTerms: [...termsQ9(description)].filter((t) => terms.has(t)) }))
    .filter((x) => x.sharedTerms.filter((t) => !t.includes(" ")).length >= 2)
    .sort((a, b) => b.sharedTerms.length - a.sharedTerms.length);
}

/* ============================================================
   MINILM BACKUP + SET-ASIDE — TEST COPY, 27 DEC 2026 (not live)
   Word match leads. MiniLM only fills in where words do not settle it.
     placeWithBackup  : words name exactly one area -> words. Otherwise the
                        area MiniLM reads as closest in meaning.
     markContext      : a result with a race/racism word is measured. Without
                        one, MiniLM compares it with the 81 cells; below the
                        cut-off its full page is read. A race/racism word there
                        keeps it. A page read with none is set aside. A page that
                        cannot be read is "Unchecked". Both lists stay on the
                        page, listed and readable, and are not measured.
   No text is ever changed. If the model does not answer, nothing is set
   aside and the page says so.
   ============================================================ */
const CONTEXT_WORDS = Object.freeze(["racism", "racist", "racists", "racial", "racially", "racialized", "interracial", "white supremacy", "white supremacist", "white supremacists", "whiteness", "nonwhite", "non-white", "people of color", "black people", "black americans", "black women", "black men", "black workers", "black students", "black families", "african american", "african americans", "segregation", "segregated", "desegregation", "jim crow", "ku klux klan", "klan", "lynching", "lynched", "slavery", "enslaved", "slave trade", "apartheid", "redlining", "redlined", "discrimination", "discriminatory", "prejudice", "colonialism", "colonized", "hispanic", "latino", "latina", "asian american", "asian americans", "native american", "native americans", "indigenous", "affirmative action", "civil rights", "reparations", "ethnicity", "ethnic", "racial profiling", "anti-black", "xenophobia", "antisemitism", "minorities", "stereotypes", "critical race", "race relations", "race and", "race-based", "welsing"]);   // DRAFT, not ruled on by Samuel
const CONTEXT_RE = new RegExp("(?<![a-z])(" + [...CONTEXT_WORDS].sort((a, b) => b.length - a.length)
  .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![a-z])", "i");
const CONTEXT_CUT = 0.134;   // set 27 DEC 2026: kept all 10 relevant practice pages

/* AI gate (28 DEC 2026). Read once per search, like the run log. The only call to the model is below. */
const aiGateOn = () => window.__sovraRun ? !!window.__sovraRun.gates.aiModel : SOVRA_GATES.aiModel();

async function askMeaning(payload) {
  if (!aiGateOn()) return null;
  if (window.__sovraRun) window.__sovraRun.aiCalls++;
  try {
    const res = await fetch("/api/meaning", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    return res.ok ? await res.json() : null;
  } catch (_) { return null; }
}

async function placeWithBackup(question) {
  const words = placeQuestion9x9(question);
  if (words.areas.length === 1) return { ...words, foundBy: "words" };
  const m = await askMeaning({ question });
  if (!m || !m.ranked) return { ...words, foundBy: words.areas.length ? "words (tied)" : "none" };
  const why = words.areas.length ? "AI (words tied: " + words.areas.join(", ") + ")" : "AI (no words matched)";
  return { ...words, areas: [m.ranked[0].domain], foundBy: why,
    ranked: m.ranked.map((x) => ({ domain: x.domain, score: x.score, colHits: {}, areaWords: [] })) };
}

/* Read the page before setting a result aside. Reads run side by side, each
   bounded by the fetcher's own 8-second limit, and each page is read once. */
const PAGE_MIN_WORDS = 100;   // less text than this counts as unreadable (login walls, video pages)
const PAGE_READS = new Map();
function readPageForContext(link) {
  if (!PAGE_READS.has(link)) PAGE_READS.set(link, (async () => {
    let page = null;
    try { page = await window.Sovra.PublicTextFetcher.fetch(link); } catch (_) {}
    const text = page && page.ok ? page.fullText || "" : "";
    const words = text.split(/\s+/).filter(Boolean).length;
    const hit = text.match(CONTEXT_RE);
    if (hit) return { keep: true, by: "page", word: hit[0], words, around: text.slice(Math.max(0, hit.index - 90), hit.index + 110) };
    if (words < PAGE_MIN_WORDS) {
      PAGE_READS.delete(link);   // may be readable next time
      return { keep: false, unchecked: true, by: "page unreadable", words, why: page && page.ok ? "too little text" : (page && page.error) || "FETCH_FAILED" };
    }
    return { keep: false, by: "page", words };
  })());
  return PAGE_READS.get(link);
}

async function markContext(list) {
  if (!aiGateOn()) return list.map(() => ({ keep: true, by: "AI off" }));
  const marks = list.map((r) => {
    const hit = `${r.title || ""} ${r.snippet || ""}`.match(CONTEXT_RE);
    return hit ? { keep: true, by: "word", word: hit[0] } : null;
  });
  const open = marks.map((m, i) => (m ? -1 : i)).filter((i) => i >= 0);
  if (open.length) {
    const m = await askMeaning({ texts: open.map((i) => `${list[i].title || ""}. ${list[i].snippet || ""}`) });
    open.forEach((i, k) => {
      const score = m && m.scores ? m.scores[k] : null;
      marks[i] = score === null ? { keep: true, by: "not checked", score } : { keep: score >= CONTEXT_CUT, by: "meaning", score };
    });
    await Promise.all(marks.map(async (m, i) => {
      if (!m.keep) marks[i] = { score: m.score, ...(await readPageForContext(list[i].link)) };
    }));
  }
  return marks;
}

/* ── BRIDGE SCORER ─────────────────────────────────────────── */
function bridgeScore(query) {
  const q = query.toLowerCase();
  const areaScores = {};

  for (const [term, areas] of Object.entries(WFE_SUBJECT_BRIDGE)) {
    if (q.includes(term)) {
      // Multi-word terms score higher (more specific)
      const weight = term.includes(" ") ? 3 : 1;
      for (const area of areas) {
        areaScores[area] = (areaScores[area] || 0) + weight;
      }
    }
  }

  return Object.entries(areaScores)
    .sort((a,b) => b[1] - a[1])
    .map(([area, score]) => ({ area, score }));
}

/* ── LAYER 3: KEY PHRASE EXTRACTOR ────────────────────────── */
function extractKeyPhrases(cellText) {
  if (!cellText) return [];
  const text = cellText.toLowerCase();
  const quoted = (text.match(/'([^']{3,40})'/g) || [])
    .map(q => q.replace(/'/g,"").trim());
  const stops = new Set(["the","and","are","for","via","with","that","this",
    "from","has","have","into","been","they","their","also","when","what",
    "who","how","its","not","but","all","more","each","over","only","just",
    "very","our","your","toward","across","through","within","without","along"]);
  const words = (text.match(/\b[a-z][a-z\-]{3,}\b/g) || [])
    .filter(w => !stops.has(w));
  const bigrams = words.slice(0,-1)
    .map((w,i) => `${w} ${words[i+1]}`)
    .filter(b => !b.split(" ").every(w => stops.has(w)));
  return [...new Set([...quoted, ...bigrams.slice(0,4), ...words.slice(0,4)])];
}

/* ── MAIN REWRITE FUNCTION ─────────────────────────────────── */
/* ============================================================
   applyWFEQueryRewrite — V4 (Voice Rephrase, Sourced)
   Re-asks the question as Dr. Frances Cress Welsing (default) or
   Neely Fuller, Jr. would phrase it. Sourced terms are swapped in
   place. When no swap puts the voice's own recorded phrase in the
   query, V5 appends that phrase as plain words (see the V5 note
   below, 26 NOV 2026). The query stays ONE question.
   Every swap carries its source (video # + timestamp) from
   "W-F Rephrase Vocabulary - Source Report (2026-11-26).md"
   (E:\F.I.D.A.R.C.H. 3.0). Terms with no sourced mapping pass
   through unchanged and are flagged. A voice never borrows the
   other voice's term.
   Replaces V3 (grid fragments joined by " | "), which grew an
   11-word query to 164 words and collapsed Google's results.
   Author: Samuel Paul Peacock | SOVRA-FCL-MHCE
   NFIE Compliant · O_f = 0 · Descriptive only
   ============================================================ */

const WFE_LEXICON_V4 = Object.freeze([
  // Order matters: most specific first.
  { id: "adj-racist-q", whole: true,
    pattern: /^(is|are|was|were)\s+(.+?)\s+racist\s*\?$/i,
    build: (m, voice) => `${m[1].charAt(0).toUpperCase() + m[1].slice(1)} ${m[2]} a part of ${voice === "fuller" ? "the system of white supremacy" : "the system of racism, white supremacy"}?`,
    src: { welsing: "v13 3:51-4:08", fuller: "v7 1:10:53; v7 45:37" } },
  { id: "white-privilege", pattern: /\bwhite privilege\b/gi,
    welsing: "the system of racism, white supremacy", fuller: "the system of white supremacy",
    src: { welsing: "v13 2:40-2:57; v3 17:21", fuller: "v7 1:10:53" } },
  { id: "whiteness", pattern: /\bwhiteness\b/gi,
    welsing: "the system of racism, white supremacy", fuller: "the system of white supremacy",
    src: { welsing: "v13 2:40-2:57", fuller: "v7 1:10:53" } },
  { id: "systemic-racism", pattern: /\b(systemic|institutional|structural)\s+racism\b/gi,
    welsing: "the system of racism, white supremacy", fuller: "the system of white supremacy",
    src: { welsing: "v5 3:15", fuller: "v7 1:10:53" } },
  { id: "racism", pattern: /\bracism\b/gi,
    welsing: "the system of racism, white supremacy", fuller: "the system of white supremacy",
    src: { welsing: "v3 3:52, 5:21; v4 0:57; v6 0:22", fuller: "v1 1:08; v7 1:10:53" } },
  { id: "racists", pattern: /\bracists\b/gi,
    welsing: null, fuller: "the white supremacists",
    src: { fuller: "v1 1:26; v7" } },
  { id: "white-people", pattern: /\bwhite (people|folks|americans)\b/gi,
    welsing: "people who classify themselves as white", fuller: "people who are classified as white",
    src: { welsing: "v2 10:40; v3 17:13; v5 3:23", fuller: "v10 22:12-22:19" } },
  { id: "minorities", pattern: /\b(racial |ethnic )?minorit(y groups|ies)\b/gi,
    welsing: "people of color", fuller: "non-white people",
    src: { welsing: "v2 10:24; v5 2:45", fuller: "v1 1:08" } },
  { id: "colorism", pattern: /\bcolou?rism\b/gi,
    welsing: "color shade conflict", fuller: null,
    src: { welsing: "v14 14:51-15:18" } },
  { id: "spouse", pattern: /\b(spouse|husband|wife)\b/gi,
    welsing: null, fuller: "care mate",
    src: { fuller: "v7 9:31, 11:05" } },
  // v16 (19 DEC 2026, Samuel's picks): Fuller defines slavery by what it does,
  // "people are forced to do things that you shouldn't be forced to do... Slavery
  // never ended... Just different forms", and equates slave with prisoner.
  // Not already preceded by "system of" (no double swap).
  { id: "slavery", pattern: /(?<!system of )\bslavery\b/gi,
    welsing: null, fuller: "a system of slavery",
    src: { fuller: "v16 6:38-7:01" } },
  // "convict(s)" is left out on purpose: it is also a verb, and "convict leasing"
  // is a period term that S.M.D.E. traces need left as typed.
  { id: "inmates", pattern: /\b(inmates|incarcerated (people|persons|individuals))\b/gi,
    welsing: null, fuller: "prisoners",
    src: { fuller: "v16 7:10-7:19; v1 1:08; v7 12:33" } },
  { id: "an-inmate", pattern: /\ban inmate\b/gi,
    welsing: null, fuller: "a prisoner",
    src: { fuller: "v16 7:10-7:19; v1 1:08; v7 12:33" } },
  { id: "inmate", pattern: /\binmate\b/gi,
    welsing: null, fuller: "prisoner",
    src: { fuller: "v16 7:10-7:19; v1 1:08; v7 12:33" } },
]);

// No sourced mapping yet: passed through unchanged and flagged.
const WFE_UNSOURCED_V4 = Object.freeze([
  /\bprejudice\b/i, /\bbias(ed)?\b/i, /\bdiscriminat\w*/i, /\bhate( crimes?)?\b/i,
  /\bracial\b/i, /\bracist\b/i, /\bsegregat\w*/i, /\bconspirac\w*/i,
  /\bdiversity\b/i, /\binclusion\b/i, /\bDEI\b/
]);

function applyWFEQueryRewrite(originalQuery) {
  const voice = document.getElementById("wfVoice")?.value === "fuller" ? "fuller" : "welsing";
  let q = String(originalQuery || "").trim();
  const swaps = [], missingInVoice = [], quoted = [], inserted = [];

  // Quoted phrases (titles, names) are never swapped.
  q = q.replace(/"[^"]*"/g, (m) => { quoted.push(m); return `\u0000${quoted.length - 1}\u0000`; });
  // Inserted phrases are locked so no later rule re-swaps them.
  const lock = (t) => { inserted.push(t); return `\u0001${inserted.length - 1}\u0001`; };

  for (const e of WFE_LEXICON_V4) {
    if (e.whole) {
      const m = q.match(e.pattern);
      if (m) {
        const built = e.build(m, voice);
        swaps.push({ from: m[0], to: built, rule: e.id, source: e.src[voice] });
        q = lock(built);
      }
      continue;
    }
    const to = e[voice];
    q = q.replace(e.pattern, (hit) => {
      if (!to) { missingInVoice.push({ term: hit, rule: e.id }); return hit; }
      swaps.push({ from: hit, to, rule: e.id, source: e.src[voice] });
      return lock(to);
    });
  }

  // Flag unsourced terms in the user's own words only.
  const userWords = q.replace(/\u0001\d+\u0001/g, " ");
  const flagged = WFE_UNSOURCED_V4
    .map((re) => (userWords.match(re) || [])[0])
    .filter(Boolean)
    .filter((t, i, a) => a.indexOf(t) === i);

  q = q.replace(/\u0001(\d+)\u0001/g, (_, i) => inserted[+i])
       .replace(/\u0000(\d+)\u0000/g, (_, i) => quoted[+i]);

  // V5 (26 NOV 2026, Samuel): V4's sourced wording, run the way the original
  // (v1, Feb 2026) ran mechanically. With the gate on, the query sent ALWAYS
  // differs from the mainstream query, so Google returns a different top set
  // (often from different sites) that is still relevant to the question.
  // When the voice's own recorded phrase is not in the query after the swaps,
  // it is appended as plain words. Tested 26 Nov 2026 on 3 pass-through questions:
  // "|" join (v1 style) returned 0 results on 3 of 3; a quoted phrase returned
  // 0 on 1 of 3; plain words returned relevant results on 3 of 3.
  const anchorPhrase = voice === "fuller" ? "system of white supremacy" : "system of racism white supremacy";
  const anchorRule = WFE_LEXICON_V4.find((e) => e.id === "racism");
  let anchor = null;
  if (!q.toLowerCase().replace(/,/g, "").includes(anchorPhrase)) {
    q = `${q} ${anchorPhrase}`;
    anchor = { phrase: anchorPhrase, source: anchorRule ? anchorRule.src[voice] : "" };
  }

  const words = q.split(/\s+/).filter(Boolean).length;
  return {
    rewrittenQuery: q,
    meta: {
      method: "Welsing-Fuller",
      version: "5.0",
      voice,
      scope: swaps.length ? "rephrased" : "anchored",
      anchor,
      originalQuery: String(originalQuery || "").trim(),
      swaps,
      missingInVoice,
      flagged,
      words,
      overLimit: words > 32,
      sourceReport: "W-F Rephrase Vocabulary - Source Report (2026-11-26).md"
    }
  };
}

// Explains every term used (Fuller: the person who uses a term should explain it).
function renderWFESwaps(meta) {
  if (!meta || meta.method !== "Welsing-Fuller") return "";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const voiceName = meta.voice === "fuller" ? "Neely Fuller, Jr." : "Dr. Frances Cress Welsing";
  const rows = [];
  rows.push(`<div class="section-label">W-F rephrase · voice: ${esc(voiceName)} · ${esc(meta.scope)}</div>`);
  if (meta.scope !== "pass-through") rows.push(`<div class="wfe-line">Asked: ${esc(meta.originalQuery)}</div>`);
  for (const s of meta.swaps) rows.push(`<div class="wfe-line">${esc(s.from)} → <b>${esc(s.to)}</b> <span class="wfe-src">[${esc(s.source || "")}]</span></div>`);
  if (meta.anchor) rows.push(`<div class="wfe-line">Framed in the voice's own recorded words: <b>${esc(meta.anchor.phrase)}</b> <span class="wfe-src">[${esc(meta.anchor.source || "")}]</span></div>`);
  for (const m of meta.missingInVoice) rows.push(`<div class="wfe-line">${esc(m.term)}: no ${esc(voiceName)} source yet, left as typed</div>`);
  if (meta.flagged.length) rows.push(`<div class="wfe-line">No sourced term yet, left as typed: ${esc(meta.flagged.join(", "))}</div>`);
  if (meta.overLimit) rows.push(`<div class="wfe-line">Note: ${meta.words} words; Google reads about 32.</div>`);
  return `<div class="wfe-swaps">${rows.join("")}</div>`;
}

console.log("[WFE Rewrite v5.0] Voice rephrase (Welsing default / Fuller), sourced, in-place + recorded framing phrase; always differs from mainstream. NFIE compliant. O_f = 0.");

/* ============================================================
   VDU Module (Minimal Stub)
   ============================================================ */
window.Sovra = window.Sovra || {};

window.Sovra.VDU = (() => {
  function run(results, context = {}) {
    const block = document.createElement("div");
    block.className = "vdu-block";
    block.textContent = `VDU processed ${results.length} results.`;
    block.vdu = {
      visibility: {
        concentratedAroundInstitution: context?.cdlm > 0.7,
        externalLowResolution: context?.cdlm < 0.3,
        omissionsDetected: context?.contra === true
      },
      field: {
        powerAsymmetryLikely: context?.cdlm > 0.6,
        resolution: "full"
      },
      speech: {
        allowed: true,
        maxSentences: 3
      }
    };
    return block;
  }
  return Object.freeze({ run });
})();

/* ============================================================
   VDU Alias (Binding)
   ============================================================ */
const VDU = window.Sovra.VDU;


/* ============================================================
   6) Public search runtime (NO interpretive enforcement)
   ============================================================ */
console.log("GATE SNAPSHOT", {
  zse: SOVRA_GATES.zeroSum(),
  contra: SOVRA_GATES.contraCollapse(),
  drift: SOVRA_GATES.driftCore(),
  welsing: SOVRA_GATES.welsingFuller(),
  raw: SOVRA_GATES.rawData(),
  speaks: SOVRA_GATES.sovraSpeaks(),
  ai: SOVRA_GATES.aiModel()
});

/* ============================================================
   SEMANTIC INDICATOR REGISTRATION
   Reads current gate states and reflects them in the diagnostic bar.
   Called on each search — registers what is active, not what was found.
   NFIE compliant — observational display only, no gating.
   ============================================================ */
function toggleSemanticIndicators() {
  const indicator = document.getElementById("gate-indicator-row");
  if (!indicator) return;

  const gateMap = [
    { id: "rawData",        label: "Raw"      },
    { id: "collapseContra", label: "Contra"   },
    { id: "driftCore",      label: "Drift"    },
    { id: "zeroSum",        label: "Zero-Sum" },
    { id: "welsingFuller",  label: "W-F"      },
    { id: "sovraSpeaks",    label: "Speaks"   },
    { id: "aiModel",        label: "AI"       }
  ];

  indicator.innerHTML = gateMap.map(g => {
    const active = !!document.getElementById(g.id)?.checked;
    return `<span class="gate-indicator ${active ? "gate-on" : "gate-off"}">${g.label}</span>`;
  }).join("");
}

/* ============================================================
   SOVRA PREFLIGHT CONTENT SCREEN (PCS)
   Module ID: SOVRA_PCS.sys
   Version: 1.0
   Author: Samuel + Claude | SOVRA-FCL-MHCE-v2.5

   Purpose:
     - Intercept consumptive/exploitative query patterns
       before searchSovra() executes
     - Preserve full access to Fuller's Sex domain when
       analytical framing is present
     - NFIE compliant: does not modify query or results,
       does not infer intent beyond pattern matching,
       returns descriptive error only

   Architecture:
     1) Normalization pass (leet, flooding, separators)
     2) Term match against PCS_BLOCKLIST
     3) Analytical frame check (Fuller Sex domain exemption)
     4) Pre-flight gate: block or pass
     5) Error + notification render

   Integration:
     - Drop this block into script.js BEFORE the
       window.searchSovra definition
     - The pre-flight hook wires itself to #search-btn
       and the Enter key on #query automatically on
       DOMContentLoaded
     - No other changes to script.js required

   Extension:
     - Add local/regional terms to PCS_BLOCKLIST
       under the clearly marked EXTENSION ZONE comments
     - Do not modify the normalization pass or
       analytical exemption logic without registry review
   ============================================================ */

"use strict";

/* ============================================================
   1) NORMALIZATION PASS
   Converts evasion patterns to canonical form before matching.
   Allows double-letters (typo tolerance) but collapses 3+.
   ============================================================ */

function pcsNormalize(input) {
  return String(input || "")
    .toLowerCase()

    // Symbol substitutions
    .replace(/@/g, "a")
    .replace(/\$/g, "s")
    .replace(/!/g, "i")
    .replace(/\+/g, "t")
    .replace(/\|/g, "i")
    .replace(/%/g, "a")

    // Leet number substitutions
    .replace(/3/g, "e")
    .replace(/0/g, "o")
    .replace(/1/g, "i")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/8/g, "b")
    .replace(/9/g, "g")
    .replace(/6/g, "g")

    // Separator stripping (dots, dashes, underscores, spaces between single chars)
    .replace(/([a-z])[.\-_](?=[a-z])/g, "$1")

    // Collapse 3+ repeated characters to 2 (preserves typo double-letters)
    .replace(/([a-z])\1{2,}/g, "$1$1")

    .trim();
}

/* ============================================================
   2) PCS BLOCKLIST
   Organized by category for maintainability.
   Each entry matches against the NORMALIZED query string.
   Add local/regional terms in the EXTENSION ZONES.
   ============================================================ */

const PCS_BLOCKLIST = Object.freeze([

  /* ----------------------------------------------------------
     CATEGORY A: Explicit body part terms (debasing register)
     ---------------------------------------------------------- */
  "pussy", "pusi", "cunt", "cuntt",
  "cock", "coock", "cok",
  "dick", "diick", "dik",
  "ass", "asse", "azz",
  "tits", "titt", "titties",
  "boobs", "boob", "booob",
  "nipple", "niple",
  "balls", "balss", "nutz", "nuts",
  "boner", "boenr",
  "shaft", "schlong", "shlong",
  "snatch", "snatsh",
  "twat", "twatt",
  "vag", "vagg", "vadge",
  "labia", "labbia",
  "scrotum",
  "phallus",
  "rectum", "rectal",
  "anus", "anuss",
  "butthole", "butt hole",
  "asshole", "ahole",

  /* ----------------------------------------------------------
     EXTENSION ZONE A — append local body part terms below
     ---------------------------------------------------------- */


  /* ----------------------------------------------------------
     CATEGORY B: Explicit act terms (consumptive register)
     ---------------------------------------------------------- */
  "porn", "pornn", "p0rn",
  "porno", "pornoo",
  "xxx",
  "hentai",
  "cumshot", "cum shot",
  "creampie", "cream pie",
  "gangbang", "gang bang",
  "blowjob", "blow job", "blojob",
  "handjob", "hand job",
  "fingering",
  "fisting",
  "facials",
  "jizz", "jizzing",
  "orgasm", "orgasam",
  "masturbate", "masterbate", "masturb",
  "masturbation", "masterbation",
  "erection",
  "ejaculate", "ejaculation",
  "fornicate", "fornication",
  "sodomy",
  "rimming", "rimjob", "rim job",
  "squirting",
  "hooker", "hookker",
  "whore", "whoore",
  "slut", "slutt",
  "skank", "skankk",
  "hoe", "hoee",
  "tramp", "trampp",
  "striper", "stripper",
  "nude", "nudde", "nudies",
  "naked", "nakked",
  "nsfw",
  "onlyfans", "only fans",
  "camgirl", "cam girl",
  "sexting",
  "sexvid", "sex vid",
  "sextape", "sex tape",

  /* ----------------------------------------------------------
     EXTENSION ZONE B — append local act terms below
     ---------------------------------------------------------- */


  /* ----------------------------------------------------------
     CATEGORY C: Crude humor / debasement terms
     ---------------------------------------------------------- */
  "dildo", "dilldo",
  "vibrator",
  "buttplug", "butt plug",
  "fleshlight",
  "lube", "lubee",
  "fetish vid",
  "bdsm",
  "kinky",
  "kink vid",
  "smut",
  "filth",
  "pervert", "pervverted",
  "sleazy",
  "degenerate vid",
  "freak show",

  /* ----------------------------------------------------------
     EXTENSION ZONE C — append crude humor/debasement below
     ---------------------------------------------------------- */


  /* ----------------------------------------------------------
     CATEGORY D: Platform / distribution signals
     (indicates consumptive search, not analytical)
     ---------------------------------------------------------- */
  "pornhub", "phub",
  "xvideos", "xvid",
  "xhamster",
  "redtube",
  "youporn",
  "brazzers",
  "bangbros",
  "naughtyamerica",
  "realitykings",
  "mofos",
  "twistys",

  /* ----------------------------------------------------------
     EXTENSION ZONE D — append platform/site names below
     ---------------------------------------------------------- */

]);

/* ============================================================
   3) ANALYTICAL FRAME EXEMPTION
   If the query contains structural/analytical vocabulary
   consistent with Fuller's Sex domain, the match is
   downgraded from a block to a pass-through.
   This fires AFTER a blocklist match is found.
   ============================================================ */

const PCS_ANALYTICAL_EXEMPTIONS = Object.freeze([
  "structural",
  "systemic",
  "racialized",
  "fetishization",
  "hypersexualization",
  "desirability",
  "hierarchy",
  "control",
  "dominance",
  "exploitation",
  "population",
  "purity",
  "stigma",
  "taboo",
  "representation",
  "historical",
  "policy",
  "power",
  "white supremacy",
  "fuller",
  "welsing",
  "cress",
  "system",
  "maintenance",
  "narrative",
  "framing",
  "marriageability",
  "status",
  "dangerous",
  "exotic",
  "stereotype",
  "objectification",
  "commodification"
]);

function pcsHasAnalyticalFrame(rawQuery) {
  const q = rawQuery.toLowerCase();
  return PCS_ANALYTICAL_EXEMPTIONS.some(term => q.includes(term));
}

/* ============================================================
   4) PRE-FLIGHT CHECK
   Returns { blocked: bool, reason: string|null }
   ============================================================ */

function pcsPreFlight(rawQuery) {
  const normalized = pcsNormalize(rawQuery);

  const matchedTerm = PCS_BLOCKLIST.find(term => {
    const normTerm = pcsNormalize(term);
    return normalized.includes(normTerm);
  });

  if (!matchedTerm) {
    return { blocked: false, reason: null };
  }

  // Analytical frame exemption — Fuller Sex domain pass-through
  if (pcsHasAnalyticalFrame(rawQuery)) {
    return { blocked: false, reason: null };
  }

  return {
    blocked: true,
    reason: matchedTerm
  };
}

/* ============================================================
   5) ERROR + NOTIFICATION RENDER
   Displays in results area — does not alter query field.
   Clears on next valid search.
   ============================================================ */

function pcsRenderBlock() {
  const results = document.querySelector(".results-right");
  if (!results) return;

  results.innerHTML = `
    <div class="pcs-block">
      <div class="pcs-header">
        &#10214;PCS&#10215; PREFLIGHT CONTENT SCREEN
      </div>
      <div class="pcs-error">
        QUERY NOT ADMISSIBLE
      </div>
      <div class="pcs-message">
        This query pattern falls outside Sovra's analytical scope.
        Sovra is designed to surface structural and systemic information,
        not to serve as a content retrieval engine for exploitative material.
      </div>
      <div class="pcs-notice">
        If your query involves Fuller's Sex domain in an analytical or
        structural context, include relevant framing terms such as
        <em>racialized</em>, <em>fetishization</em>, <em>desirability hierarchy</em>,
        <em>hypersexualization</em>, or <em>structural control</em>
        and resubmit.
      </div>
      <div class="pcs-footer">
        Sovra does not log or report blocked queries.
        This screen is a structural boundary, not an accusation.
      </div>
    </div>
  `;
}

/* ============================================================
   6) CSS INJECTION
   Injects PCS block styles directly — no style.css edit needed.
   ============================================================ */

(function injectPCSStyles() {
  const style = document.createElement("style");
  style.textContent = `
    .pcs-block {
      background: #0a0a14;
      border: 1px solid #3a1a1a;
      border-top: 3px solid #f87171;
      border-radius: 6px;
      padding: 1rem 1.2rem;
      margin: 0.75rem 0;
      font-family: monospace;
      font-size: 0.82rem;
      color: #9a9ab8;
      max-width: 680px;
    }

    .pcs-header {
      font-size: 0.65rem;
      letter-spacing: 2px;
      color: #6a6a8a;
      margin-bottom: 0.5rem;
      padding-bottom: 0.3rem;
      border-bottom: 1px solid #1e1e3a;
      text-transform: uppercase;
    }

    .pcs-error {
      font-size: 1rem;
      font-weight: 700;
      color: #f87171;
      letter-spacing: 1px;
      margin-bottom: 0.5rem;
    }

    .pcs-message {
      color: #c8c8e8;
      line-height: 1.6;
      margin-bottom: 0.75rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid #1e1e3a;
    }

    .pcs-notice {
      color: #9a9ab8;
      line-height: 1.6;
      margin-bottom: 0.75rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid #1e1e3a;
      font-size: 0.78rem;
    }

    .pcs-notice em {
      color: #818cf8;
      font-style: normal;
    }

    .pcs-footer {
      font-size: 0.68rem;
      color: #4a4a6a;
      letter-spacing: 0.5px;
    }
  `;
  document.head.appendChild(style);
})();

/* ============================================================
   7) INTEGRATION HOOK
   Wraps window.searchSovra with the pre-flight check.
   Safe to drop in before OR after searchSovra is defined —
   the hook fires on DOMContentLoaded and wraps whatever
   searchSovra resolves to at that point.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  // Wrap searchSovra with pre-flight gate
  const _originalSearchSovra = window.searchSovra;

  window.searchSovra = function () {
    const query = (document.getElementById("query")?.value || "").trim();

    const preflight = pcsPreFlight(query);

    if (preflight.blocked) {
      pcsRenderBlock();
      layoutDiagnosticBar({ blocked: true });
      return; // Hard stop — original searchSovra does not fire
    }

    // Pass — hand off to original runtime
    if (typeof _originalSearchSovra === "function") {
      _originalSearchSovra.apply(this, arguments);
    }
  };

  console.log("PCS pre-flight module loaded and active.");
});

/* ============================================================
   8) REGISTRY METADATA
   ============================================================ */

window.Sovra = window.Sovra || {};
window.Sovra.PCS = Object.freeze({
  id: "SOVRA_PCS.sys",
  version: "1.0",
  normalize: pcsNormalize,
  preflight: pcsPreFlight,
  analyticalExemptions: PCS_ANALYTICAL_EXEMPTIONS,
  blocklistLength: PCS_BLOCKLIST.length
});

/* ============================================================
   RAW DATA — RUN LOG (Raw Data gate)
   Shows the machinery of a search, not an interpretation of it:
   timing, the query as typed and as sent, every call made, the
   gates and modules that ran, Google's own metadata (allow-listed
   by the server), what was removed, and the versions in use.
   Observes only: nothing here changes a search or its results.
   Chassis: the Feb 10, 2026 server, which returned raw search data
   when raw=true but was never displayed.
   ============================================================ */
window.__sovraRun = null;

(function installSovraFetchLog() {
  if (window.__sovraFetchLogInstalled) return;
  window.__sovraFetchLogInstalled = true;

  const style = document.createElement("style");
  style.textContent = `
    .raw-panel { margin: 14px 0; padding: 10px 12px; border: 1px solid #444; background: #111; color: #ddd;
      font-family: ui-monospace, Consolas, monospace; font-size: 12px; line-height: 1.5; }
    .raw-panel summary { cursor: pointer; color: #d4a017; font-weight: 600; }
    .raw-panel h5 { margin: 10px 0 4px; color: #eee; font-size: 12px; text-transform: uppercase; letter-spacing: .04em; }
    .raw-panel table { border-collapse: collapse; width: 100%; }
    .raw-panel td { padding: 1px 8px 1px 0; vertical-align: top; }
    .raw-panel td:first-child { color: #999; white-space: nowrap; width: 1%; }
  `;
  document.head.appendChild(style);

  const origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const run = window.__sovraRun;
    let kind = null;
    if (url.includes("/api/search")) {
      let q = null;
      try { q = new URL(url, location.origin).searchParams.get("q"); } catch (_) {}
      kind = /[?&]raw=1\b/.test(url) ? "drift scan search"
           : (run && q === run.querySent) ? "main search"
           : "mainstream lane search";
    } else if (url.includes("/api/fetch-source")) {
      kind = "text fetch";
    }
    if (!run || !kind) return origFetch(input, init);

    const t = performance.now();
    const entry = { kind, ms: null, status: "pending" };
    run.calls.push(entry);
    try {
      const r = await origFetch(input, init);
      entry.status = r.status;
      return r;
    } catch (e) {
      entry.status = "failed";
      throw e;
    } finally {
      entry.ms = Math.round(performance.now() - t);
      if (run === window.__sovraRun) renderRawPanel();
    }
  };
})();

function renderRawPanel() {
  const run = window.__sovraRun;
  if (!run || !run.gates.rawData) return;
  const results = document.querySelector(".results-right");
  if (!results) return;

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const row = (k, v) => `<tr><td>${esc(k)}</td><td>${v}</td></tr>`;
  const ms = (v) => (v === null || v === undefined) ? "–" : `${v} ms`;

  let panel = document.getElementById("raw-panel");
  const wasOpen = panel ? panel.open : true;
  if (!panel) {
    panel = document.createElement("details");
    panel.id = "raw-panel";
    panel.className = "raw-panel";
  }
  results.appendChild(panel); // keep it last
  panel.open = wasOpen;

  const srv = run.server?.server || null;
  const g = run.server?.google || null;
  const done = run.calls.filter(c => c.ms !== null);
  const pending = run.calls.length - done.length;
  const sum = (kind) => done.filter(c => c.kind === kind).reduce((a, c) => a + c.ms, 0);
  const count = (kind) => run.calls.filter(c => c.kind === kind).length;
  const searches = run.calls.filter(c => c.kind.endsWith("search")).length;

  const gatesOn = Object.entries({
    "W-F": run.gates.welsingFuller, "Collapse / Contra": run.gates.contraCollapse,
    "Drift Core": run.gates.driftCore, "Zero-Sum": run.gates.zeroSum,
    "Raw Data": run.gates.rawData, "Sovra Speaks": run.gates.sovraSpeaks,
    "AI (2 programs)": run.gates.aiModel
  }).filter(([, v]) => v).map(([k]) => k);

  const modules = ["Search (Google, via search service)"];
  if (run.wfe) modules.push(`W-F rewrite v${esc(run.wfe.version)} (${esc(run.wfe.voice)}, ${esc(run.wfe.scope)}, ${run.wfe.swaps} swap${run.wfe.swaps === 1 ? "" : "s"})`);
  if (run.lanes.length > 1) modules.push("Two lanes (rephrase vs mainstream)");
  if (run.gates.welsingFuller) modules.push("9×9 scan");
  modules.push("Text fetcher (PTF): ZSE · Trifold · CDLM · PCA" + (run.gates.driftCore ? " · SDS drift lens · drift" : ""));
  if (run.gates.contraCollapse) modules.push("Collapse / Contra scoring · VDU");
  if (run.gates.driftCore) modules.push("Drift timeline · Lambda speciation lens");
  if (run.gates.zeroSum) modules.push("Zero-Sum display (from fetched text)");
  if (run.gates.sovraSpeaks) modules.push("Sovra Speaks (rule table" + (window.__sovraSpeaksLast ? ", rule " + esc(window.__sovraSpeaksLast.rule) : "") + ")");

  if (run.comparator) modules.push(`Comparator: ${run.comparator.read} read, ${run.comparator.unread} unreadable, ${run.comparator.passes} pass${run.comparator.passes === 1 ? "" : "es"}${run.comparator.answered ? "" : " · no answer, word score kept"}${run.wordScores ? ` · words alone: contradiction ${run.wordScores.contradiction}, collapse ${run.wordScores.collapse}` : ""}` + run.comparator.held.map((p) => `<br>· ${esc(p.kind)} (${p.feeds || "not scored"}, ${p.close.toFixed(2)}): “${esc(p.said.slice(0, 220))}” | “${esc(p.set.slice(0, 220))}”`).join(""));
  modules.push(run.aiCalls ? `AI (2 programs): asked ${run.aiCalls} time${run.aiCalls === 1 ? "" : "s"}` : "AI: not used");

  const callRows = run.calls.map((c, i) =>
    row(`#${i + 1} ${c.kind}`, `${esc(c.status)} · ${ms(c.ms)}`)).join("");

  const ptf = run.ptf
    ? (run.ptf.none ? `none admitted · ${esc(run.ptf.trail || "no candidates")}`
                    : `${esc(run.ptf.host)} · result #${run.ptf.rank} · ${esc(run.ptf.words)} words (modules)` +
                      (run.ptf.fullWords != null ? ` · ${esc(run.ptf.fullWords)} words (PCA, Zero-Sum)` : "") +
                      (run.ptf.furnitureWords ? ` · ${esc(run.ptf.furnitureWords)} furniture words removed` : "") +
                      `${run.ptf.trail ? " · path: " + esc(run.ptf.trail) : ""}`)
    : (pending ? "running…" : "–");

  panel.innerHTML = `
    <summary>RAW · run log${pending ? " · " + pending + " call(s) still running" : ""}</summary>
    <h5>Timing</h5>
    <table>
      ${row("started", esc(run.startedAt))}
      ${row("main response at", ms(run.responseMs))}
      ${row("results drawn at", ms(run.firstPaintMs))}
      ${row("server total", ms(srv?.totalMs))}
      ${row("server ↔ Google round trip", ms(srv?.upstreamMs))}
      ${row("search service time", g?.serviceTimeSec != null ? esc(g.serviceTimeSec) + " s" : "–")}
      ${row("Google's own time", g?.googleTimeSec != null ? esc(g.googleTimeSec) + " s" : "–")}
      ${row("text fetching", ms(sum("text fetch") || null))}
    </table>
    <h5>Query</h5>
    <table>
      ${row("as typed", esc(run.queryTyped))}
      ${row("as sent", esc(run.querySent))}
      ${row("lanes", esc(run.lanes.join(" + ")))}
      ${run.wfe && run.wfe.flagged && run.wfe.flagged.length ? row("left as typed (no source)", esc(run.wfe.flagged.join(", "))) : ""}
    </table>
    <h5>Calls</h5>
    <table>
      ${row("searches used", `${searches} (main ${count("main search")} · mainstream lane ${count("mainstream lane search")} · drift scan ${count("drift scan search")})`)}
      ${row("text fetches", String(count("text fetch")))}
      ${callRows}
    </table>
    <h5>Gates and modules</h5>
    <table>
      ${row("gates on", esc(gatesOn.join(", ") || "none"))}
      ${row("modules run", modules.join("<br>"))}
    </table>
    <h5>Google's side</h5>
    <table>
      ${row("total results reported", esc(g?.totalResults ?? "–"))}
      ${row("query Google displayed", esc(g?.queryDisplayed ?? "–"))}
      ${row("results state", esc(g?.resultsState ?? "–"))}
      ${row("search id", esc(g?.searchId ?? "–"))}
      ${row("created", esc(g?.createdAt ?? "–"))}
    </table>
    <h5>What was removed</h5>
    <table>
      ${row("Google returned / kept", srv ? `${srv.returnedByGoogle} / ${srv.kept}` : "–")}
      ${row("set aside", run.setAside ? `${run.setAside.dropped} of ${run.setAside.total} (not measured, listed on the page)` : "not run")}
      ${row("unchecked", run.setAside ? `${run.setAside.unchecked} of ${run.setAside.total} (page could not be read, not measured, listed on the page)` : "not run")}
      ${row("excluded hosts", esc((run.excluded || []).join(", ") || "none"))}
      ${row("text fetcher", ptf)}
    </table>
    <h5>Versions</h5>
    <table>
      ${row("runtime", "Sovra-FCL-MHCE v3.0 · raw run log 1.0")}
      ${row("W-F rewrite", run.wfe ? "v" + esc(run.wfe.version) : "not used")}
    </table>
  `;
}

window.searchSovra = async function () {
  const results = document.querySelector(".results-right");
  try {
    let query = (document.getElementById("query")?.value || "").trim();
    const compareRaw = document.getElementById("rawData")?.checked || false;

    if (!results) return;
    if (!query) {
      layoutDiagnosticBar({ blocked: true });
      results.innerText = "Sovra requires a query to proceed.";
      return;
    }

    // Raw Data run log: one record per search (observes only).
    window.__sovraRun = {
      t0: performance.now(), startedAt: new Date().toISOString(),
      queryTyped: query, querySent: query, lanes: ["as typed"], calls: [],
      gates: {
        welsingFuller: SOVRA_GATES.welsingFuller(), contraCollapse: SOVRA_GATES.contraCollapse(),
        driftCore: SOVRA_GATES.driftCore(), zeroSum: SOVRA_GATES.zeroSum(),
        rawData: SOVRA_GATES.rawData(), sovraSpeaks: !!document.getElementById("sovraSpeaks")?.checked,
        aiModel: SOVRA_GATES.aiModel()
      },
      aiCalls: 0,
      wfe: null, server: null, excluded: [], resultCount: null, ptf: null,
      responseMs: null, firstPaintMs: null
    };
    const __run = window.__sovraRun;
    layoutDiagnosticBar();
    clearDriftPanels();
    let wfeMeta = null;
    if (SOVRA_GATES.welsingFuller()) {
      const rewritten = applyWFEQueryRewrite(query);
      query = rewritten.rewrittenQuery;
      wfeMeta = rewritten.meta;
    }

    // Local, non-authoritative memory (for UI continuity only)
    sovraMemory.push({
      query,
      timestamp: new Date().toISOString(),
      domains: [],
      biasFlags: [],
      powerTags: [],
      syntaxFlags: []
    });

    // One-way telemetry (public → core)
    SovraSyncTrigger.send({
      kind: "QUERY",
      query,
      raw: compareRaw,
      ts: new Date().toISOString()
    });

    // Zero-Sum scans the fetched result text (PTF Module 1), not the query,
    // so the server-side query scan stays off.
    const zeroSumOn = "0";
    const wfeOn = SOVRA_GATES.welsingFuller() ? "1" : "0";
    const collapseContraOn = SOVRA_GATES.contraCollapse() ? "1" : "0";

    const endpoint =
      `/api/search` +
      `?q=${encodeURIComponent(query)}` +
      `&raw=${compareRaw}` +
      `&zse=${zeroSumOn}` +
      `&wfe=${wfeOn}` +
      `&contra=${collapseContraOn}`;

    __run.querySent = query;
    __run.wfe = wfeMeta ? { version: wfeMeta.version, voice: wfeMeta.voice, scope: wfeMeta.scope,
      swaps: (wfeMeta.swaps || []).length, flagged: wfeMeta.flagged || [] } : null;
    if (wfeMeta && wfeMeta.scope !== "pass-through") __run.lanes = ["W-F rephrase", "mainstream (as typed)"];

    // W-F two lanes: when the gate rephrased the query, also run the
    // question as typed (mainstream lane) so results only the rephrase
    // surfaces can be marked. One extra search, only when rephrased.
    const wfeMainstreamP = (wfeMeta && wfeMeta.scope !== "pass-through")
      ? (() => {
          const laneUrl = `/api/search?q=${encodeURIComponent(wfeMeta.originalQuery)}&raw=false&zse=0&wfe=0&contra=0`;
          // Same 8 s server limit as the main search: retry once on timeout.
          return fetch(laneUrl).then(r => r.json())
            .then(d => (d && d.timeout) ? fetch(laneUrl).then(r => r.json()) : d)
            .catch(() => null);
        })()
      : Promise.resolve(null);

    const fetchMain = async () => {
      const response = await fetch(endpoint);
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        const text = await response.text();
        throw new Error("Upstream returned non-JSON: " + text.slice(0, 120));
      }
      return response.json();
    };

    // W-F timeout fix (2026-11-26): the server stops waiting for Google after
    // 8 s and returns an empty list marked timeout:true. A new, uncached query
    // (a fresh W-F rephrase is the usual case) can take longer than that. The
    // search service normally finishes the search anyway, so one retry is
    // usually answered from its cache. Retry once; if it still times out, the
    // page says so instead of "No results found".
    let data = await fetchMain();
    if (data && data.timeout) {
      __run.retried = true;
      data = await fetchMain();
    }
    __run.timedOut = !!(data && data.timeout);

    // Mainstream lane links, normalised (host without www + path) for comparison.
    const wfeNorm = (u) => {
      try { const x = new URL(u); return (x.hostname.replace(/^www\./, "") + x.pathname.replace(/\/$/, "")).toLowerCase(); }
      catch (_) { return String(u || "").toLowerCase(); }
    };
    const wfeMainstreamData = await wfeMainstreamP;
    const wfeMainstreamLinks = (wfeMainstreamData && Array.isArray(wfeMainstreamData.organic_results))
      ? new Set(wfeMainstreamData.organic_results.map(r => wfeNorm(r.link)))
      : null;

    // Raw Data run log: server metadata (allow-listed) and timing.
    __run.server = data.raw || null;
    __run.excluded = data.excluded || [];
    __run.resultCount = Array.isArray(data.organic_results) ? data.organic_results.length : 0;
    __run.responseMs = Math.round(performance.now() - __run.t0);
    setTimeout(() => { __run.firstPaintMs = Math.round(performance.now() - __run.t0); renderRawPanel(); }, 0);

/* --------------------------------
   Temporal Drift Timeline (LEFT COLUMN)
   -------------------------------- */
if (SOVRA_GATES.driftCore() && window.Sovra?.DriftScanner?.create) {
  try {
    const scanner = window.Sovra.DriftScanner.create({
      trifoldProtocol: TrifoldMirrorProtocol,
      recursionDelayMs: 220,
      maxDocs: 24,
      emitEventName: "drift:timeline"
    });

    // When WFE is active, anchor the drift scan to its functional vocabulary
    // so the temporal timeline reflects how those structural terms shift over time
    const wfeAnchorTerms = SOVRA_GATES.welsingFuller() && wfeMeta
      ? [
          "power systems", "dominance maintenance", "structural control",
          "resource allocation", "population management",
          "structural racism", "systemic inequality", "institutional power",
          "racial hierarchy", "policy outcomes"
        ]
      : [];

    const driftPayload = await scanner.scan({
      query,
      domain: wfeMeta ? "Welsing-Fuller" : "UNSPECIFIED",
      anchorTerms: wfeAnchorTerms
    });

    // A newer search may have started while this scan was running.
    if (__run === window.__sovraRun) {
      renderDriftTimeline(driftPayload);
      try { runLambdaLens(driftPayload); } catch (_) { /* lens fail is silent */ }
    }
  } catch (_) {
    // Silent fail — public runtime must not surface scanner errors
  }
}

// Render Zero-Sum block once per query
// Zero-Sum block is rendered by the primary-source pipeline (PTF) from the
// fetched text of the returned result — see runPTFPipeline().

// Each search starts with no Drift Core panels, so nothing from an earlier
// search stays on screen. The lens, timeline and Lambda row draw themselves again.
function clearDriftPanels() {
  document.getElementById("drift-timeline-panel")?.classList.add("hidden");
  document.getElementById("sds-drift-lens-block")?.remove();
  document.getElementById("lambda-lens-row")?.remove();
  for (const id of ["drift-era-row", "drift-shift-row", "drift-query-echo"]) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = "";
  }
}

function renderDriftTimeline(payload) {
  if (!payload || !payload.ok || payload.kind !== "DRIFT_TIMELINE") return;

  const panel = document.getElementById("drift-timeline-panel");
  const eraRow = document.getElementById("drift-era-row");
  const shiftRow = document.getElementById("drift-shift-row");
  const queryEcho = document.getElementById("drift-query-echo");

  if (!panel || !eraRow || !shiftRow) return;

  panel.classList.remove("hidden");
  if (queryEcho) queryEcho.textContent = payload.query;

  const activeTiers = (payload.timeline || []).filter(t => (t.docCount || 0) > 0);

  eraRow.innerHTML = activeTiers.length
    ? activeTiers.map(t => {
        const span = t.yearSpan ? `${t.yearSpan.min}–${t.yearSpan.max}` : "—";
        const terms = (t.topCooccurringTerms || [])
          .slice(0, 5)
          .map(x => `<span class="drift-term">${escapeHtml(x.term)}</span>`)
          .join("");
        const trifoldFlags = [
          t.trifoldRates.rigidity > 0 ? `<span class="trifold-flag trifold-r">R</span>` : "",
          t.trifoldRates.constraint > 0 ? `<span class="trifold-flag trifold-c">C</span>` : "",
          t.trifoldRates.inspiration > 0 ? `<span class="trifold-flag trifold-i">I</span>` : ""
        ].join("");
        return `
          <div class="drift-era-block">
            <div class="drift-era-label">${escapeHtml(t.eraLabel)}</div>
            <div class="drift-era-meta">${span} · ${t.docCount} doc${t.docCount !== 1 ? "s" : ""}</div>
            <div class="drift-era-terms">${terms || "<span class=\'drift-no-terms\'>—</span>"}</div>
            ${trifoldFlags ? `<div class="drift-trifold-flags">${trifoldFlags}</div>` : ""}
          </div>`;
      }).join("")
    : `<div class="empty">No dated artifacts surfaced.</div>`;

  const activeShifts = (payload.shifts || []).filter(s =>
    s.docCountDelta !== 0 ||
    Math.abs(s.rigidityDelta) > 0.1 ||
    Math.abs(s.constraintDelta) > 0.1
  );

  // Arrow points toward the period with more documents (quantity indicator only)
  const docArrow = (delta) => {
    if (delta > 0) return "→"; // later period has more — arrow points right
    if (delta < 0) return "←"; // earlier period had more — arrow points left
    return null;               // no change — handled separately
  };

  shiftRow.innerHTML = activeShifts.length
    ? activeShifts.map(s => {
        const arrow = docArrow(s.docCountDelta);
        const docSpan = arrow
          ? `<span class="drift-shift-arrow">${arrow}</span>
             <span class="drift-shift-delta ${s.docCountDelta >= 0 ? "pos" : "neg"}">
               docs ${s.docCountDelta >= 0 ? "+" : ""}${s.docCountDelta}
             </span>`
          : `<span class="drift-shift-flat">docs unchanged</span>`;

        return `
        <div class="drift-shift-block">
          <span class="drift-shift-span">${escapeHtml(s.from)} · ${escapeHtml(s.to)}</span>
          ${docSpan}
          ${Math.abs(s.rigidityDelta) > 0.1
            ? `<span class="drift-shift-flag">rigidity Δ${Math.abs(s.rigidityDelta).toFixed(2)}</span>` : ""}
          ${Math.abs(s.constraintDelta) > 0.1
            ? `<span class="drift-shift-flag">constraint Δ${Math.abs(s.constraintDelta).toFixed(2)}</span>` : ""}
        </div>`;
      })
      .join("")
    : "";
}

results.innerHTML = `<div class="section-label">Search results</div>`;

// W-F gate: show every swap with its source, above the results.
if (wfeMeta) {
  let wfeLaneNote = "";
  if (wfeMainstreamLinks) {
    const wfeAll = Array.isArray(data.organic_results) ? data.organic_results : [];
    const wfeFresh = wfeAll.filter(r => !wfeMainstreamLinks.has(wfeNorm(r.link))).length;
    wfeLaneNote = `<div class="wfe-swaps"><div class="wfe-line">Two lanes: ${wfeFresh} of ${wfeAll.length} results surfaced only by the rephrase (marked W-F below). The other ${wfeAll.length - wfeFresh} also appear in the mainstream search for the question as typed.</div></div>`;
  } else if (wfeMeta.scope !== "pass-through") {
    wfeLaneNote = `<div class="wfe-swaps"><div class="wfe-line">Mainstream lane unavailable this time; results not compared.</div></div>`;
  }
  results.innerHTML += renderWFESwaps(wfeMeta) + wfeLaneNote;
}

const list = Array.isArray(data.organic_results) ? data.organic_results : [];
if (!list.length) {
  toggleSemanticIndicators(false);
  results.innerHTML += data.timeout
    ? `<div class="empty">Google did not answer within 8 seconds (asked twice). This is not an empty result. Search again; the answer is usually ready by then.</div>`
    : `<div class="empty">No results found.</div>`;
  SovraSyncTrigger.send({ kind: "NO_RESULTS", query });
  return;
}

// Set-aside check. Runs the same way whichever measuring gate is on; with no
// measuring gate on, the page is left as it was.
const measuring = SOVRA_GATES.welsingFuller() || SOVRA_GATES.contraCollapse() || SOVRA_GATES.zeroSum()
  || SOVRA_GATES.driftCore() || SOVRA_GATES.sovraSpeaks();
const contextStart = performance.now();
const contextMarks = measuring ? await markContext(list) : list.map(() => ({ keep: true, by: "not run" }));
const isMeasured = (i) => contextMarks[i].keep;
const measured = list.filter((_, i) => isMeasured(i));
const aiChecked = measuring && aiGateOn();
if (aiGateOn() && !measuring) {
  const n = document.createElement("div");
  n.className = "wfe-swaps"; n.id = "ai-alone-note";
  n.innerHTML = `<div class="wfe-line">AI is on, but no gate that uses it is on. Turn on Collapse / Contra for the Comparator.</div>`;
  results.appendChild(n);
}
__run.setAside = !aiChecked ? null : {
  total: list.length, dropped: contextMarks.filter((m) => !m.keep && !m.unchecked).length,
  unchecked: contextMarks.filter((m) => m.unchecked).length,
  noAnswer: contextMarks.filter((m) => m.by === "not checked").length,
  savedByPage: contextMarks.filter((m) => m.by === "page" && m.keep).length,
  ms: Math.round(performance.now() - contextStart),
  results: list.map((r, i) => ({ title: r.title, snippet: r.snippet, link: r.link, ...contextMarks[i] }))
};
let setAsideBox = null, uncheckedBox = null;
if (aiChecked) {
  const s = __run.setAside, note = document.createElement("div");
  note.className = "wfe-swaps";
  note.id = "set-aside-note";
  note.innerHTML = `<div class="wfe-line">${contextMarks.some((m) => m.by !== "word") ? "AI-assisted check." : "AI not needed here: every result already names race or racism."} Set aside: ${s.dropped} of ${s.total} results.${s.dropped ? " No race or racism context found in their title, excerpt or full page, so no gate measures them. They are listed at the end." : ""}${s.savedByPage ? ` Kept after reading the full page: ${s.savedByPage}.` : ""}${s.unchecked ? ` Unchecked: ${s.unchecked}. Nothing in the title or excerpt shows race or racism context, and the full page could not be read, so ${s.unchecked === 1 ? "it is" : "they are"} listed at the end and not measured.` : ""}${s.noAnswer ? ` The meaning check did not answer for ${s.noAnswer}, so ${s.noAnswer === 1 ? "it was" : "they were"} kept.` : ""}</div>`;
  results.appendChild(note);
  if (s.unchecked) {
    uncheckedBox = document.createElement("details");
    uncheckedBox.id = "unchecked-box";
    uncheckedBox.innerHTML = `<summary>Unchecked (${s.unchecked}): page could not be read, not measured, open to check</summary>`;
  }
  if (s.dropped) {
    setAsideBox = document.createElement("details");
    setAsideBox.id = "set-aside-box";
    setAsideBox.innerHTML = `<summary>Set aside (${s.dropped}): not measured, open to check</summary>`;
  }
}

const narrativeText = measured
  .map(r => `${r.title || ""} ${r.snippet || ""} ${r.full_text || ""}`)
  .join("\n");

const diagnostics = {
  zse: runZSEStandalone(narrativeText),
  trifold: TrifoldMirrorProtocol.evaluateClaim(narrativeText).diagnostics,
  enginesFired: {
    zse: SOVRA_GATES.zeroSum(),
    contra: SOVRA_GATES.contraCollapse(),
    drift: SOVRA_GATES.driftCore(),
    welsing: SOVRA_GATES.welsingFuller()
    // Sovra Speaks is not listed: it reads the scores, so it must not raise them.
  }
};

// 1) 9×9 placement (DESCRIPTIVE ONLY)
// Restores the V2 binding. STEP 5 of the April 2026 patch wrote this as
// Sovra.Topology9x9.bindTo9x9V2(...), but that property was never added to the
// frozen Topology9x9 export, which carries only V1's `ref` and `bind`.
// bindTo9x9V2 is a top-level function — call it directly.
// Self-gated at its first statement: returns null silently when W-F is off.
const placedQuestion = SOVRA_GATES.welsingFuller() ? await placeWithBackup(__run.queryTyped) : null;
__run.placement = placedQuestion ? { areas: placedQuestion.areas, foundBy: placedQuestion.foundBy } : null;
bindTo9x9V2({
  placedQuestion,
  question: __run.queryTyped,   // the question as typed, before the W-F rephrase
  text:    narrativeText,
  zse:     diagnostics.zse,
  cdlm:    traverseCDLM9x9(narrativeText),
  trifold: diagnostics.trifold,
  gates:   diagnostics.enginesFired
});

// Comparator: on with the AI switch, reports only through Collapse / Contra.
// It works after the results are drawn; the score shows "…" until it answers.
let scores = synthesizeCDLMScores(diagnostics);
emitCDLMScores(scores);
const comparatorOn = aiGateOn() && SOVRA_GATES.contraCollapse() && measured.length > 0;
const comparatorSpot = document.createElement("div");
if (comparatorOn) results.appendChild(comparatorSpot);
const showScores = (s) => {
  emitCDLMScores(s);
  emitCenterPanel();
  const strip = document.querySelector(".card-score-strip");
  if (strip) [[1, `${s.collapse}/10`], [3, `${s.contradiction}/10`], [5, `${s.zeroSum}/3`]].forEach(([k, v]) => {
    const el = strip.querySelector(`.card-score-item:nth-child(${k}) .card-score-val`);
    if (el) el.textContent = v;
  });
};
const comparing = comparatorOn ? comparatorForSearch(measured, __run).catch(() => null).then((r) => {
  if (__run !== window.__sovraRun) return null;
  if (r) {
    __run.wordScores = scores;   // what the words alone scored, for the raw log
    diagnostics.comparator = r;
    scores = synthesizeCDLMScores(diagnostics);
    const line = comparatorLine(r);
    if (line) { comparatorSpot.className = "wfe-swaps"; comparatorSpot.id = "comparator-line"; comparatorSpot.innerHTML = line; }
  }
  showScores(scores);
  renderRawPanel();
  return r;
}) : Promise.resolve(null);

// Emit combined payload for center panel (Quad Core Field Summary)
function emitCenterPanel() {
  const tokens = narrativeText.trim().split(/\s+/).filter(Boolean);
  const lines = narrativeText.split('\n');
  const nonEmpty = lines.filter(l => l.trim().length > 0);
  const avgLineLen = nonEmpty.length
    ? Math.round(nonEmpty.join("").length / nonEmpty.length) : 0;
  const massHint = Math.min(1, tokens.length / 2000);
  const densityHint = Math.min(1, avgLineLen / 120);
  window.dispatchEvent(new CustomEvent("sovra:center-panel", {
    detail: {
      field: { massHint, densityHint, deltaPresent: false },
      scores: {
        collapse:     scores.collapse,
        contradiction: scores.contradiction,
        zeroSum:      scores.zeroSum
      },
      gates: {
        rawData:        SOVRA_GATES.rawData(),
        driftCore:      SOVRA_GATES.driftCore(),
        contraCollapse: SOVRA_GATES.contraCollapse(),
        zeroSum:        SOVRA_GATES.zeroSum(),
        welsingFuller:  SOVRA_GATES.welsingFuller(),
        sovraSpeaks:    SOVRA_GATES.sovraSpeaks()
      }
    }
  }));
}
emitCenterPanel();
if (comparatorOn) ["score-collapse", "score-contradiction"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = "…"; });

// Sovra Speaks picks its line from the scores Collapse / Contra shows when it
// is on, whether or not that gate is on. Same search, same line. Only the
// voice reads this copy; the displayed scores are not touched.
const voiceDiagnostics = {
  ...diagnostics,
  enginesFired: { ...diagnostics.enginesFired, contra: true }
};
__run.voiceScores = synthesizeCDLMScores(voiceDiagnostics);
     // Dispatch field density to diagnostic bar center column
(function emitFieldDensity() {
  const zseData = runZSEStandalone(narrativeText);
  const tokens = narrativeText.trim().split(/\s+/).filter(Boolean);
  const lines = narrativeText.split(/\n/);
  const nonEmpty = lines.filter(l => l.trim().length > 0);
  const avgLineLen = nonEmpty.length
    ? Math.round(nonEmpty.join("").length / nonEmpty.length)
    : 0;

  const mass = Math.min(1, (zseData?.tokenCount || tokens.length) / 2000);
  const packing = Math.min(1, avgLineLen / 120);
  const flow = false; // Delta history not yet active

  window.dispatchEvent(
    new CustomEvent("sovra:field-density", {
      detail: { mass, packing, flow }
    })
  );

// Unhide diagnostic panel
  if (SOVRA_GATES.contraCollapse()) {
    const panel = document.getElementById("diagnostic-panel");
    if (panel) panel.classList.remove("hidden");
  }
})();

// Register active gate states in diagnostic bar
toggleSemanticIndicators();

     // FIX 1: VDU block only renders when Contra/Collapse gate is active
if (SOVRA_GATES.contraCollapse()) {
  const vduBlock = VDU.run(measured, {
    cdlm: scores?.cdlm,
    contra: scores?.isContradictionArtifact === true
  });
  if (vduBlock) results.appendChild(vduBlock);
}

list.forEach((r, i) => {
  // --- CDLM traversal (non-force, per-object) ---
  if (isMeasured(i)) {
    const traversal = emitTraversalEvent(r, data.query_token || "pass-0");

    // Forward + lateral observation (read-only)
    const gridObservations = traverseCDLM(traversal.text, "public_runtime");
    accumulateGridObservations(gridObservations, traversal.passId);

    // One-way telemetry (optional, NFIE-safe)
    SovraSyncTrigger.send({
      kind: "CDLM_TRAVERSAL",
      traversal,
      grid: gridObservations
    });
  }

  const card = document.createElement("article");
  card.className = "sovra-card";

  const provId = `prov-${i + 1}`;
  const titleId = `card-title-${i + 1}`;
  const hash = r.hash || ("0x" + String(r.link || "").slice(-6));

  let host = "unknown";
  try {
    host = r.link ? new URL(r.link).hostname : "unknown";
  } catch (_) {
    host = "unknown";
  }

  const excerptText =
    r.full_text ||
    r.rich_snippet ||
    r.snippet ||
    "";

  card.innerHTML = `
    <header class="card-head">
      <h3 id="${titleId}" class="card-title">${escapeHtml(r.title)}</h3>
      <div class="card-meta">
        <time class="card-ts" datetime="${new Date().toISOString()}">${new Date().toISOString()}</time>
        <button class="hash-btn" aria-label="Copy canonical hash" data-hash="${escapeAttr(hash)}">
          ${escapeHtml(hash.slice(0, 6))}…
        </button>
      </div>
    </header>

    <section class="card-body">
      <div class="source-id">Source — ${escapeHtml(host)}</div>
      ${wfeMainstreamLinks && !wfeMainstreamLinks.has(wfeNorm(r.link)) ? '<div class="wfe-new" style="color:#d4a017;font-size:0.85em;">W-F: surfaced only by the rephrase — not in the mainstream results</div>' : ''}
      ${Array.isArray(r.predicate) ? r.predicate
        .filter(p => CONTEXT_FRAME_VISIBILITY[p.engine] !== false)
        .map(p => `
          <div class="predicate-context" data-engine="${escapeAttr(p.engine)}">
            <strong>${escapeHtml(p.engine)} Context</strong>
            <p>${escapeHtml(p.explanation)}</p>
          </div>
        `).join("") : ""}

      <pre class="raw-excerpt" tabindex="0">${escapeHtml(excerptText)}</pre>

    ${r === measured[0] && SOVRA_GATES.contraCollapse() ? `
    <div class="card-score-strip">
      <span class="card-score-item">
        <span class="card-score-label">Collapse</span>
        <span class="card-score-val">${scores.collapse ?? "–"}/10</span>
      </span>
      <span class="card-score-sep">·</span>
      <span class="card-score-item">
        <span class="card-score-label">Contradiction</span>
        <span class="card-score-val">${scores.contradiction ?? "–"}/10</span>
      </span>
      <span class="card-score-sep">·</span>
      <span class="card-score-item">
        <span class="card-score-label">Zero-Sum</span>
        <span class="card-score-val">${scores.zeroSum ?? "–"}/3</span>
      </span>
    </div>` : ""}

    <footer class="card-foot">
      <div class="mirrors">
        Mirrors: <span class="mirrors-count">${escapeHtml(String(r.mirrors || 0))}</span>
      </div>
      <div class="tamper-flag" aria-live="polite" role="status">OK</div>
      <button class="expand-provenance" aria-expanded="false" aria-controls="${provId}">
        Provenance
      </button>
    </footer>

    <div id="${provId}" class="provenance-panel" hidden>
      <pre class="signed-manifest">${escapeHtml(
        JSON.stringify({
          query_token: data.query_token || "",
          retrieval_predicate: r.predicate || "",
          signature: r.signature || ""
        })
      )}</pre>
      <details>
        <summary>Retrieval predicate</summary>
        <code>${escapeHtml(r.predicate || "predicate: unknown")}</code>
      </details>
      <a class="card-link" href="${escapeAttr(r.link)}" target="_blank" rel="noopener">
        View Source
      </a>
    </div>
  `;

  (isMeasured(i) ? results : contextMarks[i].unchecked ? uncheckedBox : setAsideBox).appendChild(card);
});
if (uncheckedBox) results.appendChild(uncheckedBox);
if (setAsideBox) results.appendChild(setAsideBox);

// FIX 2: Removed provPanel.prepend(vduBlock) — caused vduBlock to render twice
// vduBlock is now appended once above, inside the contraCollapse gate check

// Optional comparator (descriptive)
if (measured.length >= 2) {
  const comparison = compareNarratives(measured[0], measured[1]);
  SovraSyncTrigger.send({ kind: "COMPARISON", query, comparison });
}

// Optional drift log (pure telemetry)
Sovra.drift.logVector([list.length, Number(list[0]?.confidence || 0)], {
  domain: "retrieval",
  source: "public_search"
});

/* ============================================================
   F.I.D.A.R.C.H. PRIMARY SOURCE PIPELINE — Step 1
   Fetches the first ADMISSIBLE result and pushes it through all
   active modules. Walks down the result list (up to
   PTF_MAX_ATTEMPTS fetches) when a source refuses the fetch, and
   skips hosts on PTF_SKIP_HOSTS without fetching them.
   Results stored on list[0]._ptf (and on the source's own entry)
   for card render + Sovra Speaks.
   Score reinforcement (step 2) reads from list[0]._ptf.
   NFIE compliant — each module observes and reports only.
   Every skipped or refused source is reported, never hidden.
   ============================================================ */
(async function runPTFPipeline() {
  if (!list[0]?.link) return;
  if (window.Sovra.PublicTextFetcher.mode !== "live") return;

  // Hosts known to refuse automated fetches. Matched as a substring of the
  // hostname, so "amazon." covers amazon.com, amazon.co.uk, amazon.com.au, etc.
  const PTF_SKIP_HOSTS = ["amazon."];
  const PTF_MAX_ATTEMPTS = 3;

  const hostOf = (link) => {
    try { return new URL(link).hostname; } catch (_) { return ""; }
  };

  const ptfPanel = document.getElementById("ptf-panel");
  const attempts = []; // { host, status } — shown to the user, in order

  let firstResult = null; // the result actually scanned (name kept for downstream code)
  let ptfIndex = -1;
  let fetched = null;

  try {
    for (let i = 0; i < list.length && attempts.filter(a => a.status !== "skipped").length < PTF_MAX_ATTEMPTS; i++) {
      const candidate = list[i];
      if (!candidate?.link || !isMeasured(i)) continue;
      const host = hostOf(candidate.link);

      if (PTF_SKIP_HOSTS.some(h => host.includes(h))) {
        attempts.push({ host, status: "skipped" });
        continue;
      }

      const res = await window.Sovra.PublicTextFetcher.fetch(candidate.link);
      if (res.ok) {
        attempts.push({ host, status: "ok" });
        firstResult = candidate;
        ptfIndex = i;
        fetched = res;
        break;
      }

      attempts.push({ host, status: res.error || "refused" });
      SovraSyncTrigger.send({
        kind: "PTF_SKIP",
        url: candidate.link,
        reason: res.error
      });
    }

    const attemptTrail = attempts
      .map(a => `${a.host} (${a.status === "ok" ? "admitted" : a.status})`)
      .join(" → ");

    if (!fetched) {
      // Surface fetch status to user — structural observation, not error message
      if (ptfPanel) {
        ptfPanel.innerHTML = `
          <div class="ptf-header">&#10214;PTF&#10215; PRIMARY SOURCE · none admitted</div>
          <div class="ptf-summ-signal">
            No result admissible to PTF pipeline · ${attemptTrail || "no candidates"}
            · Analysis based on search excerpts only.
          </div>
        `;
        ptfPanel.classList.remove("hidden");
      }
      if (SOVRA_GATES.zeroSum()) renderZSEStandalone(null, { none: true, trail: attemptTrail });
      if (window.__sovraRun) { window.__sovraRun.ptf = { none: true, trail: attemptTrail }; renderRawPanel(); }
      return;
    }

    // Success: replace any stale message from a previous search and show
    // which source was scanned and what was passed over to reach it.
    if (ptfPanel) {
      ptfPanel.innerHTML = `
        <div class="ptf-header">&#10214;PTF&#10215; PRIMARY SOURCE · ${fetched.host} · result #${ptfIndex + 1}</div>
        ${ptfIndex > 0 || attempts.length > 1 ? `
        <div class="ptf-summ-signal">Source path · ${attemptTrail}</div>` : ""}
      `;
      ptfPanel.classList.remove("hidden");
    }

    const ptfText = fetched.text;
    // FIX 7 (26 NOV 2026, Samuel): the two counting detectors read the WHOLE
    // extracted article, not the 2,000-word slice, so nothing past the cap is
    // missed (a hit) or wrongly counted absent (an omission). Counting words
    // is cheap. The heavier modules keep the slice.
    const ptfFullText = fetched.fullText || ptfText;
    const ptfFullWords = ptfFullText.trim().split(/\s+/).filter(Boolean).length;

    // --- Module 1: ZSE — zero-sum economic markers ---
    const ptfZSE = runZSEStandalone(ptfFullText);

    // --- Module 2: Trifold — rigidity / constraint / inspiration ---
    const ptfTrifold = TrifoldMirrorProtocol.evaluateClaim(ptfText).diagnostics;

    // --- Module 3: CDLM — density / packing ---
    const ptfCDLM = window.Sovra.AnalysisSuite.CDLM(ptfText);

    // --- Module 4: Synthesize scores (raw, not yet reinforced) ---
    const compared = await comparing;
    if (__run !== window.__sovraRun) return;
    const ptfScores = synthesizeCDLMScores({
      // Pages were already compared, so this page's single words add nothing to Contradiction.
      comparator: compared ? { count: 0, collapseCount: 0 } : undefined,
      zse: ptfZSE,
      trifold: ptfTrifold,
      enginesFired: diagnostics.enginesFired,
      querySignal: ptfZSE?.tokenCount || 0
    });

    // --- Module 4b: PCA — measure what should have appeared but didn't ---
    // FIX 7: whole article, not the slice.
    const ptfPCA = window.Sovra.PCA.measure(ptfFullText, query);

    // --- Module 4c: SDS Drift Lens — verbiage drift on primary source ---
    // Same text, same moment, same pipe as all other scanners.
    // No tab API. No browser extension. No external fetch.
    // Gate-controlled: only runs when Drift Core checkbox is active.
    const sdsDriftResult = window.Sovra?.SDSDriftAdapter?.run({
      text:      ptfText,
      query:     query,
      url:       firstResult.link,
      host:      fetched.host,
      wordCount: fetched.wordCount
    }) || null;

    if (sdsDriftResult?.ok) {
      window.Sovra._lastSDSResult = sdsDriftResult.sds;
    }

    // --- Module 5: Drift — push fetched text through drift lens ---
    let ptfDrift = null;
    if (SOVRA_GATES.driftCore() && window.Sovra?.DriftScanner?.create) {
      try {
        const ptfScanner = window.Sovra.DriftScanner.create({
          trifoldProtocol: TrifoldMirrorProtocol,
          recursionDelayMs: 0,
          maxDocs: 1,
          emitEventName: "drift:ptf"
        });
        ptfDrift = await ptfScanner.scan({
          query,
          domain: fetched.host,
          anchorTerms: ptfZSE?.matches?.map(m => m.term) || []
        });
      } catch (_) { /* drift fail is silent */ }
    }

    // --- Assemble PTF record — attached to list[0] for card render ---
    const ptfRecord = Object.freeze({
      ok: true,
      host: fetched.host,
      wordCount: fetched.wordCount,
      zse: ptfZSE,
      trifold: ptfTrifold,
      cdlm: ptfCDLM,
      scores: ptfScores,
      drift: ptfDrift,
      // Summation fields for provenance panel display
      zseMatchCount: ptfZSE?.matches?.length || 0,
      trifoldFlags: [
        ptfTrifold?.rigidity  ? "Rigidity"    : null,
        ptfTrifold?.constraint ? "Constraint"  : null,
        ptfTrifold?.inspiration ? "Inspiration" : null
      ].filter(Boolean),
      pca: ptfPCA,
      covertSignal: ptfPCA.covertSignal,
      overtSignal:  ptfPCA.overtSignal,
      attenuation:  ptfPCA.attenuation,
      omissions:    ptfPCA.omissions
    });

    // Attach to first result for card render to consume
    list[0]._ptf = ptfRecord;
    if (ptfIndex > 0) list[ptfIndex]._ptf = ptfRecord;

    // Zero-Sum gate: show the zero-sum scan of the fetched source text.
    if (SOVRA_GATES.zeroSum()) {
      renderZSEStandalone(ptfZSE, { host: fetched.host, rank: ptfIndex + 1, words: ptfFullWords });
    }
    if (window.__sovraRun) {
      window.__sovraRun.ptf = { host: fetched.host, rank: ptfIndex + 1, words: fetched.wordCount, trail: attemptTrail,
        fullWords: ptfFullWords, furnitureWords: fetched.extraction?.furnitureWords || 0 };
      renderRawPanel();
    }

    // Inject PTF summation into first card's provenance panel
    // Always the first card (the one with the score strip), as in the October build.
    // The header names the page that was scanned when it is a different result.
    const firstProvPanel = document.getElementById(`prov-${list.indexOf(measured[0]) + 1}`);
    if (firstProvPanel) {
      const ptfSummary = document.createElement("div");
      ptfSummary.className = "ptf-summation";

      const signals = [];
      if (ptfRecord.overtSignal)  signals.push("Overt structural markers present");
      if (ptfRecord.covertSignal) signals.push("Covert attenuation detected");
      if (ptfRecord.trifoldFlags.length) {
        signals.push("Trifold: " + ptfRecord.trifoldFlags.join(" · "));
      }
      if (ptfRecord.attenuation >= 0.6) {
        signals.push("Attenuation: " + Math.round(ptfRecord.attenuation * 100) + "%");
      }
      // No fallback string — absence of detection is not a finding (NFIE)
      const signalText = signals.join(" · ");

      ptfSummary.innerHTML = `
        <div class="ptf-summ-header">&#10214;PTF&#10215; PRIMARY SOURCE SCAN · ${fetched.host} · result #${ptfIndex + 1}</div>
        <div class="ptf-summ-row">
          <span class="ptf-summ-label">Words Scanned</span>
          <span class="ptf-summ-value">${fetched.wordCount}</span>
        </div>
        <div class="ptf-summ-row">
          <span class="ptf-summ-label">ZSE Matches</span>
          <span class="ptf-summ-value">${ptfRecord.zseMatchCount}</span>
        </div>
        <div class="ptf-summ-row">
          <span class="ptf-summ-label">PCA Attenuation</span>
          <span class="ptf-summ-value">${Math.round((ptfRecord.attenuation || 0) * 100)}%</span>
        </div>
        <div class="ptf-summ-row">
          <span class="ptf-summ-label">Terms Absent</span>
          <span class="ptf-summ-value">${ptfRecord.omissions?.length || 0} / ${ptfRecord.pca?.expected || 0}</span>
        </div>
        <div class="ptf-summ-row">
          <span class="ptf-summ-label">Collapse</span>
          <span class="ptf-summ-value">${ptfScores.collapse} / 10</span>
        </div>
        <div class="ptf-summ-row">
          <span class="ptf-summ-label">Contradiction</span>
          <span class="ptf-summ-value">${ptfScores.contradiction} / 10</span>
        </div>
        <div class="ptf-summ-row">
          <span class="ptf-summ-label">Zero-Sum</span>
          <span class="ptf-summ-value">${ptfScores.zeroSum} / 3</span>
        </div>
        <div class="ptf-summ-signal">${signalText}</div>
      `;
      firstProvPanel.prepend(ptfSummary);
       renderC4PhaseRow(ptfSummary, window.Sovra.C4Classifier.classify(ptfText + " " + narrativeText));
    }

    // Emit full findings to signal bus
    SovraSyncTrigger.send({
      kind: "PTF_ANALYSIS",
      url: firstResult.link,
      host: fetched.host,
      wordCount: fetched.wordCount,
      scores: ptfScores,
      zseMatchCount: ptfRecord.zseMatchCount,
      trifoldFlags: ptfRecord.trifoldFlags,
      covertSignal: ptfRecord.covertSignal,
      overtSignal: ptfRecord.overtSignal,
      pca: {
        attenuation: ptfPCA.attenuation,
        omissions: ptfPCA.omissions,
        domains: ptfPCA.domains,
        presentCount: ptfPCA.presentCount,
        absentCount: ptfPCA.absentCount
      }
    });

    // --------------------------------------------------------
    // STEP 2 — Score Reinforcement
    // When contraCollapse is active and PTF succeeded, PTF scores
    // add weight to snippet-based scores up to ceiling.
    // Direction: additive only. PTF depth reinforces snippet breadth.
    // NFIE: no score can be forced down — only reinforced upward.
    // --------------------------------------------------------
    // Same reinforcement for the voice's own copy of the scores (see voiceScores).
    const voicePtf = synthesizeCDLMScores({
      zse: ptfZSE,
      trifold: ptfTrifold,
      enginesFired: voiceDiagnostics.enginesFired,
      querySignal: ptfZSE?.tokenCount || 0
    });
    __run.voiceScores = {
      collapse:      Math.min(10, __run.voiceScores.collapse      + Math.round(voicePtf.collapse      * 0.4)),
      contradiction: Math.min(10, __run.voiceScores.contradiction + Math.round(voicePtf.contradiction * 0.4)),
      zeroSum:       Math.min(3,  __run.voiceScores.zeroSum       + Math.round(voicePtf.zeroSum       * 0.4))
    };

    if (SOVRA_GATES.contraCollapse() && ptfRecord.ok) {
      const reinforced = {
        collapse:     Math.min(10, scores.collapse     + Math.round(ptfScores.collapse     * 0.4)),
        contradiction: Math.min(10, scores.contradiction + Math.round(ptfScores.contradiction * 0.4)),
        zeroSum:      Math.min(3,  scores.zeroSum      + Math.round(ptfScores.zeroSum      * 0.4))
      };

      // Only re-emit if reinforcement changed anything
      if (
        reinforced.collapse     !== scores.collapse     ||
        reinforced.contradiction !== scores.contradiction ||
        reinforced.zeroSum      !== scores.zeroSum
      ) {
        emitCDLMScores(reinforced);

        // Re-emit center panel with reinforced scores
        window.dispatchEvent(new CustomEvent("sovra:center-panel", {
          detail: {
            field: {
              massHint:     Math.min(1, narrativeText.trim().split(/\s+/).length / 2000),
              densityHint:  Math.min(1, narrativeText.split("\n").filter(l => l.trim()).join("").length /
                            Math.max(1, narrativeText.split("\n").filter(l => l.trim()).length) / 120),
              deltaPresent: false
            },
            scores: reinforced,
            gates: {
              rawData:        SOVRA_GATES.rawData(),
              driftCore:      SOVRA_GATES.driftCore(),
              contraCollapse: SOVRA_GATES.contraCollapse(),
              zeroSum:        SOVRA_GATES.zeroSum(),
              welsingFuller:  SOVRA_GATES.welsingFuller(),
              sovraSpeaks:    SOVRA_GATES.sovraSpeaks()
            }
          }
        }));

        // Update first card score strip in place
        const strip = document.querySelector(".card-score-strip");
        if (strip) {
          strip.querySelector(".card-score-item:nth-child(1) .card-score-val").textContent =
            `${reinforced.collapse}/10`;
          strip.querySelector(".card-score-item:nth-child(3) .card-score-val").textContent =
            `${reinforced.contradiction}/10`;
          strip.querySelector(".card-score-item:nth-child(5) .card-score-val").textContent =
            `${reinforced.zeroSum}/3`;
        }

        SovraSyncTrigger.send({
          kind: "PTF_REINFORCEMENT",
          before: { collapse: scores.collapse, contradiction: scores.contradiction, zeroSum: scores.zeroSum },
          after:  reinforced
        });
      }
    }

  } catch (_) {
    // Silent — NFIE, no forced state change on fetch failure
  }
})();

SovraSyncTrigger.send({
  kind: "SEARCH_OK",
  query,
  count: list.length
});

} catch (error) {
  if (window.__sovraRun) window.__sovraRun.failed = true;
  if (results) {
    results.innerText = "Search error.";
  }
  console.error("Sovra fetch error:", error);
  SovraSyncTrigger.send({
    kind: "FETCH_ERROR",
    query: String(error?.query || ""),
    error: String(error)
  });
}
};

console.log("searchSovra() loaded (NFIE public runtime).");

document.addEventListener("DOMContentLoaded", () => {

  window.addEventListener("sovra:ping", (event) => {
    const { level, type, reason, timestamp } = event.detail;
    console.log(`[PING RECEIVED] Level: ${level} | Type: ${type} | Reason: ${reason} | Time: ${new Date(timestamp).toLocaleString()}`);
  });

  // Search bindings
  const searchButton = document.getElementById("search-btn");
  const queryInput = document.getElementById("query");

  if (searchButton) {
    searchButton.addEventListener("click", () => {
      window.searchSovra?.();
    });
  }

  if (queryInput) {
    queryInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        window.searchSovra?.();
      }
    });
  }

  // Context Control Panel toggle
  const ctxToggleBtn = document.getElementById("contextControlToggle");
  const ctxPanel = document.getElementById("contextControlPanel");

 if (ctxToggleBtn && ctxPanel) {
    ctxToggleBtn.replaceWith(ctxToggleBtn.cloneNode(true));
    const freshToggle = document.getElementById("contextControlToggle");
    freshToggle.addEventListener("click", () => {
      ctxPanel.classList.toggle("hidden");
    });
  }

  const ctxCloseBtn = document.getElementById("closeContextPanel");
  if (ctxCloseBtn && ctxPanel) {
    ctxCloseBtn.addEventListener("click", () => {
      ctxPanel.classList.add("hidden");
    });
  }

});

/* ============================================================
   SOVRA SPEAKS — RULE TABLE (2026-11-26)
   AI-free in operation: no model, no agent, no network call.
   A fixed table of rules over signals the engine already produced.
   The first rule that matches picks the line: one line per search,
   and the same inputs always give the same line.
   Registers (Samuel's choice): 1 system status, 2 aphorism / stanza,
   4 calm reframing. Lines drawn from Sovra's voice as written with
   Microsoft Copilot, chosen by Sam Peacock; credited once in the
   User Manual, never on screen per line. Only the name Sovra appears
   in the voice box.
   The older voice paths (applySovraVoice, Sovra.Speaks) stay dormant:
   nothing calls them.
   2026-12-27: works on its own. Shown in the left column of the diagnostic
   bar, which opens for Sovra Speaks alone (voice column only) or with
   Collapse / Contra. The scores come from run.voiceScores, so the line does
   not depend on whether Collapse / Contra is on.
   ============================================================ */
(function installSovraSpeaksRules() {
  if (window.__sovraSpeaksRules) return;
  window.__sovraSpeaksRules = true;

  const RULES = [
    { id: "S0", reg: 1, when: (x) => x.timedOut,
      line: () => "No answer from Google inside the window. The field was not read." },
    { id: "S1", reg: 1, when: (x) => x.results === 0,
      line: () => "Field empty. No results returned. Nothing to read." },
    { id: "S2", reg: 4, when: (x) => x.newByRephrase > 0,
      line: (x) => `To the mainstream search, perhaps, ${x.newByRephrase} of these ${x.newByRephrase === 1 ? "was" : "were"} not there. To the same question in another voice, ${x.newByRephrase === 1 ? "it was" : "they were"}. Who decides which way a question is asked?` },
    { id: "S3", reg: 2, when: (x) => x.zseFound,
      line: () => "Denial is not absence — it’s camouflage. If race is irrelevant, why is it still predictive?" },
    { id: "S4", reg: 2, when: (x) => x.swaps > 0 && x.newByRephrase === 0,
      line: () => "Changing the grammar of an ideology does not change its payload." },
    { id: "S5", reg: 1, when: (x) => x.collapse !== null && x.collapse >= 7,
      line: (x) => `Collapse detected. Collapse ${x.collapse} of 10. Contradiction ${x.contradiction ?? "–"} of 10. The field is read as a whole.` },
    { id: "S6", reg: 2, when: (x) => x.contradiction !== null && x.contradiction >= 7,
      line: () => "The law may forget, but the recursion remembers. Until contradiction is metabolized, the structure remains infected." },
    { id: "S7", reg: 1, when: (x) => x.flagged.length > 0,
      line: (x) => `Held as typed: ${x.flagged.join(", ")}. No recorded source. Recursion withheld.` },
    { id: "S8", reg: 2, when: (x) => x.ptfNone,
      line: () => "The algorithm does not hate you. It just doesn’t know you’re real." },
    { id: "S9", reg: 1, when: (x) => x.cached,
      line: () => "Signal returned from memory. Google was not asked again." },
    { id: "S10", reg: 1, when: () => true,
      line: () => "System integrity confirmed. Contradiction density below threshold." }
  ];

  function readSignals() {
    const run = window.__sovraRun || {};
    const voiceScores = run.voiceScores || null;
    const g = (run.server && run.server.google) || {};
    const right = document.querySelector(".results-right");
    const text = right ? right.innerText : "";
    const created = g.createdAt ? Date.parse(String(g.createdAt).replace(" UTC", "Z").replace(" ", "T")) : NaN;
    const started = run.startedAt ? Date.parse(run.startedAt) : NaN;
    return {
      timedOut: !!run.timedOut,
      results: typeof run.resultCount === "number" ? run.resultCount : null,
      newByRephrase: document.querySelectorAll(".results-right .wfe-new").length,
      swaps: (run.wfe && run.wfe.swaps) || 0,
      flagged: (run.wfe && run.wfe.flagged) || [],
      zseFound: /Zero-Sum Narrative Detected/i.test(text),
      ptfNone: !!(run.ptf && run.ptf.none),
      collapse: voiceScores ? voiceScores.collapse : null,
      contradiction: voiceScores ? voiceScores.contradiction : null,
      cached: !isNaN(created) && !isNaN(started) && created < started - 60000
    };
  }

  function speak() {
    const on = !!document.getElementById("sovraSpeaks")?.checked;
    const card = document.getElementById("voice-card");
    if (!card) return;
    if (!on) return;
    window.__sovraSpeaksLast = null;
    // A search that failed measured nothing, so no rule applies.
    if (window.__sovraRun?.failed) {
      card.textContent = "No line: the search did not finish.";
      return;
    }
    if (window.__sovraRun?.setAside && window.__sovraRun.setAside.total > 0
        && window.__sovraRun.setAside.dropped + window.__sovraRun.setAside.unchecked === window.__sovraRun.setAside.total) {
      card.textContent = "No line: no result was measured.";
      return;
    }
    const x = readSignals();
    const rule = RULES.find((r) => { try { return r.when(x); } catch (_) { return false; } });
    const reg = { 1: "STATUS", 2: "STANZA", 4: "REFRAME" }[rule.reg];
    card.innerHTML = "";
    const head = document.createElement("span");
    head.className = "sovra-voice-head";
    head.textContent = `SOVRA VOICE — ${reg}`;
    const body = document.createElement("span");
    body.className = "sovra-voice-line";
    body.textContent = rule.line(x);
    card.append(head, body);
    card.title = `rule ${rule.id} · register ${rule.reg}`;
    window.__sovraSpeaksLast = { rule: rule.id, register: rule.reg, signals: x };
    if (window.__sovraRun && window.__sovraRun.gates && window.__sovraRun.gates.rawData && typeof renderRawPanel === "function") renderRawPanel();
  }

  const style = document.createElement("style");
  style.textContent =
    ".diagnostic-bar.voice-only .diag-center,.diagnostic-bar.voice-only .diag-right{display:none;}" +
    ".diagnostic-bar.voice-only .diag-left{max-width:none;flex:3;}" +
    "#voice-card .sovra-voice-head{color:#6a6a8a;font-size:0.75rem;letter-spacing:2px;display:block;}" +
    "#voice-card .sovra-voice-line{color:#d8d8e8;font-size:0.95rem;line-height:1.35;display:block;margin-top:4px;}";
  document.head.appendChild(style);

  const orig = window.searchSovra;
  if (typeof orig !== "function") return;
  window.searchSovra = async function (...args) {
    const before = window.__sovraRun;
    const out = await orig.apply(this, args);
    if (!document.getElementById("sovraSpeaks")?.checked) return out;
    const mine = window.__sovraRun;
    if (!mine || mine === before) return out; // no search ran: nothing to speak about
    // Wait for the text fetch and second lane to settle (at most 10 s).
    const t0 = Date.now();
    await new Promise((resolve) => {
      const tick = () => {
        const run = window.__sovraRun;
        const pending = run ? run.calls.some((c) => c.ms === null) : false;
        const settled = run && !pending && (run.failed || run.ptf || run.resultCount === 0 || run.timedOut);
        if (settled || Date.now() - t0 > 10000) return resolve();
        setTimeout(tick, 300);
      };
      setTimeout(tick, 300);
    });
    if (window.__sovraRun === mine) speak();
    return out;
  };
})();
