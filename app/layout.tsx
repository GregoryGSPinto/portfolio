import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { LangProvider } from '@/context/LangContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SkipLink from '@/components/layout/SkipLink';
import Motion from '@/components/layout/Motion';
import { PersonJsonLd, WebsiteJsonLd } from '@/components/seo/JsonLd';
import { absoluteUrl, siteConfig } from '@/lib/site';
import './globals.css';
import './home.css';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });
const acc = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-acc',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.shortTitle,
  title: {
    default: siteConfig.title,
    template: '%s | Gregory Guimarães',
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.legalName, url: siteConfig.links.linkedin }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  alternates: {
    canonical: absoluteUrl('/'),
    languages: {
      'pt-BR': absoluteUrl('/'),
      'en-US': absoluteUrl('/'),
    },
  },
  category: 'technology',
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: 'website',
    url: absoluteUrl('/'),
    locale: siteConfig.locale,
    alternateLocale: siteConfig.alternateLocale,
    siteName: siteConfig.shortTitle,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'format-detection': 'telephone=no, email=no, address=no',
    // The site ships its own PT/EN toggle; browser auto-translation rewrites text nodes
    // and makes React throw hydration/runtime errors (#418 / "Application error").
    google: 'notranslate',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#07080A' },
    { media: '(prefers-color-scheme: light)', color: '#F6F5F1' },
  ],
  colorScheme: 'dark light',
};

// The theme follows the OS (prefers-color-scheme) in CSS, so there is no theme script.
// This only marks that JavaScript runs, so scroll-reveal blocks may start hidden.
const jsScript = `document.documentElement.classList.add('js')`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      translate="no"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${acc.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsScript }} />
        <PersonJsonLd
          name={siteConfig.legalName}
          jobTitle="Founder & Solution Architect, Verdor"
          url={siteConfig.url}
          sameAs={[
            siteConfig.links.github,
            siteConfig.links.linkedin,
            siteConfig.links.verdor,
          ]}
          knowsAbout={[
            'Solution Architecture',
            'Domain-Driven Design',
            'AI/ML',
            'TypeScript',
            'React',
            'Next.js',
            'Node.js',
            'Python',
          ]}
        />
        <WebsiteJsonLd
          url={siteConfig.url}
          name={siteConfig.title}
          description={siteConfig.description}
        />
      </head>
      <body>
        <LangProvider>
          <SkipLink />
          <Navbar />
          {children}
          <Footer />
        </LangProvider>
        <Motion />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
