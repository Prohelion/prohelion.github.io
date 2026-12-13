#!/usr/bin/env node
/**
 * Support an editorial review of the Profinity 2.3 documentation (REVIEW_GUIDE.md).
 *
 * prepass  Runs the objective checks on every page and writes them as JSON. Each page gets
 *          `auto` findings, which the reviewer accepts as given, and `candidates`, which the
 *          reviewer confirms or rejects with a quoted line. Reuses the lint structure checks
 *          and adds the review checks the lint does not hold, including blocks of content that
 *          another page in the run repeats (`duplicate-content`).
 * phrasing Lists every sentence that may use a negative where a positive form says the same thing
 *          (STYLE_GUIDE 2.4), with the lines either side, for the phrasing sweep.
 * apply-phrasing  Applies the rewrites the author accepted, only where the line is unchanged.
 * score    Reads the prepass file and the reviewers' findings files, applies the scoring
 *          model in REVIEW_GUIDE.md section 8, and writes a ranked Markdown summary.
 *
 * Usage:
 *   npm run review-prepass -- <out.json> [file-or-folder]
 *   npm run review-phrasing -- <out.json> [file-or-folder]
 *   npm run review-apply-phrasing -- <decisions.json>
 *   npm run review-score -- <prepass.json> <findings.json>... --out <ranking.md> [--json <scores.json>]
 */

const fs = require('fs');
const path = require('path');
const { structureFindings } = require('./lint-docs');

const repoRoot = path.resolve(__dirname, '..');
const defaultRoot = path.join(repoRoot, 'docs', 'Software', 'Profinity');

// REVIEW_GUIDE.md section 8. Visual flow is scored only when a reviewer saw the built page.
const CATEGORIES = {
  reader: 25, audience: 15, consistency: 10, voice: 15, structure: 15, flow: 10, visual: 10,
};
const DEDUCTION = { blocker: 10, improvement: 4, polish: 1 };
const BANDS = [[90, 'Ready'], [75, 'Good'], [60, 'Needs revision'], [40, 'Substantial rework'], [0, 'Rewrite']];
const NO_NEXT_STEP_TYPES = ['reference'];
const MAX_PARAGRAPH_SENTENCES = 4;
const WIDESPREAD = 3;

// Lint rules that are review findings, with the category they score against.
const LINT_CATEGORY = {
  FrontMatter: 'structure', Description: 'structure', Title: 'structure', PageType: 'structure',
  Owner: 'structure', LastReviewed: 'structure', Headings: 'structure', Structure: 'structure',
  EmptyListItem: 'structure', Procedure: 'reader',
};

// Negative phrasing (STYLE_GUIDE 2.4). These are leads for a reviewer, not findings: a negative is right for a
// safety prohibition, a symptom, a state defined by an absence, or a contrast the reader needs.
const NEGATION = /\b(not|no|never|without|cannot|none|nothing|neither|nor|unless)\b|n't\b/gi;
const PHRASING_PATTERNS = {
  'double-negative': (s) => (s.match(NEGATION) || []).length >= 2,
  'negative-for-positive': (s) => /\b(with no|without (a|an|any|the) \w+|and not|but not|nothing else|not only)\b/i.test(s)
    || /\b(is|are|does|do)\s+not\s+(shown|required|needed|available|possible|supported|included|allowed|enabled)\b/i.test(s),
  'negative-condition': (s) => /\b(not|cannot|no)\b[^.]*\b(until|unless|except|other than|apart from)\b/i.test(s),
  'position-reference': (s) => /\b(the (last|first) (\w+ )?(rows?|states?|entries|items|columns?)|(table|section|list|image|diagram|example|panel) (above|below)|(above|below) (table|list|section))\b/i.test(s),
};

/** A line without link targets, attribute lists or icon shortcodes, which the reader never sees as words. */
function stripMarkup(line) {
  return line.replace(/\]\([^)]*\)/g, ']').replace(/\{[^}]*\}/g, '').replace(/:[a-z0-9-]+:/g, '');
}

/** The reader-facing words of a line: no code, link targets, bold UI labels, quoted output or one-word table cells. */
function phrasingText(line, kind) {
  let s = stripMarkup(line.replace(/`[^`]*`/g, ''))
    .replace(/\*\*[^*]+\*\*/g, 'LABEL').replace(/"[^"]*"/g, 'QUOTE');
  if (kind === 'table') s = s.split('|').filter((cell) => cell.trim().split(/\s+/).length >= 4).join(' | ');
  return s;
}

// Lines a person has judged correct as written (kept by a sweep, or a rewrite was rejected), so they are not flagged again.
const KEEP_FILE = path.join(__dirname, 'phrasing-keep.json');
const PHRASING_KEEP = new Set(fs.existsSync(KEEP_FILE) ? JSON.parse(fs.readFileSync(KEEP_FILE, 'utf8')) : []);

function phrasingHits(lines, kinds) {
  return lines.flatMap((line, i) => {
    if (!['prose', 'list', 'table', 'admonition'].includes(kinds[i])) return [];
    if (PHRASING_KEEP.has(line.trim())) return [];
    const s = phrasingText(line, kinds[i]);
    const patterns = Object.keys(PHRASING_PATTERNS).filter((p) => PHRASING_PATTERNS[p](s));
    return patterns.length ? [{ line: i + 1, text: line.trim(), patterns }] : [];
  });
}

// Volatile alt text (STYLE_GUIDE section 3, Images and diagrams). A version, a count or a date in alt text goes
// stale at the next screenshot refresh. These are leads for a reviewer: a number can be part of what the image shows.
// A bare decimal such as 2.3 is left out, because alt text uses decimals for readings (12.00 V). A capital V with no
// minor number (V1, V2) is a product or protocol generation, which does not change (STYLE_GUIDE 2.5).
const MONTH = '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*';
const VOLATILE_ALT = [
  /\b\d+\.\d+\.\d+\b/, // a patch number: 2.3.1
  /\bv\d+(\.\d+)*\b|\bV\d+\.\d+/, // a release: v2, v2.3, V2.3
  /\b(version|release|Profinity)\s+\d/i, // Version 2.3, Profinity 2.3
  /\b\d+\s+of\s+\d+\b|\bpage\s+\d/i, // page 1 of 21, page 3
  /\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/, // 2026-10-14, 14/10/2026
  new RegExp(`\\b(\\d{1,2}\\s+)?${MONTH}\\s+(\\d{1,2},?\\s+)?\\d{4}\\b`, 'i'), // 14 October 2026, October 2026
];

/** Image alt text on each line outside code, with its line number. */
function altTexts(lines, kinds) {
  return lines.flatMap((line, i) => (kinds[i] === 'code' ? []
    : [...line.matchAll(/!\[([^\]]*)\]\(/g)].map((m) => ({ line: i + 1, alt: m[1] }))));
}

// Suggested media (REVIEW_GUIDE.md pre-pass). A UI step is a numbered item outside code that tells the reader to act in
// the app: a bold label with an action verb, or an opening verb. A page with three or more UI steps and no image is
// offered a screenshot, and a page with five or more whose text describes motion and has no video is offered a clip.
// Both are leads for the reviewer, never defects: a clip supplements the written steps and never replaces them.
const UI_VERBS = 'select|click|open|choose|enter|type|press|turn on|switch|drag|add|set|expand|go to';
const UI_STEP_LABEL = new RegExp(`\\*\\*[^*]+\\*\\*`);
const UI_STEP_VERB = new RegExp(`\\b(${UI_VERBS})\\b`, 'i');
const UI_STEP_OPENING = new RegExp(`^(${UI_VERBS})\\b`, 'i');
const UI_SET_VALUE = /^set\s+`/i;
const SCREEN_OPENING_VERB = /\b(open|go to|navigate)\b/i;
const MIN_UI_STEPS = 3;
const LONG_UI_STEPS = 6;
const VIDEO_UI_STEPS = 5;
// Bare "change", "move", "live" and "watch" are left out: they describe values, files, live data and readers on many pages
// with no motion on screen. "drop-down" and "short-lived" do not match.
const MOTION_WORDS = ['drag', 'drop', 'reorder', 'replay', 'resize', 'before and after', 'live (?:update|preview|view)', 'watch (?:the|it|how|as)'];
const MOTION_SOURCE = `\\b(${MOTION_WORDS.join('|')})(s|ing)?\\b(?!-)`;
const MOTION_PATTERN = new RegExp(MOTION_SOURCE, 'i');
// Areas that never get a media suggestion: release history, earlier versions and the API pages (calls, not screens).
const NO_MEDIA_AREAS = ['Release_Notes', 'Previous_Versions', 'Integrating_to_Profinity/APIs'];
// Subjects the screenshot tool cannot capture, so a person has to take the picture.
const NEEDS_EXTERNAL = /\b(SSO|SCIM|SIEM|SAML|OIDC|broker|Peak adapter|installer|mobile app|AI provider|API key)\b/i;

/** The UI steps outside code, as { line, text }. */
function uiSteps(lines, kinds) {
  return lines.flatMap((line, i) => {
    const m = kinds[i] === 'list' && line.match(/^\s*\d+\.\s+(.*)$/);
    if (!m) return [];
    const text = m[1];
    const labelled = UI_STEP_LABEL.test(text);
    if (!labelled && UI_SET_VALUE.test(text)) return []; // "Set `HTTP_PORT` to 8080" edits a file or the environment
    return (labelled && UI_STEP_VERB.test(text)) || UI_STEP_OPENING.test(text) ? [{ line: i + 1, text }] : [];
  });
}

/** Lines outside fenced code that match a pattern. */
const outsideCode = (lines, kinds, re) => lines.filter((l, i) => kinds[i] !== 'code' && re.test(l));

/** Sentences on a line. The Style Guide puts each sentence on its own line, so a line holds at least one. */
const sentences = (line) => Math.max(1, (line.match(/[.?!](\s|$)/g) || []).length);

function finding(check, severity, category, line, evidence) {
  return { check, severity, category, line, evidence: String(evidence).trim().slice(0, 160) };
}

function listPages(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  return fs.readdirSync(target, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(target, e.name);
    if (e.isDirectory()) return listPages(full);
    return e.name.endsWith('.md') ? [full] : [];
  }).sort();
}

function frontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data = {};
  if (!m) return { data, start: 0 };
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return { data, start: m[0].split('\n').length };
}

/** Label each line as fm, code, admonition, blank, heading, table, list, html or prose. */
function classify(lines, start) {
  const kinds = [];
  let inCode = false;
  let inAdmonition = false;
  lines.forEach((raw, i) => {
    const s = raw.trim();
    if (i < start) return kinds.push('fm');
    if (/^(`{3,}|~{3,})/.test(s)) {
      inCode = !inCode;
      return kinds.push('code');
    }
    if (inCode) return kinds.push('code');
    if (/^(!!!|\?\?\?)/.test(s)) {
      inAdmonition = true;
      return kinds.push('admonition');
    }
    if (inAdmonition) {
      if (s === '') return kinds.push('blank');
      if (/^(\s{4}|\t)/.test(raw)) return kinds.push('admonition');
      inAdmonition = false;
    }
    if (s === '') return kinds.push('blank');
    if (s.startsWith('#')) return kinds.push('heading');
    if (s.startsWith('|')) return kinds.push('table');
    if (/^([-*+]|\d+\.)\s/.test(s)) return kinds.push('list');
    if (/^\s{2,}/.test(raw) && kinds[kinds.length - 1] === 'list') return kinds.push('list');
    if (s.startsWith('<') || s.startsWith('![')) return kinds.push('html');
    return kinds.push('prose');
  });
  return kinds;
}

const isTableSeparator = (line) => /^\s*\|[\s:|-]+\|\s*$/.test(line || '');

/** Table header rows: a table line followed by its |---| separator. */
function tableHeaders(lines, kinds) {
  return lines.filter((l, i) => kinds[i] === 'table' && isTableSeparator(lines[i + 1]));
}

// Cross-page duplication (STYLE_GUIDE 2.4 and 2.9, REVIEW_GUIDE section 6). A block shares most of its five-word
// runs with a block on another page. Reviewers confirm or reject each match: the owner keeps it, the other page
// restates it in one sentence and links. A five-word run found on more than TEMPLATE_PAGES pages is a sentence
// template that sibling pages share on purpose (STYLE_GUIDE 2.4), so it is left to the section pass. Only copied
// numbered steps start as an improvement: matching tables, lists and prose are mostly sibling pages that share a
// shape, so they start as polish and the reviewer raises a confirmed copy (REVIEW_GUIDE section 8).
const SHINGLE_WORDS = 5;
const MIN_BLOCK_WORDS = 20;
const MIN_SHINGLES = MIN_BLOCK_WORDS - SHINGLE_WORDS + 1;
const MIN_SHARED = 0.6;
const TEMPLATE_PAGES = 5;
const DRIFTING_KINDS = ['steps'];

/**
 * The comparable blocks of a page: paragraphs, admonition bodies, lists and table rows, as lower-case words with
 * line numbers. Front matter, headings, code, HTML, admonition titles and table headers are left out, and so is a
 * single sentence that links, because that is how a page restates a dependency (STYLE_GUIDE 2.9).
 */
function pageBlocks(text) {
  const lines = text.split('\n');
  const kinds = classify(lines, frontMatter(text).start);
  const blocks = [];
  let cur = null;
  const close = () => {
    const restatement = cur && cur.sentences === 1 && cur.links;
    if (cur && !restatement && cur.words.length >= MIN_BLOCK_WORDS) blocks.push(cur);
    cur = null;
  };
  kinds.forEach((k, i) => {
    const title = k === 'admonition' && /^(!!!|\?\?\?)/.test(lines[i].trim());
    const group = title ? null : { prose: 'prose', admonition: 'admonition', list: 'list', table: 'table' }[k];
    if (cur && cur.group === 'list' && (k === 'blank' || k === 'code')) return; // a list item can hold a blank line or code
    if (!group || (cur && cur.group !== group)) close();
    if (!group) return;
    if (!cur) {
      const kind = group === 'list' ? (/^\s*\d+\.\s/.test(lines[i]) ? 'steps' : 'list') : group === 'table' ? 'table' : 'prose';
      cur = { group, kind, start: i + 1, end: i + 1, words: [], sentences: 0, links: false };
    }
    cur.end = i + 1;
    cur.sentences += sentences(lines[i]);
    cur.links ||= /\]\([^)]+\)/.test(lines[i]);
    if (group === 'table' && (isTableSeparator(lines[i]) || isTableSeparator(lines[i + 1]))) return;
    const words = stripMarkup(lines[i].replace(/^\s*([-*+]|\d+\.)\s+/, '').replace(/`/g, '')).toLowerCase().split(/[^a-z0-9]+/);
    cur.words.push(...words.filter(Boolean));
  });
  close();
  return blocks;
}

/**
 * Duplicate-content candidates for a set of pages ({ page, text }), keyed by page. Each page that shares a block
 * with another page gets one candidate per other page, listing the matching blocks and their lines on both pages.
 */
function duplicateCandidates(pages) {
  const all = pages.flatMap(({ page, text }) => pageBlocks(text).map((b) => {
    const shingles = new Set();
    for (let j = 0; j + SHINGLE_WORDS <= b.words.length; j += 1) shingles.add(b.words.slice(j, j + SHINGLE_WORDS).join(' '));
    return { ...b, page, shingles };
  }));
  const pagesWith = new Map();
  for (const b of all) b.shingles.forEach((s) => (pagesWith.get(s) || pagesWith.set(s, new Set()).get(s)).add(b.page));
  const blocks = all.map((b) => ({ ...b, shingles: new Set([...b.shingles].filter((s) => pagesWith.get(s).size <= TEMPLATE_PAGES)) }))
    .filter((b) => b.shingles.size >= MIN_SHINGLES);
  const index = new Map();
  blocks.forEach((b, id) => b.shingles.forEach((s) => (index.get(s) || index.set(s, []).get(s)).push(id)));
  const shared = new Map();
  for (const ids of index.values()) {
    for (let x = 0; x < ids.length; x += 1) {
      for (let y = x + 1; y < ids.length; y += 1) {
        if (blocks[ids[x]].page === blocks[ids[y]].page) continue;
        const key = ids[x] * blocks.length + ids[y];
        shared.set(key, (shared.get(key) || 0) + 1);
      }
    }
  }
  const byPair = {};
  const lines = (b) => (b.start === b.end ? `${b.start}` : `${b.start}-${b.end}`);
  for (const [key, count] of shared) {
    const a = blocks[Math.floor(key / blocks.length)];
    const b = blocks[key % blocks.length];
    const share = count / Math.min(a.shingles.size, b.shingles.size);
    if (share < MIN_SHARED) continue;
    for (const [mine, theirs] of [[a, b], [b, a]]) {
      (byPair[`${mine.page}\n${theirs.page}`] ||= []).push({ mine, theirs, share: Math.round(share * 100) / 100 });
    }
  }
  const result = {};
  for (const [pair, matches] of Object.entries(byPair)) {
    const [page, other] = pair.split('\n');
    matches.sort((m, n) => m.mine.start - n.mine.start);
    const first = matches[0];
    const drifts = matches.some((m) => DRIFTING_KINDS.includes(m.mine.kind) || DRIFTING_KINDS.includes(m.theirs.kind));
    const f = finding('duplicate-content', drifts ? 'improvement' : 'polish', 'consistency', first.mine.start,
      `${matches.length} block(s) match ${other} lines ${lines(first.theirs)}: ${first.mine.words.slice(0, 12).join(' ')}`);
    f.other = other;
    f.matches = matches.map((m) => ({ lines: lines(m.mine), otherLines: lines(m.theirs), kind: m.mine.kind, share: m.share }));
    (result[page] ||= []).push(f);
  }
  for (const list of Object.values(result)) list.sort((m, n) => m.other.localeCompare(n.other));
  return result;
}

function prepassPage(file, root) {
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  const { data, start } = frontMatter(text);
  const lines = text.split('\n');
  const kinds = classify(lines, start);
  const type = data.type || '';
  const auto = [];
  const candidates = [];
  const text_ = (i) => lines[i].replace(/`[^`]*`/g, '').replace(/\]\([^)]*\)/g, ']');
  const inProse = (i) => ['prose', 'list', 'table', 'admonition', 'heading'].includes(kinds[i]);

  for (const f of structureFindings(text).findings) {
    if (!LINT_CATEGORY[f.rule]) continue;
    const severity = f.rule === 'Procedure' ? 'improvement' : 'polish';
    auto.push(finding(`lint-${f.rule}`, severity, LINT_CATEGORY[f.rule], f.line, f.message));
  }

  // Paragraphs over four sentences (STYLE_GUIDE 2.3). Each sentence starts on its own line.
  const long = [];
  let run = 0;
  let runStart = 0;
  [...kinds, 'blank'].forEach((k, i) => {
    if (k === 'prose') {
      if (run === 0) runStart = i;
      run += sentences(lines[i]);
    } else {
      if (run > MAX_PARAGRAPH_SENTENCES) long.push({ line: runStart + 1, run });
      run = 0;
    }
  });
  if (long.length) {
    auto.push(finding('paragraph-over-four-sentences', long.length >= WIDESPREAD ? 'improvement' : 'polish', 'flow',
      long[0].line, `${long.length} paragraph(s), longest ${Math.max(...long.map((p) => p.run))} sentences`));
  }

  // Troubleshooting written as the three-column table (STYLE_GUIDE section 1)
  const headings = lines.map((l, i) => ({ i, m: kinds[i] === 'heading' && l.match(/^(#+)\s+(.*)$/) }))
    .filter((h) => h.m).map((h) => ({ i: h.i, level: h.m[1].length, text: h.m[2] }));
  const trouble = headings.find((h) => /troubleshoot/i.test(h.text) || /^fix /i.test(h.text));
  if (trouble) {
    const next = headings.find((h) => h.i > trouble.i && h.level <= trouble.level);
    const section = lines.slice(trouble.i, next ? next.i : lines.length).join('\n').toLowerCase();
    if (!['what you see', 'cause', 'what to do'].every((c) => section.includes(c))) {
      auto.push(finding('troubleshooting-not-table', 'improvement', 'structure', trouble.i + 1, lines[trouble.i]));
    }
  }

  // Cross-references introduced with "see" (STYLE_GUIDE section 6)
  const see = lines.map((_, i) => i).filter((i) => inProse(i) && /\b[Ss]ee \[/.test(lines[i]));
  if (see.length) {
    auto.push(finding('link-see-not-refer-to', 'polish', 'structure', see[0] + 1, `${see.length} line(s), first: ${lines[see[0]]}`));
  }

  // Project rules (REVIEW_GUIDE section 3)
  if (!rel.includes('Release_Notes')) {
    const patch = lines.findIndex((l, i) => inProse(i) && /\b2\.3\.\d/.test(text_(i)));
    if (patch >= 0) auto.push(finding('version-patch-number', 'polish', 'consistency', patch + 1, lines[patch]));
  }
  const vPrefix = lines.findIndex((l, i) => inProse(i) && /(?<![\w/])[Vv]2\.\d/.test(text_(i)));
  if (vPrefix >= 0) auto.push(finding('version-v-prefix-in-prose', 'polish', 'consistency', vPrefix + 1, lines[vPrefix]));
  const client = lines.findIndex((l) => /\b(Rinstrum|Vaulta)\b/i.test(l));
  if (client >= 0) auto.push(finding('internal-client-named', 'improvement', 'consistency', client + 1, lines[client]));
  const oldLink = lines.findIndex((l) => /\]\([^)]*Profinity_Version_(1|2\.[0-2])\b/.test(l));
  if (oldLink >= 0) candidates.push(finding('link-to-earlier-version', 'improvement', 'consistency', oldLink + 1, lines[oldLink]));

  // Closing next step (STYLE_GUIDE section 1). Reference pages are exempt (REVIEW_GUIDE section 3).
  if (!NO_NEXT_STEP_TYPES.includes(type)) {
    const last = kinds.map((k, i) => (['prose', 'list', 'table', 'admonition', 'html'].includes(k) ? i : -1)).filter((i) => i >= 0).pop();
    const tail = last === undefined ? '' : lines[last];
    if (!/\]\([^)]+\)/.test(tail)) {
      candidates.push(finding('no-closing-next-step', 'polish', 'reader', (last ?? 0) + 1, tail));
    }
  }

  // Page shape hints (STYLE_GUIDE section 1 and 2.9). Shapes are maximums, so the reviewer rules on each.
  const headers = tableHeaders(lines, kinds);
  const settings = headers.filter((h) => /\|\s*(setting|parameter|field|option|property)\b/i.test(h));
  if (settings.some((h) => !/\|\s*default\b/i.test(h))) {
    candidates.push(finding('settings-table-no-default-column', 'improvement', 'structure', 1,
      `settings table header without a Default column: ${settings.find((h) => !/\|\s*default\b/i.test(h))}`));
  }
  if (type === 'component' && !/```\s*(ya?ml|json)/.test(text)) {
    candidates.push(finding('component-no-example', 'improvement', 'reader', 1, 'component page has no YAML or JSON example'));
  }
  if (['component', 'concept'].includes(type) && !text.includes('```mermaid') && !text.includes('![')) {
    candidates.push(finding('no-diagram', 'polish', 'structure', 1, `${type} page has no diagram`));
  }

  // Negative phrasing (STYLE_GUIDE 2.4): every flagged line, so a fix pass can reach each one
  const negatives = phrasingHits(lines, kinds);
  if (negatives.length) {
    const f = finding('negative-phrasing', negatives.length >= WIDESPREAD ? 'improvement' : 'polish', 'voice',
      negatives[0].line, `${negatives.length} line(s), first: ${negatives[0].text}`);
    f.lines = negatives.map((n) => n.line);
    candidates.push(f);
  }

  // Alt text with a version, a count or a date (STYLE_GUIDE section 3): every flagged image, for the reviewer to rule on
  const volatile = altTexts(lines, kinds).filter((a) => VOLATILE_ALT.some((re) => re.test(a.alt)));
  if (volatile.length) {
    const f = finding('volatile-alt-text', 'polish', 'consistency', volatile[0].line,
      `${volatile.length} image(s), first: ${volatile[0].alt}`);
    f.lines = volatile.map((a) => a.line);
    candidates.push(f);
  }

  // Suggested media: a screenshot for a task with no image, a clip for a long or motion-based task with no video
  const mediaSteps = NO_MEDIA_AREAS.some((area) => rel.split(path.sep).join('/').includes(area)) ? [] : uiSteps(lines, kinds);
  if (mediaSteps.length >= MIN_UI_STEPS) {
    const manual = NEEDS_EXTERNAL.test(lines.filter((l, i) => kinds[i] !== 'code').join('\n'));
    if (!outsideCode(lines, kinds, /!\[|<img|<figure/i).length) {
      const at = mediaSteps.find((st) => SCREEN_OPENING_VERB.test(st.text)) || mediaSteps[0];
      const stepNo = Number(lines[at.line - 1].match(/\d+/)[0]);
      const message = `${mediaSteps.length} UI steps and no image: a screenshot likely belongs at step ${stepNo}, ${at.text}`;
      const long = mediaSteps.length >= LONG_UI_STEPS && !manual;
      candidates.push(finding('missing-screenshot', long ? 'improvement' : 'polish', 'reader', at.line,
        manual ? `Manual capture likely: ${message}` : message));
    }
    const motion = [...new Set((outsideCode(lines, kinds, MOTION_PATTERN).join('\n').match(new RegExp(MOTION_SOURCE, 'gi')) || []).map((w) => w.toLowerCase()))];
    if (mediaSteps.length >= VIDEO_UI_STEPS && motion.length && !outsideCode(lines, kinds, /<video/i).length) {
      const message = `${mediaSteps.length} UI steps and motion words (${motion.join(', ')}): a short clip would supplement, never replace, the written steps`;
      candidates.push(finding('missing-video', 'polish', 'reader', mediaSteps[0].line, manual ? `Manual capture likely: ${message}` : message));
    }
  }

  return { page: rel, type, words: text.split(/\s+/).length, auto, candidates };
}

/** Every flagged sentence with the lines either side, for the phrasing sweep (REVIEW_GUIDE.md section 10). */
function phrasing(out, target) {
  const root = defaultRoot;
  const items = listPages(target || root).flatMap((file) => {
    const text = fs.readFileSync(file, 'utf8');
    const lines = text.split('\n');
    const kinds = classify(lines, frontMatter(text).start);
    return phrasingHits(lines, kinds).map((h) => ({
      page: path.relative(root, file), line: h.line, patterns: h.patterns, text: h.text,
      before: (lines[h.line - 2] || '').trim(), after: (lines[h.line] || '').trim(),
    }));
  });
  fs.writeFileSync(out, JSON.stringify(items, null, 1));
  console.log(`${items.length} lines flagged on ${new Set(items.map((i) => i.page)).size} pages -> ${out}`);
}

/** The pre-pass for every page under target, with the cross-page duplicate candidates added to each page. */
function prepassAll(target, root = defaultRoot) {
  const files = listPages(target);
  const results = files.map((f) => prepassPage(f, root));
  const duplicates = duplicateCandidates(files.map((f) => ({ page: path.relative(root, f), text: fs.readFileSync(f, 'utf8') })));
  for (const r of results) r.candidates.push(...(duplicates[r.page] || []));
  return results;
}

function prepass(out, target) {
  const results = prepassAll(target || defaultRoot);
  fs.writeFileSync(out, JSON.stringify(results, null, 1));
  const count = (key) => results.reduce((n, r) => n + r[key].length, 0);
  console.log(`${results.length} pages, ${count('auto')} auto findings, ${count('candidates')} candidates -> ${out}`);
}

/**
 * Apply accepted phrasing rewrites: an array of { page, line, original, rewrite }. A line is replaced only while it
 * still matches `original`, keeping its indent, so an edit made since the sweep is never overwritten.
 */
function applyPhrasing(decisionsFile, root = defaultRoot) {
  const decisions = JSON.parse(fs.readFileSync(decisionsFile, 'utf8'));
  const byPage = {};
  for (const d of decisions) (byPage[d.page] ||= []).push(d);
  const skipped = [];
  let applied = 0;
  for (const [page, items] of Object.entries(byPage)) {
    const file = path.join(root, page);
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    for (const d of items) {
      const current = lines[d.line - 1];
      if (current === undefined || current.trim() !== d.original.trim() || !d.rewrite || !d.rewrite.trim()) {
        skipped.push(`${page}:${d.line}`);
        continue;
      }
      lines[d.line - 1] = current.match(/^\s*/)[0] + d.rewrite.trim();
      applied += 1;
    }
    fs.writeFileSync(file, lines.join('\n'));
  }
  console.log(`${applied} lines rewritten on ${Object.keys(byPage).length} pages`);
  if (skipped.length) console.warn(`Skipped, line changed since the sweep or no rewrite:\n  ${skipped.join('\n  ')}`);
  return { applied, skipped };
}

/** Score one page from its findings (REVIEW_GUIDE section 8). */
function scorePage(findings, { judged = Object.keys(CATEGORIES).filter((c) => c !== 'visual'), noPurpose = false } = {}) {
  const scores = Object.fromEntries(judged.map((c) => [c, CATEGORIES[c]]));
  for (const f of findings) {
    if (!(f.category in scores)) continue;
    scores[f.category] = Math.max(0, scores[f.category] - DEDUCTION[f.severity]);
  }
  const available = judged.reduce((n, c) => n + CATEGORIES[c], 0);
  const earned = Object.values(scores).reduce((n, v) => n + v, 0);
  let score = Math.round((earned / available) * 100);
  const blockers = findings.filter((f) => f.severity === 'blocker').length;
  if (blockers === 1) score = Math.min(score, 69);
  if (blockers >= 2) score = Math.min(score, 49);
  if (noPurpose) score = Math.min(score, 39);
  return { scores, score, band: BANDS.find(([min]) => score >= min)[1], provisional: !judged.includes('visual') };
}

/**
 * Merge every review of a page (page review, blocker pass) into one. A blocker-pass finding with
 * `upgrades` replaces the page-review finding of that title (REVIEW_GUIDE.md section 10).
 */
function mergeReviews(reviews) {
  const merged = {};
  for (const r of reviews) {
    const m = merged[r.page] ||= { page: r.page, findings: [], queries: [], note: '', noPurpose: false };
    for (const f of r.findings || []) {
      if (f.upgrades) m.findings = m.findings.filter((x) => x.title !== f.upgrades);
      m.findings.push(f);
    }
    m.queries.push(...(r.queries || []));
    m.note ||= r.note || '';
    m.noPurpose ||= Boolean(r.noPurpose);
  }
  return merged;
}

function sectionOf(page) {
  return page.includes(path.sep) ? page.split(path.sep)[0] : 'Home';
}

// REVIEW_GUIDE.md section 8, Section score: a large section is not penalised for its size.
const SECTION_DEDUCTION_LIMIT = 30;
const SECTION_BLOCKER_SHARE = 0.2;

/** Score a set of reviews against the pre-pass: pages best to worst, and sections (REVIEW_GUIDE section 8). */
function scoreReviews(pre, reviews) {
  const sectionFindings = reviews.filter((r) => r.section);
  const unknown = reviews.flatMap((r) => (r.findings || []).filter((f) => !(f.category in CATEGORIES) || !(f.severity in DEDUCTION))
    .map((f) => `${r.page || r.section}: ${f.severity}/${f.category} "${f.title}"`));
  if (unknown.length) console.warn(`Not scored, unknown category or severity:\n  ${unknown.join('\n  ')}`);
  const pages = Object.values(mergeReviews(reviews.filter((r) => r.page))).map((r) => {
    const auto = (pre[r.page] && pre[r.page].auto) || [];
    const findings = [...auto, ...r.findings];
    return { page: r.page, type: (pre[r.page] || {}).type, findings, queries: r.queries, note: r.note,
      ...scorePage(findings, { noPurpose: r.noPurpose }) };
  }).sort((a, b) => b.score - a.score || a.page.localeCompare(b.page));

  const sections = {};
  for (const p of pages) (sections[sectionOf(p.page)] ||= []).push(p);
  const sectionRows = Object.entries(sections).map(([name, ps]) => {
    const own = sectionFindings.filter((s) => s.section === name).flatMap((s) => s.findings || []);
    const pageMean = Math.round(ps.reduce((n, p) => n + p.score, 0) / ps.length);
    let s = pageMean - Math.min(SECTION_DEDUCTION_LIMIT, own.reduce((n, f) => n + DEDUCTION[f.severity], 0));
    const withBlocker = ps.filter((p) => p.findings.some((f) => f.severity === 'blocker')).length;
    if (own.some((f) => f.severity === 'blocker') || withBlocker / ps.length >= SECTION_BLOCKER_SHARE) {
      s = Math.min(s, 69);
    }
    const lowest = ps[ps.length - 1];
    return { name, pages: ps.length, pageMean, sectionFindings: own.length, score: Math.max(0, s),
      lowest: `${lowest.page} (${lowest.score})` };
  }).sort((a, b) => b.score - a.score);
  return { pages, sectionRows };
}

function writeScores({ pages, sectionRows }, out, jsonOut) {
  const count = (p, sev) => p.findings.filter((f) => f.severity === sev).length;
  const md = [
    '# Documentation review scores', '',
    `Pages scored: ${pages.length}. Scores are provisional where visual flow was not judged.`, '',
    '## Sections', '', '| Section | Pages | Page mean | Section findings | Score | Lowest page |', '|---|---|---|---|---|---|',
    ...sectionRows.map((s) => `| ${s.name} | ${s.pages} | ${s.pageMean} | ${s.sectionFindings} | ${s.score} | ${s.lowest} |`), '',
    '## Pages, best to worst', '', '| Rank | Page | Type | Score | Band | Blockers | Improvements | Polish |', '|---|---|---|---|---|---|---|---|',
    ...pages.map((p, i) => `| ${i + 1} | ${p.page} | ${p.type || ''} | ${p.score} | ${p.band} | ${count(p, 'blocker')} | ${count(p, 'improvement')} | ${count(p, 'polish')} |`),
    '',
  ].join('\n');
  fs.writeFileSync(out, md);
  if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify({ sections: sectionRows, pages }, null, 1));
  console.log(`${pages.length} pages scored -> ${out}`);
}

function score(prepassFile, findingsFiles, out, jsonOut) {
  const pre = Object.fromEntries(JSON.parse(fs.readFileSync(prepassFile, 'utf8')).map((p) => [p.page, p]));
  const reviews = findingsFiles.flatMap((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
  writeScores(scoreReviews(pre, reviews), out, jsonOut);
}

if (require.main === module) {
  const [command, ...args] = process.argv.slice(2);
  const flag = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? args.splice(i, 2)[1] : undefined;
  };
  if (command === 'prepass' && args[0]) {
    prepass(args[0], args[1]);
  } else if (command === 'phrasing' && args[0]) {
    phrasing(args[0], args[1]);
  } else if (command === 'apply-phrasing' && args[0]) {
    applyPhrasing(args[0]);
  } else if (command === 'score') {
    const out = flag('--out');
    const jsonOut = flag('--json');
    if (!out || args.length < 2) {
      console.error('Usage: review-pages.js score <prepass.json> <findings.json>... --out <ranking.md> [--json <scores.json>]');
      process.exit(2);
    }
    score(args[0], args.slice(1), out, jsonOut);
  } else {
    console.error('Usage: review-pages.js prepass <out.json> [file-or-folder] | phrasing <out.json> [file-or-folder] | apply-phrasing <decisions.json> | score <prepass.json> <findings.json>... --out <ranking.md>');
    process.exit(2);
  }
}

module.exports = { prepassPage, prepassAll, duplicateCandidates, scorePage, scoreReviews, writeScores, mergeReviews, classify, phrasingHits, applyPhrasing, CATEGORIES, DEDUCTION };
