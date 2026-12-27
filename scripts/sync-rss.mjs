#!/usr/bin/env node
/**
 * Syncs newly published articles from Medium and Towards Data Science RSS feeds
 * into src/data/external-posts.json without overwriting existing historical entries.
 *
 * Usage: node scripts/sync-rss.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_PATH = path.resolve('src/data/external-posts.json');

const FEEDS = [
  {
    url: 'https://polaris000.medium.com/feed',
    defaultPublication: 'Medium',
  },
  {
    url: 'https://towardsdatascience.com/author/polaris000/feed/',
    defaultPublication: 'Towards Data Science',
  },
];

function decodeXmlEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#8217;/g, '’')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeUrl(raw) {
  try {
    const u = new URL(raw.trim());
    u.search = '';
    u.hash = '';
    return u.toString().replace(/\/$/, '');
  } catch {
    return raw.trim();
  }
}

function normalizeTitle(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function inferPublication(link, fallback) {
  if (link.includes('towardsdatascience.com')) return 'Towards Data Science';
  if (link.includes('python.plainenglish.io')) return 'Python in Plain English';
  if (link.includes('betterprogramming.pub')) return 'Better Programming';
  return fallback;
}

function inferCategory(title, categories) {
  const hay = `${title} ${categories.join(' ')}`.toLowerCase();
  if (/(stat|probab|moment|jacobian|t-stat|z-score|ml|machine|deep|neural|bayesian|forecast|diffusion|classifier|nlp|chatbot|rasa|vision|histogram|likelihood)/.test(hay)) {
    return 'ML & Statistics';
  }
  return 'Engineering';
}

function parseRssItems(xml, defaultPublication) {
  const items = [];
  const itemMatches = xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi);
  for (const match of itemMatches) {
    const block = match[1];
    const title = decodeXmlEntities((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const link = decodeXmlEntities((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '');
    const pubDate = decodeXmlEntities((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
    const desc = decodeXmlEntities((block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || '');
    const cats = [...block.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/gi)].map((m) =>
      decodeXmlEntities(m[1])
    );

    if (!title || !link) continue;
    const parsedDate = pubDate ? new Date(pubDate) : new Date();
    const isoDate = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString().slice(0, 10)
      : parsedDate.toISOString().slice(0, 10);

    const cleanSubtitle =
      desc.length > 165 ? `${desc.slice(0, 160).replace(/\s+\S*$/, '')}…` : desc;

    items.push({
      title,
      subtitle: cleanSubtitle,
      date: isoDate,
      url: normalizeUrl(link),
      publication: inferPublication(link, defaultPublication),
      category: inferCategory(title, cats),
      featured: false,
    });
  }
  return items;
}

async function main() {
  const existing = JSON.parse(await fs.readFile(DATA_PATH, 'utf8'));
  const seenUrls = new Set(existing.map((p) => normalizeUrl(p.url)));
  const seenTitles = new Set(existing.map((p) => normalizeTitle(p.title)));

  let added = 0;

  for (const feed of FEEDS) {
    try {
      const res = await fetch(feed.url, {
        headers: {
          'User-Agent': 'polaris000-portfolio-rss-sync/1.0 (+https://polaris000.github.io)',
          Accept: 'application/rss+xml, application/xml, text/xml;q=0.9',
        },
      });
      if (!res.ok) {
        console.warn(`[sync-rss] Skipped ${feed.url} (HTTP ${res.status})`);
        continue;
      }
      const xml = await res.text();
      const parsed = parseRssItems(xml, feed.defaultPublication);
      for (const item of parsed) {
        if (seenUrls.has(normalizeUrl(item.url)) || seenTitles.has(normalizeTitle(item.title))) {
          continue;
        }
        existing.push(item);
        seenUrls.add(normalizeUrl(item.url));
        seenTitles.add(normalizeTitle(item.title));
        added += 1;
        console.log(`[sync-rss] Added: ${item.title} (${item.publication}, ${item.date})`);
      }
    } catch (err) {
      console.warn(`[sync-rss] Error fetching ${feed.url}: ${err.message}`);
    }
  }

  existing.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (added > 0) {
    await fs.writeFile(DATA_PATH, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');
    console.log(`[sync-rss] Updated ${DATA_PATH} (+${added} new posts).`);
  } else {
    console.log('[sync-rss] No new posts found.');
  }
}

main();
