import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { content, SITE } from '@/lib/content';
import './globals.css';

const outfit = localFont({ src: '../fonts/outfit.woff2', weight: '100 900', variable: '--font-outfit', display: 'swap' });
const atkinson = localFont({ src: '../fonts/atkinson-next.woff2', weight: '200 800', variable: '--font-atkinson', display: 'swap' });

const title = 'HIVE CAI Lab: Human Interactions, Values and Experiences with Conversational AI';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: '%s | HIVE CAI Lab' },
  description: content.meta.description,
  openGraph: { type: 'website', siteName: 'HIVE CAI Lab', locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#EFD349', colorScheme: 'light' };

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'ResearchOrganization',
  name: 'HIVE CAI Lab',
  alternateName: 'Human Interactions, Values and Experiences with Conversational AI Lab',
  url: SITE,
  logo: `${SITE}/icon.png`,
  description: content.meta.description,
  email: content.meta.email,
  address: { '@type': 'PostalAddress', streetAddress: '16 Mill Lane', addressLocality: 'Cambridge', postalCode: 'CB2 1SB', addressCountry: 'GB' },
  parentOrganization: { '@type': 'CollegeOrUniversity', name: 'University of Cambridge', url: 'https://www.cam.ac.uk/' },
  sameAs: [content.meta.linkedin],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${outfit.variable} ${atkinson.variable}`} data-scroll-behavior="smooth">
      <body className="site">
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
