// Renders the research data in papers.mjs into static HTML.
// Usage: node tools/research/build.mjs
// Rewrites only the regions between <!-- gen:NAME --> and <!-- /gen:NAME -->.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { PAPERS, GROUPS, STEPS, KEY } from './papers.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const RESEARCH = join(root, 'site/engineering/research/index.html');
const ENGINEERING = join(root, 'site/engineering/index.html');

const byId = new Map(PAPERS.map(p => [p.id, p]));
const paper = id => { const p = byId.get(id); if (!p) throw new Error(`Unknown paper ${id}`); return p; };
const groupOf = id => GROUPS.find(g => g.papers.includes(id));
const pad = n => String(n).padStart(2, '0');
// Text fields may contain <em>; everything else is escaped.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = s => esc(s).replace(/&lt;(\/?)em&gt;/g, '<$1em>');
const host = u => new URL(u).hostname.replace(/^www\./, '');
const authors = a => a.length <= 4 ? a.join(', ') : `${a.slice(0, 3).join(', ')} and ${a.length - 3} others`;
const shortTitle = t => t.split(/[:?]/)[0].trim() + (t.includes('?') && t.indexOf('?') < (t.indexOf(':') + 1 || Infinity) ? '?' : '');
const stepsOf = ids => [...new Set(ids.flatMap(id => paper(id).steps))].sort((a, b) => a - b);
const stepLinks = (steps, base = '') => steps.map(n => `<a href="${base}#s${pad(n)}">${pad(n)}</a>`).join('');
const chip = (id, base = '', cls = '') => {
  const p = paper(id);
  return `<a class="rc${cls}${groupOf(id)?.counter ? ' ce' : ''}" href="${base}#r${id}" title="${esc(p.title)} (${p.year})">R${id}</a>`;
};

function card(p) {
  const g = groupOf(p.id);
  const stats = p.stats.map(s => `<div${p.statsAreQualitative ? ' class="q"' : ''}><dt>${esc(s.n)}${s.vs ? ` <s>vs ${esc(s.vs)}</s>` : ''}</dt><dd>${esc(s.label)}</dd></div>`).join('');
  return `<article class="paper${g?.counter ? ' counter' : ''}" id="r${p.id}" aria-labelledby="r${p.id}-t">
<div class="pa">
<p class="meta mono"><span class="rid">R${p.id}</span><span>${esc(p.type)}</span><span>${p.year}</span></p>
<p class="venue mono">${esc(p.venue)}</p>
<h4 id="r${p.id}-t"><a href="${esc(p.url)}" rel="noopener">${esc(p.title)}</a></h4>
<p class="by" title="${esc(p.authors.join(', '))}">${esc(authors(p.authors))}</p>
<p class="find">${rich(p.finding)}</p>
<a class="read" href="${esc(p.url)}" rel="noopener">Read the paper<span class="mono">${esc(host(p.url))}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>
</div>
<div class="pb">
<dl class="nums">${stats}</dl>
<div class="why"><b class="mono">${g?.counter ? 'What it changes' : 'In the cycle'}</b><p>${rich(p.why)}</p><p class="st mono">Steps ${stepLinks(p.steps)}</p></div>
<div class="lim"><b class="mono">Limits</b><p>${rich(p.limits)}</p></div>
</div>
</article>`;
}

function groups() {
  return GROUPS.map(g => `<section class="grp${g.counter ? ' counter' : ''}" id="${g.id}" aria-labelledby="${g.id}-t">
<header class="gh">
<span class="gno mono">${g.no}</span>
<h3 id="${g.id}-t">${esc(g.title)}</h3>
<p>${esc(g.principle)}</p>
${g.counter ? '' : `<p class="mono gst">Informs steps ${stepLinks(stepsOf(g.papers))}</p>`}
${g.also.length ? `<p class="mono gal">See also ${g.also.map(id => chip(id)).join('')}</p>` : ''}
</header>
<div class="cards">
${g.papers.map(id => card(paper(id))).join('\n')}
${g.counter ? COUNTER_NOTES : ''}
</div>
</section>`).join('\n\n');
}

// Qualifications from the supportive papers, shown with the counter-evidence.
const COUNTER_NOTES = `<div class="caveats">
<b class="mono">Also from the supportive papers</b>
<ul>
<li><a class="rc" href="#r1">R1</a><span>A top-tier cross-model reviewer on its own was <b>not significantly different</b> from a fresh review by the same model, and a lightweight second model added nothing. Diversity helps most when the second reviewer is capable.</span></li>
<li><a class="rc" href="#r3">R3</a><span>Over half of the AI-agent review suggestions that were not adopted were <b>wrong or fixed another way</b>, and adopted ones added more complexity. Audits produce noise as well as signal.</span></li>
<li><a class="rc" href="#r6">R6</a><span>Code review is getting <b>faster, less detailed and more permissive</b> across open source, with or without agents. Human review has to be deliberate to stay meaningful.</span></li>
<li><span class="rc all">All</span><span>Benchmarks are not client projects. Most results here come from <b>benchmarks or open-source repositories</b>, and several papers are preprints that have not yet been peer reviewed.</span></li>
</ul>
</div>`;

function principleMap() {
  return GROUPS.map(g => `<li class="pm${g.counter ? ' counter' : ''}"><a href="#${g.id}">
<span class="mono">${g.no}</span>
<b>${esc(g.short)}</b>
<span class="pp">${esc(g.principle)}</span>
<span class="refs">${g.papers.map(id => `<i>R${id}</i>`).join('')}${g.also.map(id => `<i class="al">R${id}</i>`).join('')}</span>
</a></li>`).join('\n');
}

function keyFindings() {
  return KEY.map(k => {
    const p = paper(k.paper); const s = p.stats[k.stat];
    return `<li${groupOf(p.id)?.counter ? ' class="counter"' : ''}><a href="#r${p.id}"><b>${esc(k.n || s.n)}</b><span>${esc(k.label || s.label)}</span><span class="src mono">R${p.id} · ${esc(shortTitle(p.title))}, ${p.year}</span></a></li>`;
  }).join('\n');
}

function cycle() {
  const row = s => `<li class="cs c-${s.who}" id="s${pad(s.no)}"><span class="n">${pad(s.no)}</span><div><b>${esc(s.text)}</b><span class="mono">${esc(s.actor)}</span></div><span class="refs">${s.refs.length ? s.refs.map(id => chip(id)).join('') : '<span class="none mono">Engineer\'s call</span>'}</span></li>`;
  const part = (a, b) => STEPS.filter(s => s.no >= a && s.no <= b).map(row).join('\n');
  return `<ol class="cyc">
${part(1, 4)}
</ol>
<div class="cloop"><p class="cl mono"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/></svg>Steps 05–11 repeat for every milestone</p>
<ol class="cyc" start="5">
${part(5, 11)}
</ol></div>
<div class="cfin"><p class="cl mono">Once, near the end</p>
<ol class="cyc" start="12">
${part(12, 14)}
</ol></div>`;
}

function references() {
  return PAPERS.map(p => `<li id="ref${p.id}"><span class="mono">R${p.id}</span><p>${esc(p.authors.join(', '))} (${p.year}). <a href="${esc(p.url)}" rel="noopener">${esc(p.title)}</a>. <i>${esc(p.venue)}</i>, ${esc(p.type.toLowerCase())}.</p></li>`).join('\n');
}

function engineeringTiles() {
  return GROUPS.map(g => `<li${g.counter ? ' class="counter"' : ''}><a href="/engineering/research/#${g.id}"><span class="mono">${g.no}</span><b>${esc(g.short)}</b><span class="rs">${esc(g.tile.n)}</span><span class="rl">${esc(g.tile.label)}</span><span class="mono rr">R${g.papers.join(' · R')}</span></a></li>`).join('\n');
}

function fill(file, regions) {
  let html = readFileSync(file, 'utf8');
  for (const [name, body] of Object.entries(regions)) {
    const re = new RegExp(`(<!-- gen:${name} -->)[\\s\\S]*?(<!-- /gen:${name} -->)`);
    if (!re.test(html)) throw new Error(`Missing region gen:${name} in ${file}`);
    html = html.replace(re, (_, a, b) => `${a}\n${body}\n${b}`);
  }
  writeFileSync(file, html);
  console.log(`updated ${file.replace(root + '/', '')}: ${Object.keys(regions).join(', ')}`);
}

fill(RESEARCH, { keys: keyFindings(), map: principleMap(), cycle: cycle(), groups: groups(), refs: references(), count: `${PAPERS.length}` });
fill(ENGINEERING, { research: engineeringTiles() });
