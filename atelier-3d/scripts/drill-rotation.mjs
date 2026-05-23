#!/usr/bin/env node
// Drill rotation engine.
// Picks today's drill based on: day-of-week cadence, recent history,
// and weak-spot detection from the decision ledger.
//
// Usage: node scripts/drill-rotation.mjs

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DRILLS = join(ROOT, 'drills');
const DECISIONS = join(ROOT, 'decisions');

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split('\n')) {
    const m = line.match(/^(\w+):\s*(.+)$/);
    if (!m) continue;
    const [, key, raw] = m;
    if (raw.startsWith('[') && raw.endsWith(']')) {
      fm[key] = raw.slice(1, -1).split(',').map((s) => s.trim());
    } else {
      fm[key] = raw.trim();
    }
  }
  return fm;
}

function loadDrills() {
  return readdirSync(DRILLS)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_') && f !== 'README.md')
    .map((f) => {
      const text = readFileSync(join(DRILLS, f), 'utf8');
      const fm = parseFrontmatter(text);
      return { file: f, ...fm };
    });
}

function recentDrillSlugs(daysBack = 14) {
  if (!existsSync(DECISIONS)) return new Set();
  const since = new Date();
  since.setDate(since.getDate() - daysBack);
  const yyyymm = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}`;
  const files = readdirSync(DECISIONS).filter((f) => f.endsWith('.md') && f >= `${yyyymm}.md`);
  const slugs = new Set();
  for (const f of files) {
    const text = readFileSync(join(DECISIONS, f), 'utf8');
    const matches = text.matchAll(/drill:\s*([\w-]+)/g);
    for (const m of matches) slugs.add(m[1]);
  }
  return slugs;
}

function weakSpots() {
  // Returns set of skill files that haven't been exercised in 30 days.
  const allSkills = readdirSync(join(ROOT, 'skills'))
    .filter((f) => f.endsWith('.md') && f !== 'README.md')
    .map((f) => f.replace('.md', ''));
  if (!existsSync(DECISIONS)) return new Set(allSkills);

  const since = new Date();
  since.setDate(since.getDate() - 30);
  const yyyymm = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}`;
  const files = readdirSync(DECISIONS).filter((f) => f.endsWith('.md') && f >= `${yyyymm}.md`);
  const exercised = new Set();
  for (const f of files) {
    const text = readFileSync(join(DECISIONS, f), 'utf8');
    for (const skill of allSkills) {
      if (text.includes(skill)) exercised.add(skill);
    }
  }
  return new Set(allSkills.filter((s) => !exercised.has(s)));
}

function todayCadenceMatch(cadence) {
  const day = new Date().getDay(); // 0 = Sun
  if (cadence === 'daily') return true;
  if (cadence === 'weekly') return day === 1; // Monday
  if (cadence === 'monthly') return new Date().getDate() <= 7 && day === 1;
  return true;
}

function pick() {
  const drills = loadDrills();
  const recent = recentDrillSlugs();
  const weak = weakSpots();

  const eligible = drills.filter((d) => !recent.has(d.slug));
  if (eligible.length === 0) {
    return { drill: drills[0], reason: 'all drills recently run; cycling to first' };
  }

  // Prefer drills that exercise a weak-spot skill
  const weakFirst = eligible.filter((d) => (d.skills || []).some((s) => weak.has(s)));
  const cadenceFirst = (weakFirst.length ? weakFirst : eligible)
    .filter((d) => todayCadenceMatch(d.cadence));
  const pool = cadenceFirst.length ? cadenceFirst : (weakFirst.length ? weakFirst : eligible);

  const drill = pool[Math.floor(Math.random() * pool.length)];
  const reason = weak.size
    ? `weak-spot focus on: ${[...weak].slice(0, 3).join(', ')}`
    : 'rotation';
  return { drill, reason };
}

const { drill, reason } = pick();
console.log(JSON.stringify({
  slug: drill.slug,
  file: drill.file,
  length: drill.length,
  cadence: drill.cadence,
  skills: drill.skills,
  difficulty: drill.difficulty,
  reason,
}, null, 2));
