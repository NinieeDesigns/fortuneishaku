import type { Metadata, Viewport } from 'next';
import '@fontsource/sofia-sans-condensed/600.css';
import '@fontsource/sofia-sans-condensed/700.css';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import './globals.css';
import { portfolio } from '@/content/portfolio';
import { SmoothScroll } from '@/components/SmoothScroll';
import { FixedChrome } from '@/components/FixedChrome';

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.domain),
  title: `${portfolio.name} — ${portfolio.tagline}`,
  description: portfolio.heroStatement,
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: portfolio.domain,
    siteName: portfolio.name,
    title: `${portfolio.name} — ${portfolio.tagline}`,
    description: portfolio.heroStatement,
  },
  twitter: {
    card: 'summary',
    title: `${portfolio.name} — ${portfolio.tagline}`,
    description: portfolio.heroStatement,
  },
};

export const viewport: Viewport = {
  themeColor: '#080A0F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScroll>
          <FixedChrome />
          <main id="main-content">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
