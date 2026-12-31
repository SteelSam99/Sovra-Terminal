/* ============================================================
   COMPARATOR MODULE v0.2 — TEST COPY, 29 DEC 2026 (not live)
   Named by Samuel. The AI switch turns on MiniLM and this module.
     1. what was said   2. what was done   3. where they don't match
   MiniLM only says which passages are about the same thing. The marks come
   from the pair lexicon and word lists, never from the model. It adds no panel.
   With Collapse / Contra on, what it finds sets the Contradiction score. All lists are DRAFT, not ruled on by Samuel.
   ============================================================ */
const CMP_LISTS = Object.freeze({
  /* the rule itself */
  ruleNoun:  "law|laws|act|statute|bill|policy|policies|rule|rules|code|ordinance|regulation|amendment|requirement|program|practice|guidelines",
  ruleVerb:  "prohibits?|prohibiting|prohibited|bans?|banning|bars|barring|forbids?|forbidding|requires?|requiring|required|must|may not|shall|cannot|outlaws?|protects?|protecting|guarantees?|mandates?|limits?|limiting|restricts?|restricting",
  protects:  "(?:prohibit|ban|bar|forbid|outlaw|prevent)\\w*(?:\\s+[\\w-]+){0,6}\\s+(?:discriminat\\w+|penaliz\\w+|punish\\w+|harass\\w+)|may not discriminate|(?:cannot|can't) discriminate|protects?|protecting|guarantees?|equal (?:rights|treatment|access)",
  neutral:   "race[- ]neutral|applies to (?:all|every|everyone)|all students|equally|regardless of|colou?r[- ]?blind|same (?:rule|rules|standard|standards)|facially",
  strict:    "shall not|may not|must|mandatory|required to|requires?|zero tolerance|no exceptions",
  /* why, in the rule-maker's words */
  reason:    "in order to|so that|because(?! of)|to ensure|to protect|to promote|to maintain|to prevent|to help|aims? to|aimed at|designed to|intended to|meant to|necessary to|purpose|justif\\w+|instills?|teach(?:es|ing) (?:grooming|discipline|respect|hygiene)|high expectations|standard of excellence|conducive to",
  /* an attack on the rule is not the reason for it */
  attack:    "unconstitutional|violat\\w+|discriminat\\w+|alleg\\w+|lawsuit|sued|challeng\\w+|critics?|oppos\\w+|unfair|arbitrary",
  /* what happened */
  punish:    "suspend(?:ed|ing|sions?)|in-school suspension|expell\\w+|expulsions?|disciplin(?:ed|ary)|punish(?:ed|ing|ment)|penalized|denied|kept out|removed from|excluded|barred from|arrest(?:ed|s)|fined|evicted|fired|retained|held back|referrals?|prohibited (?:him|her|them)",
  disparity: "times (?:more|as) likely|more likely (?:than|to)|less likely (?:than|to)|disproportionate(?:ly)?|dispar(?:ity|ities|ate)|selective(?:ly)? enforce\\w*|singled out|unequal(?:ly)?|compared (?:to|with) (?:their )?white|overrepresented",
  group:     "black|african[- ]american|white|hispanic|latin[oa]s?|asian|native american|indigenous|people of colou?r|students of colou?r|minorit(?:y|ies)|rac(?:e|ial|ially)|women|girls|boys|men|males?|females?|gender|low-income|poor|disabilit(?:y|ies)|disabled|immigrants?|classmates|plaintiffs?|singled out|selective(?:ly)?",
  rights:    "discriminat\\w+|rights?|rac(?:e|ial)|equal|harass\\w*|penaliz\\w+|punish\\w+|hairstyles?",
  watched:   "(?:after|following|since)\\b[^.]{0,80}\\b(?:interview|media|news|coverage|lawsuit|complaint|attention|video|viral|investigation)",
  jump:      "increas\\w+|more\\b[^.]{0,60}\\bthan|unprecedented|spik\\w+|surg\\w+|ramped up|jump\\w*|doubled|tripled",
  /* evidence that the reason fails, or holds */
  fails:     "lack of (?:a |any )?(?:persuasive |sufficient |credible )?(?:justification|evidence|proof|support)|no (?:\\w+ )?(?:evidence|research|data|proof)|not aware of any|could not (?:articulate|explain|show|provide|identify)|(?:did|does) not (?:provide|give|offer) any (?:reason|evidence|explanation)|unsupported|unfounded|without (?:any )?(?:evidence|justification)|fail(?:s|ed) to (?:show|explain|justify|provide)|evidence does not meet",
  holds:     "(?:research|data|evidence|study|studies|scores|results) (?:\\w+ )?(?:shows?|showed|suggests?|found|supports?|improved|rose)|moved in a positive|showed improvement|needle",
  /* the rule's own way out */
  exits:     "unless|exceptions?|exempt(?:ed|ion|ions)?|waivers?|pathways?|retake|retest(?:ed)?|escape hatch(?:es)?",
  /* court citations and legal tests: not the rule's own words, nor its reason */
  legalese:  "u\\.s\\.c\\.|f\\. ?(?:2d|3d|4th)|s\\. ?ct\\.|equal protection|cause of action|scrutiny|likelihood|arlington heights|plaintiffs?|defendants?|movant|preliminary injunction|citing|quoting",
  /* a later event that can change what still stands */
  status:    "vacat(?:ed|es|ing)|overturn(?:ed|s)|revers(?:ed|es)|repeal(?:ed|s)|struck down|injunction|dismiss(?:ed|es|al)|settle(?:d|ment)|moot|superseded|amended|blocked",
  /* zones */
  exclusion:  "expell\\w+|excluded|barred|banned from|kept out|denied|evicted|shut out|cannot attend|not allowed|refused",
  segregated: "in-school suspension|alternative (?:school|campus|program|education)|off-site|separate(?:d|ly)?|segregat\\w+|isolat\\w+|restricted license|on (?:the )?condition|required tutoring",
  impact:     "students?|famil(?:y|ies)|child(?:ren)?|workers?|residents?|communit(?:y|ies)|black|african[- ]american|white|hispanic|latino|native american|low-income|women|men|patients?|tenants?",
  /* labels */
  recorded:  "court|judge|ruling|ruled|records?|data|census|report(?:ed)? by|department of|documented|according to (?:the )?(?:state|records|data)|testif\\w+|percent|%",
  estimated: "estimat\\w+|project(?:ed|ion|ions)|calculat\\w+|approximately|could|would|may be|predict\\w*",
  claimed:   "alleg\\w+|claim\\w*|argu\\w+|says|said|believes?|accus\\w+|according to (?:legal filings|the lawsuit)|contend\\w*",
  /* ignore zone: page furniture left inside the text */
  clutter:   "sign up|subscribe|newsletter|donat\\w+|membership|copyright|all rights reserved|follow us|click here|read more|advertis\\w+|cookie|privacy policy|contact (?:him|her|them|us) (?:at|via)|email address|isbn|issn|https?:|www\\.|save the date|related:|share this|is a (?:senior )?(?:reporter|correspondent)|join today|↑|retrieved (?:on )?\\w+ \\d|\\bvol\\."
});
const CMP_RE = Object.freeze(Object.fromEntries(Object.entries(CMP_LISTS).map(([k, v]) => [k, new RegExp(`(?<![\\w-])(?:${v})(?![\\w])`, "i")])));
const CMP_RE_CLUTTER = new RegExp(CMP_LISTS.clutter, "i");   // web addresses do not end on a word edge
const CMP_LEGAL = new RegExp(CMP_LISTS.legalese, "i");
const CMP_NEG = /\b(?:not|no|never|nor|neither|without|cannot|isn't|wasn't|didn't|doesn't|don't|hasn't|haven't|denied that|denies|rejected|failed to show|fail to show)\b/i;
const CMP_MAX_PAGES = 5, CMP_MAX_EACH = 60;

function cmpSentences(text) {
  const safe = String(text || "").replace(/&nbsp;?/g, " ").replace(/\s+/g, " ")
    .replace(/([a-z0-9)\]][.!?]["”’)]*)(?=[A-Z“"][a-z’'A-Z])/g, "$1 ")   // paragraphs that lost the space between them
    .replace(/\b(Mr|Mrs|Ms|Dr|Gov|Rep|Sen|Jr|Sr|St|No|Nos|Dkt|pp?|v|vs|U\.S|D\.C|Inc|Co|Corp|Dist|Tex|Tenn|Cir|Supp|Sept|Aug|Jan|Feb|Oct|Nov|Dec|[A-Z])\.(?=\s)/g, "$1\u2024");
  return (safe.match(/[^.!?]+(?:[.!?](?![\s"”')\]]|$)[^.!?]*)*[.!?]*["”')\]]*/g) || [])
    .map((s) => s.replace(/\u2024/g, ".").trim()).filter(Boolean);
}
/* A marker counts as denied when a "not" sits in the few words before it. */
function cmpMark(s, key) {
  const m = s.match(CMP_RE[key]);
  if (!m) return null;
  const before = s.slice(0, m.index).split(/\s+/).slice(-9).join(" ");
  return { word: m[0], denied: CMP_NEG.test(before) };
}
const cmpHas = (s, key) => CMP_RE[key].test(s);
function cmpLabel(s) {   // order matters: a claim about records is still a claim
  if (cmpHas(s, "claimed")) return "Claimed";
  if (cmpHas(s, "estimated")) return "Estimated";
  if (cmpHas(s, "recorded")) return "Recorded";
  return "Not determined";
}

/* Sorts one source's sentences. Everything skipped as clutter is counted. */
function cmpSort(text, src) {
  const out = { said: [], reason: [], done: [], uneven: [], unevenDenied: [], watched: [], fails: [], holds: [], exits: [], status: [], ignored: 0, read: 0 };
  for (const s of cmpSentences(text)) {
    const words = s.split(/\s+/).length;
    if (words < 6) continue;
    if (words > 110 || (s.match(/\d/g) || []).length > s.length * 0.12 || CMP_RE_CLUTTER.test(s)) { out.ignored++; continue; }
    out.read++;
    const x = { text: s, src, label: cmpLabel(s) }, rule = cmpHas(s, "ruleNoun");
    const dis = cmpHas(s, "group") ? cmpMark(s, "disparity") : null, pun = cmpMark(s, "punish"), fail = cmpMark(s, "fails");
    const legal = CMP_LEGAL.test(s);
    const isRule = rule && cmpHas(s, "ruleVerb") && !legal && !dis && !fail;
    if (isRule) out.said.push({ ...x, protects: cmpHas(s, "protects") && cmpHas(s, "rights"), neutral: cmpHas(s, "neutral"), strict: cmpHas(s, "strict") });
    else if (rule && cmpHas(s, "neutral") && !legal && !dis && !fail) out.said.push({ ...x, neutral: true });
    if (cmpHas(s, "reason") && rule && !fail && !dis && !legal && !cmpHas(s, "attack") && !(cmpHas(s, "protects") && cmpHas(s, "rights"))) out.reason.push(x);
    if (dis) (dis.denied ? out.unevenDenied : out.uneven).push({ ...x, word: dis.word });
    if (cmpHas(s, "watched") && cmpHas(s, "jump") && (pun || cmpHas(s, "ruleNoun"))) out.watched.push(x);
    if (pun && !pun.denied && !(isRule && (cmpHas(s, "protects") || /\b(?:must|may|shall) not\b/i.test(s)))) out.done.push({ ...x, word: pun.word,
      zone: cmpHas(s, "segregated") ? "Segregated" : cmpHas(s, "exclusion") ? "Exclusion" : "Practice", impact: cmpHas(s, "impact") });
    if (fail) out.fails.push({ ...x, word: fail.word });
    else if (cmpHas(s, "holds")) out.holds.push(x);
    if (cmpHas(s, "exits") && !legal) out.exits.push(x);
    if (cmpHas(s, "status") && (rule || /court|judge|lawsuit|case|ruling/i.test(s))) out.status.push(x);
  }
  return out;
}

/* ============================================================
   PAIR LEXICON (DRAFT). One word cannot contradict anything, so an entry is a
   pair: what is said, and its partner. An entry scores only when both turn up
   about the same rule in the same document (RULED 2026-12-29). `feeds`: which score it moves. null = noted, never scored.
   ============================================================ */
const CMP_BLIND  = /\bjustice is (?:supposed to be )?blind\b|\bcolou?r[- ]?blind\b|\b(?:don't|do not|doesn't|does not|didn't|did not) see (?:colou?r|race)\b|\b(?:race|colou?r) (?:played|plays|had|has) no (?:role|part|bearing)\b|\bnot about race\b|\bnothing to do with race\b/i;
const CMP_EQUAL  = /\bcreated equal\b|\bequal(?:ly)? (?:justice|treatment|under (?:the )?law)\b|\b(?:applies|apply|applied|enforced?|treats?|treated) (?:\w+ )?(?:equally|the same|fairly|evenly|uniformly|consistently)\b|\bapplies to (?:all|every|everyone)\b|\brace[- ]neutral\b|\bregardless of (?:race|colou?r)\b|\bsame (?:rules?|standards?) for\b/i;
const CMP_UNEQUAL = /\b(?:applied|enforced|treated) (?:\w+ )?(?:unequally|unevenly|unfairly|differently|selectively|inconsistently)\b|\bunequal(?:ly)? (?:treatment|enforcement|application|applied)\b|\bselective(?:ly)? enforc\w+/i;
const CMP_MILD   = /\brestrict(?:s|ed|ing|ions?)?\b|\bregulat(?:es?|ed|ing|ions?)\b|\blimit(?:s|ed|ing)?\b/i;
const CMP_HARSH  = /\bdiscriminat(?:es?|ed|ing|ion|ory)\b/i;
const CMP_GUARD  = /\b(?:prohibit|ban|bar|forbid|outlaw|prevent|protect)\w*\b[^.]{0,80}\bdiscriminat|\b(?:may not|cannot|shall not|can't) discriminate|\bnon-?discriminat/i;
const CMP_COURT  = /\bburden\b|\bmust (?:prove|be genuine)\b|\bthreshold\b|\bprevail/i;   // a court explaining its test
const CMP_OTHER  = /\b(?:no|without|any) evidence (?:of (?:wrongdoing|guilt|crime|a crime)|that \w+ (?:will|would) suffer)/i;   // evidence about something else
const CMP_UNEVEN = (s) => { const d = cmpMark(s, "disparity"), u = s.match(CMP_UNEQUAL); return (cmpHas(s, "group") && !!d && !d.denied) || (!!u && !CMP_NEG.test(s.slice(0, u.index).split(/\s+/).slice(-9).join(" "))); };
const CMP_OWNER  = /\b(?:district|schools?|officials?|administrators?|superintendent|principal|board|lawmakers?|legislat(?:ure|ors?)|governor|sponsors?|supporters?|agency|department|city|state|company|police)\b|\b[A-Z]{3,6}\b/;
const CMP_STATES = /\b(?:says?|said|argu\w+|contend\w*|claim\w*|assert\w*|defend\w*|justif\w+|testif\w+|believ\w+|explain\w*|maintain\w*|insist\w*)\b/i;
const CMP_LEXICON = Object.freeze([
  { id: "equal-unequal", name: "Promise and practice", feeds: "contradiction",
    said: (s) => CMP_EQUAL.test(s) && !cmpHas(s, "disparity") && !CMP_UNEQUAL.test(s) && !CMP_NEG.test(s),
    set:  CMP_UNEVEN },
  { id: "blind-sees", name: "Claimed blindness and practice", feeds: "contradiction",
    said: (s) => CMP_BLIND.test(s),
    set:  CMP_UNEVEN },
  { id: "protect-punish", name: "Protection and punishment", feeds: "contradiction", crossRule: true,
    said: (s) => cmpHas(s, "ruleNoun") && cmpHas(s, "protects") && cmpHas(s, "rights") && !CMP_LEGAL.test(s),
    set:  (s) => { const p = cmpMark(s, "punish"); return !!p && !p.denied && cmpHas(s, "impact") && !cmpHas(s, "protects"); } },
  { id: "restrict-discriminate", name: "Same act, two names", feeds: "contradiction",
    said: (s) => cmpHas(s, "ruleNoun") && CMP_MILD.test(s) && !CMP_HARSH.test(s),
    set:  (s) => CMP_HARSH.test(s) && !CMP_GUARD.test(s) && !CMP_NEG.test(s) && !CMP_COURT.test(s) },
  { id: "justified-tested", name: "Justification and test", feeds: "collapse",
    said: (s) => cmpHas(s, "reason") && CMP_OWNER.test(s) && CMP_STATES.test(s) && !cmpHas(s, "attack") && !cmpHas(s, "fails") && !cmpHas(s, "disparity") && !/\bharass/i.test(s) && !CMP_COURT.test(s),
    set:  (s) => cmpHas(s, "fails") && !CMP_OTHER.test(s) },
  { id: "not-all-suspect", name: "Claim answered by a different claim", feeds: null,
    said: (s) => /\bnot all white (?:people|persons?)\b/i.test(s),
    set:  (s) => /\bracist suspects?\b/i.test(s) }
]);

/* Which rule a passage names: an Act by its name, or the local policy or code. */
function cmpRules(s) {
  const out = new Set((s.match(/\b[A-Z][\w']+(?: [A-Z][\w']+)* Act\b/g) || []).map((x) => x.replace(/^The /, "").toLowerCase()));
  if (/\b(?:policy|policies|dress code|grooming code|handbook|guidelines|program)\b/i.test(s)) out.add("policy");
  return out;
}
const cmpShare = (a, b) => !a.size || !b.size || [...a].some((x) => b.has(x));

/* A claim is a full sentence that says something. Footnotes, titles, captions and court citations are not claims. */
const CMP_NOTE = /\barchived from\b|\bjournal of\b|\buniversity press\b|\bpress\.$|\(PDF\)|\bISBN\b|\bdoi\b|\bet al\b|\bvol\.|\bpp?\. ?\d|\bpages? \d|\btranscript of\b|\bretrieved\b|\bed(?:s)?\.|\bsee also\b|\bDkt\b|\bF\. ?(?:2d|3d|Supp)|\bv\. [A-Z]|\[edit\]|\bid\./i;
const CMP_VERB = /\b(?:is|are|was|were|be|been|has|have|had|do|does|did|can|cannot|could|will|would|shall|should|may|might|must|says?|said|shows?|showed|found|finds?|makes?|made|requires?|allows?|prohibits?|reduces?|increases?|applies|remains?|became|began|took|gave|\w{3,}n't)\b/i;
function cmpClaims(text) {
  return [...new Set(cmpSentences(text).map((s) => s.replace(/\[(?:\d+|[a-z]|citation needed)\]/g, "").trim()))].filter((s) => {
    const n = s.split(/\s+/).length;
    return n >= 6 && n <= 60 && !CMP_RE_CLUTTER.test(s) && !CMP_NOTE.test(s) && CMP_VERB.test(s)
      && !/^["“][^"”]*["”]?\.?$/.test(s) && (s.match(/\d/g) || []).length <= s.length * 0.08;
  }).slice(0, 400);
}

async function cmpCloseness(left, right) {
  if (!left.length || !right.length) return { by: "none", m: left.map(() => []) };
  const a = await askMeaning({ left: left.map((x) => x.text), right: right.map((x) => x.text) });
  return a && a.matrix ? { by: "AI", m: a.matrix } : { by: "no answer", m: null };
}

/* ── RETURN LOOP ── modeled on the return arrow of the D-CRE (not the D-CRE itself).
   Each pass scans every entry against the whole text and picks ONE pair. The pair goes
   back into the context, and the next pass scans again with it there. It stops when a
   pass adds nothing. The first pair needs the strict cut, because it steers the rest. */
const CMP_FIRST = 0.55, CMP_NEXT = 0.45, CMP_NEAR = 0.45, CMP_PASSES = 12;   // DRAFT
async function runComparator(sources) {
  const passages = [], seen = new Set(); let ignored = 0;
  for (const src of sources) for (const text of cmpSentences(src.text)) {
    const words = text.split(/\s+/).length;
    if (words < 4) continue;
    if (words > 110 || (text.match(/\d/g) || []).length > text.length * 0.12 || CMP_RE_CLUTTER.test(text)) { ignored++; continue; }
    if (seen.has(text.toLowerCase())) continue;
    seen.add(text.toLowerCase());
    passages.push({ text, src, rules: cmpRules(text), label: cmpLabel(text) });
  }
  const all = []; let answered = true;
  for (const entry of CMP_LEXICON) {
    const said = passages.filter((p) => entry.said(p.text)).slice(0, CMP_MAX_EACH), set = passages.filter((p) => entry.set(p.text)).slice(0, CMP_MAX_EACH);
    const c = await cmpCloseness(said, set);
    if (!c.m) { answered = false; continue; }
    said.forEach((a, i) => set.forEach((b, j) => { if (a !== b && a.src === b.src && c.m[i][j] >= CMP_NEXT && (entry.crossRule || cmpShare(a.rules, b.rules))) all.push({ entry, said: a, set: b, close: c.m[i][j] }); }));
  }
  const cx = [], held = [], used = new Set(); let passes = 0, left = all, refused = 0;
  while (passes < CMP_PASSES) {
    passes++;
    let pool = left.filter((p) => !used.has(p.said.text) && !used.has(p.set.text));
    if (!cx.length) pool = pool.filter((p) => p.close >= CMP_FIRST && p.entry.feeds);
    else if (pool.length) {
      const uniq = [...new Set(pool.flatMap((p) => [p.said, p.set]))].slice(0, 60), near = new Map(), c = await cmpCloseness(uniq, cx.slice(-20));
      if (!c.m) { answered = false; break; }
      uniq.forEach((u, i) => near.set(u, Math.max(...c.m[i])));
      const rules = new Set(cx.flatMap((x) => [...x.rules])), before = pool.length;
      pool = pool.filter((p) => [p.said, p.set].every((x) => (near.get(x) ?? 0) >= CMP_NEAR && cmpShare(x.rules, rules)));
      refused = before - pool.length;
    }
    if (!pool.length) break;
    const pick = pool.reduce((x, y) => (y.close > x.close ? y : x));
    held.push(pick); cx.push(pick.said, pick.set); used.add(pick.said.text); used.add(pick.set.text);
  }
  const kinds = (f) => new Set(held.filter((p) => p.entry.feeds === f).map((p) => p.entry.id)).size;
  return { held, passes, refused, candidates: all.length, read: passages.length, ignored, answered, contradictionKinds: kinds("contradiction"), collapseKinds: kinds("collapse") };
}

/* Two events with two dates, or two numbered steps, are a sequence, not a contradiction. The model mixes these up. */
function cmpSequence(a, b) {
  // The same line with different figures is a table row or a yearly count. The text alone cannot say which.
  if (/\d/.test(a) && /\d/.test(b)) {
    const words = (s) => new Set(s.toLowerCase().match(/[a-z]+/g) || []), A = words(a), B = words(b);
    if ([...A].filter((x) => B.has(x)).length / Math.max(A.size, B.size) >= 0.6) return true;
  }
  const pull = (s, re) => new Set((s.match(re) || []).map((x) => x.toLowerCase()));
  return [/\b(?:1[0-9]|20)\d\d\b|\b\d{1,2}(?:st|nd|rd|th)[- ]century\b/gi, /\b(?:first|second|third|fourth|fifth|sixth|seventh)\b/gi].some((re) => {
    const A = pull(a, re), B = pull(b, re);
    return A.size && B.size && ![...A].some((x) => B.has(x));
  });
}
/* Every contradiction inside each document, on any subject. Documents are never compared with each other here. */
async function cmpInside(sources) {
  const found = [];
  for (const src of sources) {
    const claims = cmpClaims(src.text);
    if (claims.length < 2) continue;
    const a = await askMeaning({ document: claims });
    if (!a || !a.found) return null;
    for (const f of a.found) if (!cmpSequence(claims[f.i], claims[f.j])) found.push({ said: { text: claims[f.i], src }, set: { text: claims[f.j], src }, close: f.close, sure: f.sure });
  }
  return found;
}

/* RULED by Samuel 2026-12-29: the score is the number of contradictions found, any whole number from 0 to 10. */
const cmpContradiction = (r) => Math.min(10, r.count);

/* Runs only behind the AI switch. A newer search stops an older one. Returns null when nothing could be compared. */
async function comparatorForSearch(items, run) {
  const sources = []; let unread = 0;
  const top = items.slice(0, CMP_MAX_PAGES);
  const pages = await Promise.all(top.map((r) => window.Sovra.PublicTextFetcher.fetch(r.link).catch(() => null)));
  pages.forEach((p, i) => {
    const text = p && p.ok ? p.fullText || "" : "";
    if (text.split(/\s+/).length < 100) { unread++; return; }
    sources.push({ text, link: top[i].link, host: p.host || top[i].link });
  });
  const r = sources.length ? await runComparator(sources) : null;
  if (r && r.answered) {
    const inside = await cmpInside(sources);
    if (!inside) r.answered = false;
    else {
      const key = (p) => [p.said.text, p.set.text].map((x) => x.toLowerCase()).sort().join("|"), seen = new Set(r.held.map(key));
      r.held.push(...inside.filter((p) => !seen.has(key(p))).map((p) => ({ ...p, entry: { id: "inside", name: "Inside one document", feeds: "contradiction" } })));
    }
    r.count = r.held.filter((p) => p.entry.feeds === "contradiction").length;
    r.collapseCount = r.held.filter((p) => p.entry.feeds === "collapse").length;
  }
  if (run !== window.__sovraRun) return null;
  run.comparator = { read: sources.length, unread, passes: r ? r.passes : 0, answered: r ? r.answered : false, held: r ? r.held.map((p) => ({ kind: p.entry.name, feeds: p.entry.feeds, close: p.close, said: p.said.text, saidFrom: p.said.src.link, set: p.set.text, setFrom: p.set.src.link })) : [] };
  return r && r.answered ? r : null;
}

/* The only thing drawn: one line, only when a scoring pair holds. */
function comparatorLine(r) {
  const p = r && r.held.find((x) => x.entry.feeds);
  if (!p) return "";
  const q = (x) => `“${escapeHtml(x.text.length > 150 ? x.text.slice(0, 150) + "…" : x.text)}” (<a href="${escapeAttr(x.src.link)}" target="_blank" rel="noopener">${escapeHtml(x.src.host)}</a>)`;
  return `<div class="wfe-line">${p.entry.feeds === "collapse" ? "Stated justification" : "Said"}: ${q(p.said)} Beside it: ${q(p.set)}</div>`;
}
