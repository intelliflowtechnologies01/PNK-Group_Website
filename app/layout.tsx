import type { Metadata } from 'next';
import { Outfit, Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { company } from '@/content/company';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: 'PNK Constructions | Construction Company in Hyderabad',
    template: '%s | PNK Constructions',
  },
  description: company.description,
  keywords: [
    'construction company Hyderabad',
    'residential construction Hyderabad',
    'commercial construction Hyderabad',
    'renovation Hyderabad',
    'civil works Hyderabad',
    'turnkey projects Hyderabad',
    'PNK Constructions',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: company.siteUrl,
    siteName: company.name,
    title: `${company.name} | Construction Company in Hyderabad`,
    description: company.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${company.name} | Construction Company in Hyderabad`,
    description: company.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: company.name,
  legalName: company.legalName,
  description: company.description,
  telephone: company.phoneRaw,
  url: company.siteUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${company.address.streetLine1} ${company.address.streetLine2}`,
    addressLocality: company.address.city,
    addressRegion: company.address.state,
    postalCode: company.address.postalCode,
    addressCountry: 'IN',
  },
  areaServed: company.serviceAreas.join(', '),
  foundingDate: String(company.foundedYear),
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: company.stats.publicRating,
    ratingCount: company.stats.publicRatingCount,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${inter.variable} ${playfair.variable} font-inter text-slate bg-limestone antialiased flex flex-col min-h-screen pb-[60px] lg:pb-0`} suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-carbon focus:text-white focus:px-6 focus:py-3 focus:text-sm focus:font-bold focus:tracking-widest focus:uppercase"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow">{children}</main>
        <Footer />
        <MobileStickyBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
