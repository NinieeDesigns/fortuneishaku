import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import './globals.css';
import { siteConfig } from '@/content/site';
import { ExperienceProvider } from '@/lib/experience';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.fullName} — Writing and active ventures`,
    template: `%s — ${siteConfig.fullName}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: siteConfig.domain,
    siteName: siteConfig.fullName,
    title: `${siteConfig.fullName} — Writing and active ventures`,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary',
    title: `${siteConfig.fullName} — Writing and active ventures`,
    description: siteConfig.description,
  },
  alternates: {
    canonical: siteConfig.domain,
    types: {
      'application/rss+xml': siteConfig.rssPath,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#0B0D11',
  width: 'device-width',
  initialScale: 1,
};

const toneInitScript = `(function(){try{var t=localStorage.getItem('fi-tone');document.documentElement.dataset.tone=(t==='light'||t==='dark')?t:'dark';}catch(e){document.documentElement.dataset.tone='dark';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: toneInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ExperienceProvider>
          <AppShell>{children}</AppShell>
        </ExperienceProvider>
      </body>
    </html>
  );
}
