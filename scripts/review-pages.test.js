const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { prepassPage, prepassAll, scorePage, mergeReviews, phrasingHits, applyPhrasing, scoreReviews } = require('./review-pages');

// Rules: REVIEW_GUIDE.md section 8 (scoring model) and section 11 (running a review with agents).

const f = (severity, category) => ({ severity, category });

test('a page with no findings scores 100 and is provisional without visual flow', () => {
  const result = scorePage([]);
  assert.strictEqual(result.score, 100);
  assert.strictEqual(result.band, 'Ready');
  assert.strictEqual(result.provisional, true);
});

test('deductions are 10, 4 and 1, scaled over the 90 points judged', () => {
  const result = scorePage([f('improvement', 'reader'), f('polish', 'voice'), f('polish', 'voice')]);
  assert.strictEqual(result.scores.reader, 21);
  assert.strictEqual(result.scores.voice, 13);
  assert.strictEqual(result.score, Math.round((84 / 90) * 100));
});

test('a category cannot go below zero', () => {
  const result = scorePage(Array(5).fill(f('improvement', 'flow')));
  assert.strictEqual(result.scores.flow, 0);
});

test('one blocker caps the page at 69, two at 49, and no purpose at 39', () => {
  assert.strictEqual(scorePage([f('blocker', 'reader')]).score, 69);
  assert.strictEqual(scorePage([f('blocker', 'reader'), f('blocker', 'audience')]).score, 49);
  assert.strictEqual(scorePage([], { noPurpose: true }).score, 39);
});

test('a blocker pass adds blockers and upgrades a lower finding of the same title', () => {
  const merged = mergeReviews([
    { page: 'A.md', findings: [{ title: 'Example omits toType', severity: 'polish', category: 'reader' }], queries: ['q1'] },
    { page: 'A.md', findings: [
      { title: 'Example omits toType', severity: 'blocker', category: 'reader', upgrades: 'Example omits toType' },
      { title: 'Step 3 names no control', severity: 'blocker', category: 'reader' },
    ] },
  ])['A.md'];
  assert.deepStrictEqual(merged.findings.map((x) => x.severity), ['blocker', 'blocker']);
  assert.deepStrictEqual(merged.queries, ['q1']);
  assert.strictEqual(scorePage(merged.findings).score, 49);
});

test('the prepass flags long paragraphs, prose troubleshooting and a missing Default column', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-'));
  const file = path.join(dir, 'Thing.md');
  fs.writeFileSync(file, [
    '---', 'title: Thing', 'type: component', 'owner: Documentation', 'last_reviewed: 2026-10-31',
    'description: "Configure the thing component so that it reads tags and reports its state on a dashboard."', '---', '',
    '# Thing', '', 'One.', 'Two.', 'Three.', 'Four.', 'Five.', '',
    '## Settings', '', '| Setting | Purpose |', '|---|---|', '| **Mode** | Defaults to A. |', '',
    '## Troubleshooting', '', 'If it fails, check the log.', '',
  ].join('\n'));
  const result = prepassPage(file, dir);
  const checks = [...result.auto, ...result.candidates].map((x) => x.check);
  for (const expected of ['paragraph-over-four-sentences', 'troubleshooting-not-table',
    'settings-table-no-default-column', 'component-no-example', 'no-closing-next-step']) {
    assert.ok(checks.includes(expected), `${expected} in ${checks.join(', ')}`);
  }
});

// Rule: STYLE_GUIDE.md 2.4, "State what the product does, not what it does not do".
const flagged = (line, kind = 'prose') => phrasingHits([line], [kind]).flatMap((h) => h.patterns);

test('the Style Guide examples of negative phrasing are flagged', () => {
  assert.deepStrictEqual(flagged('An installation that is not a Desktop host, and has never had a licence, starts a trial.'), ['double-negative']);
  assert.ok(flagged('Licensing works offline, with no activation step.').includes('negative-for-positive'));
  assert.ok(flagged('The sender does not start until a collection is selected.').includes('negative-condition'));
  assert.ok(flagged('In the last five states in the table, the instance falls back.').includes('position-reference'));
});

test('positive sentences, UI labels, quoted output and one-word table cells are not flagged', () => {
  assert.deepStrictEqual(flagged('The sender starts once a collection is selected.'), []);
  assert.deepStrictEqual(flagged('Select **Not licensed** to filter the list, and read "No license file." in the log.'), []);
  assert.deepStrictEqual(flagged('| `rows` | number | No | None | Rows shown per page |', 'table'), []);
  assert.deepStrictEqual(flagged('    no = 1', 'code'), []);
  assert.deepStrictEqual(flagged('| Two-Factor Authentication for every user | :material-close-circle-outline:{ .edition-icon--no title="Not included" } | :material-close-circle-outline:{ .edition-icon--no title="Not included" } |', 'table'), []);
});

test('the prepass lists every negative-phrasing line on a page', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-'));
  const file = path.join(dir, 'Neg.md');
  fs.writeFileSync(file, ['---', 'title: Neg', 'type: reference', '---', '', '# Neg', '',
    'It works with no network.', 'It does not start until configured.', 'It is fine.', 'Nothing is not shown.', ''].join('\n'));
  const neg = prepassPage(file, dir).candidates.find((c) => c.check === 'negative-phrasing');
  assert.deepStrictEqual(neg.lines, [8, 9, 11]);
  assert.strictEqual(neg.severity, 'improvement');
});

test('accepted rewrites replace only lines that still match the original, keeping the indent', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-'));
  fs.writeFileSync(path.join(dir, 'A.md'), ['# A', '', '1. Save.', '   It does not start until saved.', 'Edited since the sweep.', ''].join('\n'));
  const decisions = path.join(dir, 'decisions.json');
  fs.writeFileSync(decisions, JSON.stringify([
    { page: 'A.md', line: 4, original: 'It does not start until saved.', rewrite: 'It starts once saved.' },
    { page: 'A.md', line: 5, original: 'It has no network.', rewrite: 'It works offline.' },
  ]));
  const result = applyPhrasing(decisions, dir);
  assert.strictEqual(result.applied, 1);
  assert.deepStrictEqual(result.skipped, ['A.md:5']);
  const lines = fs.readFileSync(path.join(dir, 'A.md'), 'utf8').split('\n');
  assert.strictEqual(lines[3], '   It starts once saved.');
  assert.strictEqual(lines[4], 'Edited since the sweep.');
});

test('a reference page is not asked for a closing next step', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-'));
  const file = path.join(dir, 'Ref.md');
  fs.writeFileSync(file, ['---', 'title: Ref', 'type: reference', '---', '', '# Ref', '', 'A fact.', ''].join('\n'));
  const checks = prepassPage(file, dir).candidates.map((x) => x.check);
  assert.ok(!checks.includes('no-closing-next-step'));
});

// Rule: REVIEW_GUIDE.md section 8, Section score.
test('one blocker does not cap a large section, and many blockers do', () => {
  const page = (name, findings) => ({ page: name, findings });
  const pre = {};
  const clean = Array.from({ length: 9 }, (_, i) => ({ page: `S/P${i}.md`, findings: [] }));
  const one = scoreReviews(pre, [...clean, { page: 'S/Bad.md', findings: [{ severity: 'blocker', category: 'reader', title: 't' }] }]);
  assert.ok(one.sectionRows[0].score > 69);
  const many = scoreReviews(pre, [...clean.slice(0, 7),
    ...['A', 'B', 'C'].map((n) => page(`S/${n}.md`, [{ severity: 'blocker', category: 'reader', title: 't' }]))]);
  assert.strictEqual(many.sectionRows[0].score, 69);
});

test('section-level deductions stop at 30 points', () => {
  const pre = {};
  const result = scoreReviews(pre, [{ page: 'S/A.md', findings: [] },
    { section: 'S', findings: Array.from({ length: 10 }, () => ({ severity: 'improvement', category: 'consistency', title: 't' })) }]);
  assert.strictEqual(result.sectionRows[0].score, 70);
});

// Rule: STYLE_GUIDE.md 2.4 and 2.9 (one home per fact; restate a dependency in one line and link to the owner),
// REVIEW_GUIDE.md section 6 and the duplication severities in section 8.
const page = (title, body) => ['---', `title: ${title}`, 'type: task',
  'description: "Shared front matter text that every page in this test repeats word for word on purpose."', '---', '',
  `# ${title}`, '', ...body, ''].join('\n');
const SETUP_STEPS = [
  '1. Open **Administration > Licensing** and select **Add licence** to start the licence wizard.',
  '2. Paste the licence key you received from Prohelion into the **Licence key** field and select **Next**.',
  '3. Check that the edition and the expiry date shown match the order you placed, then select **Activate**.',
  '4. Restart the Profinity service so that the licensed components load with their new limits.',
];
const duplicates = (results, name) => results.find((r) => r.page === name).candidates.filter((c) => c.check === 'duplicate-content');
const writePages = (pages) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-dup-'));
  for (const [name, text] of Object.entries(pages)) fs.writeFileSync(path.join(dir, name), text);
  return dir;
};

test('@business a page that copies another page\'s setup steps is flagged, and a page that links to the owner in one sentence is not', () => {
  const dir = writePages({
    'Install_Licence.md': page('Install a licence', ['Install a licence to unlock the components your edition includes.', '', ...SETUP_STEPS]),
    'Set_Up_Pumps.md': page('Set up pump monitoring', ['Before you add a pump, install a licence.', '',
      ...SETUP_STEPS.map((s) => s.replace('Prohelion', 'your supplier')), '', 'Then add the pump component.']),
    'Set_Up_Motors.md': page('Set up motor monitoring', [
      'Motor monitoring needs a licence: [install a licence](Install_Licence.md) before you add a motor.', '',
      'Then add the motor component.']),
  });
  const results = prepassAll(dir, dir);
  const copied = duplicates(results, 'Set_Up_Pumps.md');
  assert.strictEqual(copied.length, 1);
  assert.strictEqual(copied[0].other, 'Install_Licence.md');
  assert.strictEqual(copied[0].severity, 'improvement');
  assert.deepStrictEqual(duplicates(results, 'Install_Licence.md').map((c) => c.other), ['Set_Up_Pumps.md']);
  assert.deepStrictEqual(duplicates(results, 'Set_Up_Motors.md'), []);
});

test('a duplicate candidate gives the approximate lines on both pages', () => {
  const dir = writePages({
    'A.md': page('A', ['Intro line for page A.', '', ...SETUP_STEPS]),
    'B.md': page('B', ['Intro line for page B that is a little longer.', '', 'Another paragraph here.', '', ...SETUP_STEPS]),
  });
  const [dup] = duplicates(prepassAll(dir, dir), 'B.md');
  assert.deepStrictEqual(dup.matches.map((m) => [m.lines, m.otherLines, m.kind]), [['13-16', '11-14', 'steps']]);
  assert.strictEqual(dup.line, 13);
});

const PUMP_TABLE = ['| Setting | Type | Default | Effect |', '|---|---|---|---|',
  '| **Poll interval** | number | 1000 | How often, in milliseconds, the component reads the pump controller over the network |',
  '| **Retry count** | number | 3 | How many times the component retries a failed read before it marks the pump offline |'];

test('a copied table, paragraph or bullet list is a polish candidate, and only copied numbered steps start as an improvement', () => {
  const paragraph = ['A pump that reports a pressure outside its normal band raises an alert on the dashboard,',
    'and the alert stays visible until an operator acknowledges it from the alerts panel on the same screen.'];
  const bullets = ['- The pump controller must be reachable from the Profinity host over the plant network at all times.',
    '- The controller firmware must report pressure and flow in the units the dashboard expects to display.'];
  const dir = writePages({
    'Table_Owner.md': page('Table owner', [...PUMP_TABLE]),
    'Table_Copy.md': page('Table copy', ['The settings are as follows.', '', ...PUMP_TABLE]),
    'Para_Owner.md': page('Para owner', [...paragraph]),
    'Para_Copy.md': page('Para copy', ['Something different first.', '', ...paragraph]),
    'List_Owner.md': page('List owner', [...bullets]),
    'List_Copy.md': page('List copy', ['Check these first.', '', ...bullets]),
  });
  const results = prepassAll(dir, dir);
  const t = duplicates(results, 'Table_Copy.md');
  assert.deepStrictEqual(t.map((c) => [c.other, c.severity, c.category, c.matches[0].kind]),
    [['Table_Owner.md', 'polish', 'consistency', 'table']]);
  const p = duplicates(results, 'Para_Copy.md');
  assert.deepStrictEqual(p.map((c) => [c.other, c.severity, c.matches[0].kind]), [['Para_Owner.md', 'polish', 'prose']]);
  const l = duplicates(results, 'List_Copy.md');
  assert.deepStrictEqual(l.map((c) => [c.other, c.severity, c.matches[0].kind]), [['List_Owner.md', 'polish', 'list']]);
});

test('@business two sibling pages with a similar settings table are polish, and a page that copies another page\'s numbered steps is an improvement', () => {
  const dir = writePages({
    'Pump_Monitor.md': page('Pump monitor', ['The pump monitor reads a pump controller.', '', ...PUMP_TABLE]),
    'Compressor_Monitor.md': page('Compressor monitor', ['The compressor monitor reads a compressor controller.', '',
      ...PUMP_TABLE.map((l) => l.replace(/pump/g, 'compressor'))]),
    'Install_Licence.md': page('Install a licence', ['Install a licence to unlock the components your edition includes.', '', ...SETUP_STEPS]),
    'Set_Up_Pumps.md': page('Set up pump monitoring', ['Before you add a pump, install a licence.', '', ...SETUP_STEPS]),
  });
  const results = prepassAll(dir, dir);
  const siblings = duplicates(results, 'Compressor_Monitor.md');
  assert.deepStrictEqual(siblings.map((c) => [c.other, c.severity]), [['Pump_Monitor.md', 'polish']]);
  const copied = duplicates(results, 'Set_Up_Pumps.md');
  assert.deepStrictEqual(copied.map((c) => [c.other, c.severity]), [['Install_Licence.md', 'improvement']]);
});

test('front matter, code blocks, admonition titles, table headers and short blocks are not compared', () => {
  const shared = [
    '!!! note "Licence required for this feature on every edition of the product"', '',
    '    Short body one.', '',
    '| Setting | Type | Default | Effect |', '|---|---|---|---|', '| **X** | number | 1 | Short |', '',
    'Refer to the pump monitoring guide for the full list of settings.', '',
    '```yaml', 'pump:', '  pollInterval: 1000', '  retryCount: 3', '  address: 192.168.1.10', '  name: Main pump controller on the north side', '```',
  ];
  const dir = writePages({ 'One.md': page('One', shared), 'Two.md': page('Two', shared.map((l) => l.replace('Short body one.', 'Short body two.').replace('| **X** |', '| **Y** |'))) });
  const results = prepassAll(dir, dir);
  assert.deepStrictEqual(duplicates(results, 'One.md'), []);
  assert.deepStrictEqual(duplicates(results, 'Two.md'), []);
});

test('@business a dependency restated in one sentence with a link to its owner is not flagged, however long the sentence', () => {
  const rule = 'Every pump component needs the Industrial Protocols licensed component group before it can read the controller over the plant network';
  const dir = writePages({
    'Licensing.md': page('Licensing', [`${rule}, and the licence is installed from the Licensing page.`, 'A second sentence about editions.']),
    'Pump.md': page('Pump', [`${rule}, as [Licensing](Licensing.md) explains.`]),
  });
  assert.deepStrictEqual(duplicates(prepassAll(dir, dir), 'Pump.md'), []);
});

test('a sentence template repeated across many sibling pages is not flagged, so the section pass judges it once', () => {
  const template = ['Replace the token placeholder with a token for a user who holds the permission in the table,',
    'and use the address that users type to reach Profinity in place of the local address shown in the example.'];
  const pages = Object.fromEntries(['A', 'B', 'C', 'D', 'E', 'F'].map((n) => [`${n}_API.md`, page(`${n} API`, template)]));
  const dir = writePages(pages);
  const results = prepassAll(dir, dir);
  assert.ok(results.every((r) => !r.candidates.some((c) => c.check === 'duplicate-content')));
});

// Rule: STYLE_GUIDE.md section 3, Images and diagrams: alt text carries no counts, version numbers or dates,
// because they go stale at every screenshot refresh. Plan: automated documentation screenshots, wave 1.
const altPage = (body) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-alt-'));
  const file = path.join(dir, 'Screens.md');
  fs.writeFileSync(file, ['---', 'title: Screens', 'type: reference', '---', '', '# Screens', '', ...body, ''].join('\n'));
  return prepassPage(file, dir);
};
const volatileAlt = (result) => result.candidates.find((c) => c.check === 'volatile-alt-text');

test('@business a screenshot whose alt text names a version, a page count or a date is put to the reviewer to confirm', () => {
  const result = altPage([
    '![The welcome page, headed "Welcome to Profinity Version 2.3", with Help shortcuts.](images/homepage.png)', '',
    '![The Alerts page, History tab, with a table of Warning alerts, shown as page 1 of 21.](images/alerts.png)', '',
    '![The Alerts Log filtered to alerts raised on 2026-10-14.](images/log.png)', '',
    '![The Alerts page, History tab, with a table of Warning alerts marked Active or Cleared.](images/alerts-clean.png)',
  ]);
  const candidate = volatileAlt(result);
  assert.ok(candidate, 'volatile-alt-text candidate raised');
  assert.deepStrictEqual(candidate.lines, [8, 10, 12]);
  assert.ok(!result.auto.some((a) => a.check === 'volatile-alt-text'), 'a candidate, not an auto finding');
});

test('alt text with a patch number, a v-prefixed version, page N or a written date is flagged', () => {
  for (const alt of ['About dialog showing 2.3.1', 'The v2 sign-in page', 'The V2.3 about box', 'Tag list on page 3', 'Report for 14 October 2026', 'Report for October 2026']) {
    assert.ok(volatileAlt(altPage([`![${alt}](images/x.png)`])), alt);
  }
});

test('@business alt text that only says what the image shows, including numbers that are part of it, is not flagged', () => {
  const result = altPage([
    '![The BMU dashboard with cell voltages for CMU 1 to 15 and a 12.00 V supply gauge.](images/bmu.png)', '',
    '![V1 and V2 tools connected to one Virtual Bridge.](images/bridge.png)', '',
    'Profinity 2.3 shows page 1 of 21 in the alerts history.', '',
    '```markdown', '![Welcome to Profinity Version 2.3](images/homepage.png)', '```',
  ]);
  assert.strictEqual(volatileAlt(result), undefined);
});

test('a line listed in phrasing-keep.json is not flagged again', () => {
  const kept = JSON.parse(fs.readFileSync(path.join(__dirname, 'phrasing-keep.json'), 'utf8'))[0];
  assert.deepStrictEqual(phrasingHits([kept], ['prose']), []);
});

// Suggested media (REVIEW_GUIDE.md pre-pass candidates `missing-screenshot` and `missing-video`).
const mediaPage = (body, rel = 'Set_Up_Pumps.md') => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-media-'));
  const file = path.join(dir, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, ['---', 'title: Set up pumps', 'type: task', '---', '', '# Set up pumps', '', ...body, ''].join('\n'));
  return prepassPage(file, dir);
};
const candidate = (result, check) => result.candidates.find((c) => c.check === check);
const steps = (n) => Array.from({ length: n }, (_, i) => `${i + 1}. Select **Option ${i + 1}**.`);

test('@business a task with three or more steps in the app and no image is offered a screenshot, as polish', () => {
  const result = mediaPage(['1. Open **Settings**.', '2. Select **Components**.', '3. Click **Add**.']);
  const c = candidate(result, 'missing-screenshot');
  assert.ok(c, 'missing-screenshot candidate raised');
  assert.strictEqual(c.severity, 'polish');
  assert.match(c.evidence, /3 UI steps/);
  assert.strictEqual(c.line, 8, 'points at the first step that opens a screen');
  assert.ok(!result.auto.some((a) => a.check === 'missing-screenshot'), 'a candidate, not an auto finding');
});

test('@business a long task in the app with no image is an improvement', () => {
  assert.strictEqual(candidate(mediaPage(steps(6)), 'missing-screenshot').severity, 'improvement');
  assert.strictEqual(candidate(mediaPage(steps(5)), 'missing-screenshot').severity, 'polish');
});

test('the screenshot is suggested at the first step that opens a screen, dialog or tab', () => {
  const c = candidate(mediaPage(['1. Check the cable is plugged in.', '2. Open the **Alerts** page.', '3. Select **Add**.', '4. Enter a **Name**.']), 'missing-screenshot');
  assert.strictEqual(c.line, 9);
  assert.match(c.evidence, /step 2/);
});

test('a step counts when it holds a bold label and an action verb, or starts with one', () => {
  const result = mediaPage(['1. Press the **Start** button.', '2. Turn on the pump.', '3. Go to the Alerts page.', '4. The **Status** column shows the result.', '5. Wait for the pump to settle.']);
  assert.match(candidate(result, 'missing-screenshot').evidence, /3 UI steps/);
});

test('fewer than three steps never qualifies, and nor do steps inside fenced code', () => {
  assert.strictEqual(candidate(mediaPage(steps(2)), 'missing-screenshot'), undefined);
  assert.strictEqual(candidate(mediaPage(['```markdown', ...steps(6), '```']), 'missing-screenshot'), undefined);
});

test('@business a page that already has an image is not offered a screenshot', () => {
  for (const image of ['![The Settings page.](images/a.png)', '<img src="images/a.png" alt="Settings">', '<figure><img src="a.png"></figure>']) {
    assert.strictEqual(candidate(mediaPage([image, '', ...steps(6)]), 'missing-screenshot'), undefined, image);
  }
  assert.ok(candidate(mediaPage(['```markdown', '![x](a.png)', '```', '', ...steps(6)]), 'missing-screenshot'), 'an image in a code sample is not an image');
});

test('release notes, earlier versions and the API pages are left alone', () => {
  for (const rel of ['Release_Notes/2.3.md', 'Previous_Versions/Old.md', 'Integrating_to_Profinity/APIs/First_API_Call.md']) {
    const result = mediaPage([...steps(8), 'You can drag and drop the rows.'], rel);
    assert.strictEqual(candidate(result, 'missing-screenshot'), undefined, rel);
    assert.strictEqual(candidate(result, 'missing-video'), undefined, rel);
  }
});

test('@business a page whose steps cannot be captured by the screenshot tool says a manual capture is likely, as polish', () => {
  for (const word of ['SSO', 'SAML', 'installer', 'mobile app', 'API key', 'AI provider', 'Peak adapter']) {
    const c = candidate(mediaPage([`Set up ${word} first.`, '', ...steps(8)]), 'missing-screenshot');
    assert.match(c.evidence, /^Manual capture likely:/, word);
    assert.strictEqual(c.severity, 'polish', word);
  }
});

test('@business a long task with drag, reorder or live behaviour and no video is offered a clip, as polish', () => {
  const result = mediaPage(['![The page.](images/a.png)', '', 'Drag a tile to reorder the dashboard.', '', ...steps(5)]);
  const c = candidate(result, 'missing-video');
  assert.ok(c, 'missing-video candidate raised');
  assert.strictEqual(c.severity, 'polish');
  assert.match(c.evidence, /drag/);
  assert.match(c.evidence, /reorder/);
  assert.match(c.evidence, /supplement, never replace, the written steps/);
});

test('a task with fewer than five steps, or with no motion words, is not offered a clip', () => {
  assert.strictEqual(candidate(mediaPage(['Drag a tile.', '', ...steps(4)]), 'missing-video'), undefined);
  assert.strictEqual(candidate(mediaPage(['Set the name.', '', ...steps(8)]), 'missing-video'), undefined);
});

test('a page that already has a video is not offered a clip', () => {
  assert.strictEqual(candidate(mediaPage(['<video src="video/a.mp4" controls></video>', '', 'Drag a tile.', '', ...steps(8)]), 'missing-video'), undefined);
});

test('a page with a video but no image still gets the screenshot suggestion, and the clip and screenshot are independent', () => {
  const result = mediaPage(['<video src="video/a.mp4" controls></video>', '', ...steps(4)]);
  assert.ok(candidate(result, 'missing-screenshot'));
  const noMotion = mediaPage(['![x](a.png)', '', 'Drag a tile.', '', ...steps(5)]);
  assert.strictEqual(candidate(noMotion, 'missing-screenshot'), undefined);
  assert.ok(candidate(noMotion, 'missing-video'));
});

// False positives found by reading flagged pages in docs/Software/Profinity.
test('a page that only says a value changes, or a drop-down list, or a short-lived token, is not offered a clip', () => {
  for (const line of ['The value changes when you save.', 'Pick one from the drop-down list.', 'The token is short-lived.', 'Move the file to the folder.', 'It reads live data from the bus.', 'A viewer is someone who only watches the system.']) {
    assert.strictEqual(candidate(mediaPage([line, '', ...steps(8)]), 'missing-video'), undefined, line);
  }
  assert.ok(candidate(mediaPage(['Watch the tile update.', '', ...steps(8)]), 'missing-video'), 'watch the tile counts');
  assert.match(candidate(mediaPage(['The tile shows a live preview.', '', ...steps(8)]), 'missing-video').evidence, /live preview/);
});

test('a step that sets a value in a file or the environment is not a step in the app', () => {
  const result = mediaPage(['1. Set `HTTP_PORT` to `8080` in the environment.', '2. Add the variable under **User** variables.', '3. Select **Restart**.']);
  assert.strictEqual(candidate(result, 'missing-screenshot'), undefined);
  assert.ok(candidate(mediaPage(['1. Set **Name** to `Pump`.', '2. Select **Save**.', '3. Open **Alerts**.']), 'missing-screenshot'), 'a labelled set step still counts');
});
