export interface ReleaseEntry {
  version: string;
  date: string;
  summary?: string;
  changes: string[];
  url?: string;
  current?: boolean;
}

const RELEASE_BASE = 'https://github.com/Polaris000/polaris000.github.io/releases/tag';

export const CHANGELOG: ReleaseEntry[] = [
  {
    version: 'v15.2.0',
    date: 'Dec 2026',
    current: true,
    url: `${RELEASE_BASE}/v15.2.0`,
    summary: 'RSS feed, SEO, lightweight analytics, and navigation polish.',
    changes: [
      'Added unified /rss.xml feed covering essays and external articles',
      'SEO pass: sitemap.xml, robots.txt, Open Graph/Twitter metadata, structured JSON-LD, and Search Console verification',
      'Added privacy-friendly GoatCounter analytics',
      'Added companion BlogCode repository strip, back-to-top button, and LinkedIn pill beside email in footer',
      'Fixed section anchor scrolling under the sticky header and refined Experience copy and project metadata',
    ],
  },
  {
    version: 'v15.1.0',
    date: 'Dec 2026',
    url: `${RELEASE_BASE}/v15.1.0`,
    summary: 'Visual polish, gallery refresh, and curated reading shelf.',
    changes: [
      'Custom looping P mark and favicon',
      'Added latest-post callout and refined hero overview',
      'Edge-to-edge art & photography gallery with hover captions',
      'Added curated reading shelves across fantasy, non-fiction, and technical math',
      'Layout and typography refinements across Experience and Writing',
    ],
  },
  {
    version: 'v15.0.0',
    date: 'Dec 2026',
    url: `${RELEASE_BASE}/v15.0.0`,
    summary: 'Complete rebuild on Astro.',
    changes: [
      'Migrated from Jekyll to Astro with an editorial off-white design system',
      'Unified external Towards Data Science & Medium articles with local essays and automated RSS sync',
      'Updated career timeline, granted patent, and selected projects',
      'Added Personal and Changelog pages',
    ],
  },
  {
    version: 'v14.1.0',
    date: 'Nov 2021',
    url: `${RELEASE_BASE}/v14.1.0`,
    changes: [
      'Added Rasa chatbot series collection and 4 latest blog posts',
      'Rewrote experience section data pipeline and added Tekion experience',
    ],
  },
  {
    version: 'v14.0.0',
    date: 'Nov 2021',
    url: `${RELEASE_BASE}/v14.0.0`,
    changes: [
      'Redesigned homepage, contact page, and 404 page',
      'Added Twitter and Instagram links, updated dependencies, and removed legacy resume & search bar',
    ],
  },
  {
    version: 'v13.1.2',
    date: 'Jul 2021',
    url: `${RELEASE_BASE}/v13.1.2`,
    changes: [
      'Updated homepage experience summary and synced latest Medium articles',
    ],
  },
  {
    version: 'v13.1.1',
    date: 'Feb 2021',
    url: `${RELEASE_BASE}/v13.1.1`,
    changes: ['Added hosted resume page'],
  },
  {
    version: 'v13.1.0',
    date: 'Aug 2020',
    url: `${RELEASE_BASE}/v13.1.0`,
    changes: [
      'Added organization imagery across experience and education sections',
      'Expanded education details and refreshed homepage experience overview',
    ],
  },
  {
    version: 'v13.0.1',
    date: 'Aug 2020',
    url: `${RELEASE_BASE}/v13.0.1`,
    changes: [
      'Added Samsung Research internship and GSoC \'20 Mentor experience',
      'Added custom scrollbar styling',
    ],
  },
  {
    version: 'v12.0.0',
    date: 'May 2020',
    url: `${RELEASE_BASE}/v12.0.0`,
    changes: [
      'Published Fisher\'s Linear Discriminant post',
      'Added Latest Post and Blog preview panels to the homepage',
      'Added project visuals across the Projects page',
    ],
  },
  {
    version: 'v11.1.1',
    date: 'Apr 2020',
    url: `${RELEASE_BASE}/v11.1.1`,
    changes: [
      'Switched code syntax highlighting to Monokai',
      'Published Lenovo Legion Y540 setup notes',
    ],
  },
  {
    version: 'v11.1.0',
    date: 'Apr 2020',
    url: `${RELEASE_BASE}/v11.1.0`,
    changes: [
      'Added preview images to project cards and fixed Experience link routing',
    ],
  },
  {
    version: 'v11.0.1',
    date: 'Mar 2020',
    url: `${RELEASE_BASE}/v11.0.1`,
    changes: [
      'Replaced jekyll-toc gem with a pure Liquid table-of-contents implementation for GitHub Pages compatibility',
    ],
  },
  {
    version: 'v11.0.0',
    date: 'Mar 2020',
    url: `${RELEASE_BASE}/v11.0.0`,
    changes: ['Added table-of-contents support for long-form blog posts'],
  },
  {
    version: 'v10.2.1',
    date: 'Mar 2020',
    url: `${RELEASE_BASE}/v10.2.1`,
    changes: ['Added LinkRot to Projects and bumped Jekyll to 3.8.4'],
  },
  {
    version: 'v10.2.0',
    date: 'Mar 2020',
    url: `${RELEASE_BASE}/v10.2.0`,
    changes: [
      'Added tag header imagery and cleaned up unused legacy layouts',
    ],
  },
  {
    version: 'v10.1.1',
    date: 'Mar 2020',
    url: `${RELEASE_BASE}/v10.1.1`,
    changes: ['Completed structured experience.yml metadata and removed unused SVGs'],
  },
  {
    version: 'v10.1.0',
    date: 'Feb 2020',
    url: `${RELEASE_BASE}/v10.1.0`,
    changes: ['Made projects and experience sections inline on homepage'],
  },
  {
    version: 'v10.0.0',
    date: 'Feb 2020',
    url: `${RELEASE_BASE}/v10.0.0`,
    changes: ['Configured automated GitHub Release Drafter workflow'],
  },
  {
    version: 'v9.0.0',
    date: 'Feb 2020',
    url: `${RELEASE_BASE}/v9.0.0`,
    changes: ['Added client-side blog search functionality'],
  },
  {
    version: 'v8.3.0',
    date: 'Feb 2020',
    url: `${RELEASE_BASE}/v8.3.0`,
    changes: ['Refined social and navigation iconography'],
  },
  {
    version: 'v8.1.0',
    date: 'Jan 2020',
    url: `${RELEASE_BASE}/v8.1.0`,
    changes: [
      'Added post thumbnail support, published Defective Chessboard visualization post, and refined typography scale',
    ],
  },
  {
    version: 'v7.1.1',
    date: 'Dec 2019',
    url: `${RELEASE_BASE}/v7.1.1`,
    changes: ['Switched typography to Computer Modern'],
  },
  {
    version: 'v7.1.0',
    date: 'Nov 2019',
    url: `${RELEASE_BASE}/v7.1.0`,
    changes: ['Added social media icons and resolved cross-browser rendering bugs'],
  },
  {
    version: 'v7.0.0',
    date: 'Oct 2019',
    url: `${RELEASE_BASE}/v7.0.0`,
    changes: ['Major dark theme overhaul and redesigned About page'],
  },
  {
    version: 'v6.0.0',
    date: 'Jul 2019',
    url: `${RELEASE_BASE}/v6.0.0`,
    changes: ['Launched dedicated Projects page alongside GSoC \'19 Week 6 update'],
  },
  {
    version: 'v5.0.0 — v5.4.0',
    date: 'Jun — Jul 2019',
    url: `${RELEASE_BASE}/v5.4.0`,
    changes: [
      'Added modular sidebar layouts (related posts, recent posts, social links)',
      'Published GSoC \'19 CHAOSS Weeks 3–5 and first evaluation reports',
    ],
  },
  {
    version: 'v4.0.0 — v4.2.0',
    date: 'May — Jun 2019',
    url: `${RELEASE_BASE}/v4.2.0`,
    changes: [
      'Adopted semantic versioning and published GSoC \'19 Weeks 1–2',
    ],
  },
  {
    version: 'v2.1 — v3.2',
    date: 'May 2019',
    url: `${RELEASE_BASE}/v3.2`,
    changes: ['Added tagging system, tag-filtered sidebars, and layout formatting fixes'],
  },
  {
    version: 'v1.2 — v1.3',
    date: 'Jan — Feb 2019',
    url: `${RELEASE_BASE}/v1.3`,
    changes: [
      'Initial Jekyll theme refresh with custom link colors, 404 page, and production-only analytics/comments',
    ],
  },
];
