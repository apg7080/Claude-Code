#!/usr/bin/env node
// Pattern detection on the decision ledger.
// Surfaces recurring choices (5+ same answer in 30 days) as candidates
// for new skills/ lines.
//
// Usage: node scripts/pattern-detection.mjs

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DECISIONS = join(ROOT, 'decisions');

const THRESHOLD = 5;     // 5+ same choice = pattern
const WINDOW_DAYS = 30;  // within last 30 days

function loadRecentEntries() {
  if (!existsSync(DECISIONS)) return [];
  const since = new Date();
  since.setDate(since.getDate() - WINDOW_DAYS);
  const yyyymm = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}`;
  const files = readdirSync(DECISIONS)
    .filter((f) => f.endsWith('.md') && f >= `${yyyymm}.md`);

  const entries = [];
  for (const f of files) {
    const text = readFileSync(join(DECISIONS, f), 'utf8');
    // Entries start with "## <date> — <project>"
    const blocks = text.split(/\n(?=## \d{4}-)/);
    for (const block of blocks) {
      const dateMatch = block.match(/## (\d{4}-\d{2}-\d{2})/);
      const questionMatch = block.match(/\*\*Question\*\*:\s*(.+)/);
      const chosenMatch = block.match(/\*\*Chosen\*\*:\s*(.+)/);
      const tagsMatch = block.match(/\*\*Tags\*\*:\s*\[(.+?)\]/);
      if (!dateMatch || !chosenMatch) continue;
      const date = new Date(dateMatch[1]);
      if (date < since) continue;
      entries.push({
        date: dateMatch[1],
        question: questionMatch?.[1]?.trim() || '',
        chosen: chosenMatch[1].trim(),
        tags: tagsMatch
          ? tagsMatch[1].split(',').map((t) => t.trim())
          : [],
      });
    }
  }
  return entries;
}

function detect(entries) {
  // Group by tag + chosen-option signature
  const buckets = new Map();
  for (const e of entries) {
    for (const tag of e.tags) {
      // Normalize the chosen option to first ~40 chars to allow grouping
      const sig = `${tag}::${e.chosen.toLowerCase().slice(0, 40)}`;
      if (!buckets.has(sig)) buckets.set(sig, []);
      buckets.get(sig).push(e);
    }
  }

  const patterns = [];
  for (const [sig, group] of buckets) {
    if (group.length >= THRESHOLD) {
      const [tag, chosen] = sig.split('::');
      patterns.push({
        tag,
        chosen_signature: chosen,
        count: group.length,
        first_seen: group.at(-1).date,
        last_seen: group[0].date,
        sample_questions: group.slice(0, 3).map((e) => e.question),
        candidate_skill_line: `When working on ${tag}, default to: ${chosen}.`,
      });
    }
  }
  return patterns.sort((a, b) => b.count - a.count);
}

const entries = loadRecentEntries();
const patterns = detect(entries);

if (patterns.length === 0) {
  console.log(JSON.stringify({
    patterns: [],
    message: `No recurring patterns yet (need ${THRESHOLD}+ same choice in ${WINDOW_DAYS} days). Keep deciding.`,
    entries_scanned: entries.length,
  }, null, 2));
} else {
  console.log(JSON.stringify({
    patterns,
    entries_scanned: entries.length,
  }, null, 2));
}
