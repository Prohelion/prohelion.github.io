const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { spawnSync } = require('child_process');
const { structureFindings } = require('./lint-docs');

const script = path.join(__dirname, 'lint-docs.js');
const fixtures = path.join(__dirname, 'lint-fixtures');
const run = (...args) => spawnSync('node', [script, ...args], { encoding: 'utf8' });

// Plan: tasks/todo.md "Batch 1". Rules: STYLE_GUIDE.md.

test('a well-formed task page passes with no findings', () => {
  const result = run(path.join(fixtures, 'good.md'), '--details');
  assert.strictEqual(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /OK: no enforced page has an error or warning/);
});

test('a badly written typed page fails and reports each problem', () => {
  const result = run(path.join(fixtures, 'bad.md'), '--details');
  assert.strictEqual(result.status, 1, result.stdout + result.stderr);
  for (const expected of [
    'Description',     // 5 characters
    'Owner',           // typed page without owner
    'LastReviewed',    // typed page without date
    'Headings',        // H1 then H4
    'Procedure',       // task with no numbered steps
    'Contractions',    // it's
    'Minimising',      // really simple, just
    'Please',
    'Marketing',       // powerful
    'ApiTerms',        // the API route returns
    'Abbreviations',   // e.g.
    'Directional',     // the one above
  ]) {
    assert.ok(result.stdout.includes(expected), `expected a ${expected} finding in:\n${result.stdout}`);
  }
});

test('an untyped page is reported but does not fail the run', () => {
  const tmp = require('fs').mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  const file = path.join(tmp, 'untyped.md');
  require('fs').writeFileSync(file, '---\ntitle: Old page\ndescription: "Short."\n---\n\n# Old page\n\nIt is simply done.\n');
  const result = run(file);
  assert.strictEqual(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /Findings: [1-9]/);
});

test('--enforce-all makes an untyped page fail', () => {
  const tmp = require('fs').mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  const file = path.join(tmp, 'untyped.md');
  require('fs').writeFileSync(file, '---\ntitle: Old page\ndescription: "Short."\n---\n\n# Old page\n\nIt is simply done.\n');
  assert.strictEqual(run(file, '--enforce-all').status, 1);
});

test('structure checks flag a skipped heading level and too many admonitions', () => {
  const text = '---\ntitle: T\ndescription: "A description that is long enough to pass the seventy character minimum comfortably."\n---\n\n# T\n\n### Skipped\n\n!!! info "a"\n    x\n\n!!! info "b"\n    x\n\n!!! info "c"\n    x\n';
  const { findings } = structureFindings(text);
  assert.ok(findings.some((f) => f.rule === 'Headings' && /jumps from H1 to H3/.test(f.message)));
  assert.ok(findings.some((f) => f.rule === 'Structure' && /admonitions/.test(f.message)));
});

test('a link to a missing page or anchor is an error', () => {
  const fs = require('fs');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  fs.writeFileSync(path.join(tmp, 'other.md'), '---\ntitle: O\ndescription: "x"\n---\n\n# Other\n\n## Real heading\n');
  const file = path.join(tmp, 'page.md');
  const text = '---\ntitle: P\ndescription: "x"\n---\n\n# Page\n\n[ok](other.md#real-heading) [bad anchor](other.md#nope) [missing](gone.md)\n';
  fs.writeFileSync(file, text);
  const { linkFindings } = require('./lint-docs');
  const found = linkFindings(file, text);
  assert.strictEqual(found.length, 2, JSON.stringify(found));
  assert.ok(found.some((f) => /#nope/.test(f.message)));
  assert.ok(found.some((f) => /gone\.md/.test(f.message)));
});

test('a list number alone on its line is an error', () => {
  const text = '---\ntitle: T\ndescription: "A description that is long enough to pass the seventy character minimum comfortably."\n---\n\n# T\n\n1.\n   Do the first thing.\n2. Do the second thing.\n';
  const { findings } = structureFindings(text);
  assert.ok(findings.some((f) => f.rule === 'EmptyListItem'), JSON.stringify(findings));
});

test('a title that differs from the H1 is reported', () => {
  const text = '---\ntitle: Group component\ndescription: "A description that is long enough to pass the seventy character minimum comfortably."\n---\n\n# Group\n';
  const { findings } = structureFindings(text);
  assert.ok(findings.some((f) => f.rule === 'Title' && /H1 is 'Group'/.test(f.message)), JSON.stringify(findings));
});

// Plan: ~/.claude/plans/logical-leaping-pearl.md. Prose rules are enforced on typed pages (style guide 2.4).
// @business: calling a step "easy" is minimising, the same as "simple" or "easily"
test('the word easy is reported as a minimising word', () => {
  const fs = require('fs');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  const file = path.join(tmp, 'easy.md');
  fs.writeFileSync(file, '---\ntitle: T\ndescription: "A description that is long enough to pass the seventy character minimum comfortably."\ntype: concept\nowner: Documentation\nlast_reviewed: 2026-10-14\n---\n\n# T\n\nThis makes the change easy to find.\n');
  const result = run(file, '--details');
  assert.match(result.stdout, /Minimising/, result.stdout);
  assert.strictEqual(result.status, 1, result.stdout + result.stderr);
});

// @business: the third-party Vale packages are fetched when they are missing, so a fresh checkout lints
test('packages that are not installed are synced before linting', () => {
  const fs = require('fs');
  const dir = path.join(__dirname, '..', '.vale', 'styles', 'Microsoft');
  fs.rmSync(dir, { recursive: true, force: true });
  const result = run(path.join(fixtures, 'good.md'));
  assert.strictEqual(result.status, 0, result.stdout + result.stderr);
  assert.ok(fs.existsSync(dir), 'Microsoft package was not restored');
});

// Source: STYLE_GUIDE.md 2.6 and 2.6b, the AI-sounding prose patterns that the user flagged on the AI technicians page.
// @business: prose that reads as machine-written fails the lint, so a page with these tells is sent back for rewriting
const aiTellsPage = (body) => '---\ntitle: T\ndescription: "A description that is long enough to pass the seventy character minimum comfortably."\ntype: concept\nowner: Documentation\nlast_reviewed: 2026-11-12\n---\n\n# T\n\n' + body;

test('a windup colon, an announced point and a stacked negative are each reported', () => {
  const fs = require('fs');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  const file = path.join(tmp, 'tells.md');
  fs.writeFileSync(file, aiTellsPage(
    'It suits the judgements a rule cannot make:\n\n- A trend.\n- A pattern.\n- A cause.\n\n' +
    'The result for the business is earlier warning.\n' +
    'AI Chat is the better fit for a quick question.\n' +
    'The logger cannot start without a collection.\n'));
  const result = run(file, '--details');
  assert.strictEqual(result.status, 1, result.stdout + result.stderr);
  for (const expected of ['SetupColon', 'AnnouncedPoint', 'DoubleNegative']) {
    assert.ok(result.stdout.includes(expected), `expected a ${expected} finding in:\n${result.stdout}`);
  }
});

// @business: the rewrites in the style guide's before-and-after table pass, so the rules do not punish plain writing
test('the plain rewrites from the before-and-after table raise none of those findings', () => {
  const fs = require('fs');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  const file = path.join(tmp, 'plain.md');
  fs.writeFileSync(file, aiTellsPage(
    'Use a technician for the problems a fixed limit misses.\n' +
    'A technician that reviews the last 24 hours every night spots the climb while there is still time to plan a repair.\n' +
    'To ask a question yourself, use AI Chat.\n' +
    'The logger needs a collection before it can start.\n'));
  const result = run(file, '--details');
  for (const rule of ['SetupColon', 'AnnouncedPoint', 'DoubleNegative']) {
    assert.ok(!result.stdout.includes(rule), `did not expect a ${rule} finding in:\n${result.stdout}`);
  }
});

// Source: STYLE_GUIDE.md 2.8, locate a setting in the GUI, not by its stored key; flagged on the Tag Tree Path page.
// @business: a page that tells users where a setting is stored instead of where it is in the GUI fails the lint
test('a sentence that locates a setting by its stored YAML key is reported', () => {
  const fs = require('fs');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  const file = path.join(tmp, 'storage.md');
  fs.writeFileSync(file, aiTellsPage("The setting is stored as `tagTreeParentPath` in the component's YAML.\n"));
  const result = run(file, '--details');
  assert.strictEqual(result.status, 1, result.stdout + result.stderr);
  assert.ok(result.stdout.includes('StorageKey'), `expected a StorageKey finding in:\n${result.stdout}`);
});

// @business: naming where the setting sits in the GUI, or saying what Profinity stores, is not reported
test('a GUI location and a plain description of stored data raise no StorageKey finding', () => {
  const fs = require('fs');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  const file = path.join(tmp, 'gui.md');
  fs.writeFileSync(file, aiTellsPage(
    "You can find it in the **Component identifier** section of the component's settings, next to **Name**.\n" +
    'Each sample is stored as one point in a measurement named after the profile.\n'));
  const result = run(file, '--details');
  assert.ok(!result.stdout.includes('StorageKey'), `did not expect a StorageKey finding in:\n${result.stdout}`);
});

// Source: STYLE_GUIDE.md 2.5, the product is named "AI Technician" and is capitalised the same way in every sentence.
// @business: a page that writes the product name in lower case fails the lint, so the name reads the same across the docs
test('a lower-case AI technician is reported and the capitalised name passes', () => {
  const fs = require('fs');
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'lint-'));
  const bad = path.join(tmp, 'bad.md');
  fs.writeFileSync(bad, aiTellsPage('Set up an AI technician for the charger.\n'));
  const badResult = run(bad, '--details');
  assert.strictEqual(badResult.status, 1, badResult.stdout + badResult.stderr);
  assert.ok(badResult.stdout.includes('ProductNames'), `expected a ProductNames finding in:\n${badResult.stdout}`);
  const good = path.join(tmp, 'good.md');
  fs.writeFileSync(good, aiTellsPage('Set up an AI Technician for the charger.\n'));
  const goodResult = run(good, '--details');
  assert.ok(!goodResult.stdout.includes('ProductNames'), `did not expect a ProductNames finding in:\n${goodResult.stdout}`);
});

// Style guide: every component page has a settings table and a screenshot of its settings dialog.
const componentPage = (body) => `---
title: Example Device
description: Configure the Example Device component to read values from a device into Profinity tags, with its settings.
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# Example Device

${body}
`;
const settingsTable = '## Settings\n\n| Setting | Type | Default | Effect |\n| --- | --- | --- | --- |\n| **Host** | Text | None | The device address. |\n';
const settingsImage = '<figure markdown>\n![The Example Device settings dialog on its Settings tab, with the Host field](../../images/example-settings.png)\n</figure>\n';

test('a component page with no settings table or settings screenshot is reported', () => {
  const rules = structureFindings(componentPage('The component reads a device.')).findings.map((f) => f.rule);
  assert.ok(rules.includes('ComponentSettingsTable'), rules.join());
  assert.ok(rules.includes('ComponentSettingsScreenshot'), rules.join());
});

test('a component page with a settings table and a settings screenshot passes both checks', () => {
  const rules = structureFindings(componentPage(settingsTable + settingsImage)).findings.map((f) => f.rule);
  assert.ok(!rules.includes('ComponentSettingsTable'), rules.join());
  assert.ok(!rules.includes('ComponentSettingsScreenshot'), rules.join());
});

test('an image that does not show settings does not satisfy the screenshot check', () => {
  const other = '![A diagram of the data flow](../../images/flow.png)\n';
  const rules = structureFindings(componentPage(settingsTable + other)).findings.map((f) => f.rule);
  assert.ok(rules.includes('ComponentSettingsScreenshot'), rules.join());
});

test('only component pages need the settings table and screenshot', () => {
  const task = componentPage('1. Open it.\n2. Close it.').replace('type: component', 'type: concept');
  const rules = structureFindings(task).findings.map((f) => f.rule);
  assert.ok(!rules.some((r) => r.startsWith('ComponentSettings')), rules.join());
});

// Acceptance: no real component page is missing its settings table or settings screenshot.
// Plan: tasks/plans/component-settings-pattern.md. Rule: STYLE_GUIDE.md, component pages and Images.
test('every component page under Components has a settings table and a settings screenshot', () => {
  const fs = require('fs');
  const root = path.join(__dirname, '..', 'docs', 'Software', 'Profinity', 'Components');
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : []);
  const missing = [];
  for (const file of walk(root)) {
    const rules = structureFindings(fs.readFileSync(file, 'utf8')).findings.map((f) => f.rule);
    for (const r of rules.filter((x) => x.startsWith('ComponentSettings'))) {
      missing.push(`${path.relative(root, file)}: ${r}`);
    }
  }
  assert.deepStrictEqual(missing, []);
});

// Rule: STYLE_GUIDE.md, Images and diagrams. A physical device and Profinity are two boxes.
test('a device diagram pairs the Hardware and Profinity boxes', () => {
  const front = '---\ntitle: T\ndescription: "A description that is long enough to pass the seventy character minimum comfortably."\n---\n\n# T\n\n';
  const bare = front + '```mermaid\nflowchart LR\n    subgraph Hardware["Hardware"]\n        Device["Pump"]\n    end\n```\n';
  assert.ok(structureFindings(bare).findings.some((f) => f.rule === 'FlowDiagram' && /Profinity box/.test(f.message)));

  const oldTitle = front + '```mermaid\nflowchart LR\n    subgraph Profile["Profile"]\n        Component["Pump"]\n    end\n```\n';
  assert.ok(structureFindings(oldTitle).findings.some((f) => f.rule === 'FlowDiagram'));

  const labelled = front + '```mermaid\nflowchart LR\n    subgraph Hardware["Hardware"]\n        Device["Pump"]\n    end\n    subgraph Profinity["Profinity"]\n        Component["Pump component"]\n    end\n    Component -- "TCP" --> Device\n```\n';
  assert.ok(structureFindings(labelled).findings.some((f) => f.rule === 'FlowDiagram' && /caption/.test(f.message)));

  const good = front + '```mermaid\nflowchart LR\n    subgraph Hardware["Hardware"]\n        Device["WaveSculptor"]\n    end\n    Adapter["CAN adapter"]\n    subgraph Profinity["Profinity"]\n        Component["WaveSculptor component"] --> Dashboard["WaveSculptor dashboard"]\n    end\n    Device --> Adapter --> Component\n```\n';
  assert.deepStrictEqual(structureFindings(good).findings.filter((f) => f.rule === 'FlowDiagram'), []);
});

// Rule: STYLE_GUIDE.md, Images and diagrams.
test('every Profinity 2.3 device diagram uses the Hardware and Profinity boxes', () => {
  const fs = require('fs');
  const root = path.join(__dirname, '..', 'docs', 'Software', 'Profinity');
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : []);
  const missing = [];
  for (const file of walk(root)) {
    const found = structureFindings(fs.readFileSync(file, 'utf8')).findings.filter((f) => f.rule === 'FlowDiagram');
    for (const f of found) missing.push(`${path.relative(root, file)}:${f.line} ${f.message}`);
  }
  assert.deepStrictEqual(missing, []);
});

// Plan: tasks/plans/component-page-consistency.md, step 1. Rules: STYLE_GUIDE.md, component pages.
const pumpPage = (sections) => `---
title: Pump Monitor
description: "Add a Pump Monitor component to a profile to read pump speed and pressure, and find what to do when readings stop."
type: component
owner: Documentation
last_reviewed: 2026-12-18
---

# Pump Monitor

The Pump Monitor reads the speed and pressure of a pump.

\`\`\`mermaid
flowchart LR
    Device --> Component
\`\`\`

${sections}
`;

const PUMP_SETTINGS = `## Settings

The dialog shows **Component identifier**, then **Device settings**.

<figure markdown>
![The Pump Monitor settings dialog on its Settings tab](../images/pump.png)
<figcaption>Pump Monitor settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | \`Pump\` | The name. Required. |
`;
const PUMP_QUICK = '## Quick start\n\n1. Add it.\n2. Check it.\n';
const PUMP_TROUBLE = '## Troubleshooting\n\n| What you see | Cause | What to do |\n|---|---|---|\n| No data | Off | Turn it on |\n';
const pumpShape = (text) => structureFindings(text).findings.filter((f) => f.rule === 'ComponentShape').map((f) => f.message);

test('a component page with the canonical sections has no shape findings', () => {
  const sections = [PUMP_QUICK, PUMP_SETTINGS, '## Tags\n\nText.\n', '## Dashboard\n\nText.\n', '## Example\n\nText.\n', PUMP_TROUBLE].join('\n');
  assert.deepStrictEqual(pumpShape(pumpPage(sections)), []);
});

test('component sections out of order, or named differently, are flagged', () => {
  const swapped = [PUMP_QUICK, '## Example\n\nText.\n', PUMP_SETTINGS, PUMP_TROUBLE].join('\n');
  assert.ok(pumpShape(pumpPage(swapped)).some((m) => /Settings comes before Example|Example comes before Settings/.test(m)));
  const renamed = [PUMP_QUICK, PUMP_SETTINGS.replace('## Settings', '## Communications settings'), PUMP_TROUBLE].join('\n');
  assert.ok(pumpShape(pumpPage(renamed)).some((m) => /Name the section Settings/.test(m)));
  const point = [PUMP_QUICK, PUMP_SETTINGS, '## Point map\n\nText.\n', PUMP_TROUBLE].join('\n');
  assert.ok(pumpShape(pumpPage(point)).some((m) => /### subsection of Settings/.test(m)));
  const combined = [PUMP_QUICK, PUMP_SETTINGS, '## Dashboard and tags\n\nText.\n', PUMP_TROUBLE].join('\n');
  assert.ok(pumpShape(pumpPage(combined)).some((m) => /Tags section and a Dashboard section/.test(m)));
});

test('the settings table columns, screenshot position and troubleshooting section are checked', () => {
  const columns = [PUMP_QUICK, PUMP_SETTINGS.replace('| Setting | Group | Type | Default | Effect |', '| Setting | Type | Default | Purpose |'), PUMP_TROUBLE].join('\n');
  assert.ok(pumpShape(pumpPage(columns)).some((m) => /columns Setting, Type, Default, Purpose/.test(m)));
  const noImage = [PUMP_QUICK, PUMP_SETTINGS.replace(/<figure[\s\S]*<\/figure>\n\n/, ''), PUMP_TROUBLE].join('\n');
  assert.ok(pumpShape(pumpPage(noImage)).some((m) => /screenshot inside the Settings section/.test(m)));
  const noTrouble = [PUMP_QUICK, PUMP_SETTINGS].join('\n');
  assert.ok(pumpShape(pumpPage(noTrouble)).some((m) => /needs a Troubleshooting section/.test(m)));
  const badTrouble = [PUMP_QUICK, PUMP_SETTINGS, '## Status and troubleshooting\n\nText.\n'].join('\n');
  assert.ok(pumpShape(pumpPage(badTrouble)).some((m) => /Name the section Troubleshooting/.test(m)));
});

test('a component page without a diagram is flagged, and other page types are not checked', () => {
  const sections = [PUMP_QUICK, PUMP_SETTINGS, PUMP_TROUBLE].join('\n');
  const noDiagram = pumpPage(sections).replace(/```mermaid[\s\S]*?```\n/, '');
  assert.ok(pumpShape(noDiagram).some((m) => /Mermaid diagram/.test(m)));
  assert.deepStrictEqual(pumpShape(noDiagram.replace('type: component', 'type: reference')), []);
});

test('a label on a diagram arrow is flagged on any diagram', () => {
  const page = (arrow) => pumpPage([PUMP_QUICK, PUMP_SETTINGS, PUMP_TROUBLE].join('\n')).replace('Device --> Component', arrow);
  const flagged = (text) => structureFindings(text).findings.some((f) => f.rule === 'FlowDiagram' && /labels on the arrows/.test(f.message));
  assert.ok(flagged(page('Device -- "scrapes" --> Component')));
  assert.ok(flagged(page('Device -->|scrapes| Component')));
  assert.ok(!flagged(page('Device --> Component')));
});
