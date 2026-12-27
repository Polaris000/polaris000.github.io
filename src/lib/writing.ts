import { getCollection } from 'astro:content';
import externalPostsRaw from '../data/external-posts.json';

export type WritingCategory = 'ML & Statistics' | 'Engineering' | "GSoC '19";

export interface UnifiedPost {
  title: string;
  subtitle: string;
  date: Date;
  dateLabel: string;
  href: string;
  external: boolean;
  publication: string;
  category: WritingCategory;
  featured: boolean;
  series?: string;
}

const MONTH_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export function formatShortDate(d: Date): string {
  return `${MONTH_SHORT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function formatFullDate(d: Date): string {
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export async function getAllWriting(): Promise<UnifiedPost[]> {
  const localEntries = await getCollection('writing');

  const localPosts: UnifiedPost[] = localEntries.map((entry) => {
    const d = new Date(entry.data.date);
    return {
      title: entry.data.title,
      subtitle: entry.data.subtitle ?? '',
      date: d,
      dateLabel: formatShortDate(d),
      href: `/writing/${entry.id}`,
      external: false,
      publication: entry.data.series ? entry.data.series : 'Essay',
      category: entry.data.category,
      featured: entry.data.featured,
      series: entry.data.series,
    };
  });

  const externalPosts: UnifiedPost[] = (externalPostsRaw as Array<{
    title: string;
    subtitle: string;
    date: string;
    url: string;
    publication: string;
    category: WritingCategory;
    featured?: boolean;
  }>).map((item) => {
    const d = new Date(item.date);
    return {
      title: item.title,
      subtitle: item.subtitle,
      date: d,
      dateLabel: formatShortDate(d),
      href: item.url,
      external: true,
      publication: item.publication,
      category: item.category,
      featured: Boolean(item.featured),
    };
  });

  return [...externalPosts, ...localPosts].sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  );
}
