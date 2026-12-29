import { essays } from '@/content/essays';
import { siteConfig } from '@/content/site';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const items = essays
    .map((essay) => {
      const link = `${siteConfig.domain}/writing/${essay.slug}`;
      const pubDate = new Date(`${essay.date}T09:00:00+01:00`).toUTCString();
      return `    <item>
      <title>${escapeXml(essay.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(essay.topic)}</category>
      <description>${escapeXml(essay.summary)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.fullName)} — Writing</title>
    <link>${escapeXml(siteConfig.domain)}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-ng</language>
    <atom:link href="${escapeXml(`${siteConfig.domain}${siteConfig.rssPath}`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
