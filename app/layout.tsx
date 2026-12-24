import type { Metadata } from 'next'
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

/* Display face: hierarchy comes from weight and scale, not from gradients. */
const interTight = Inter_Tight({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

/* Mono is reserved for numbers, metrics and labels — the "data person" signal.
 * JetBrains Mono over Roboto Mono for its tabular figures and slashed zero. */
const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
})

const SITE_URL = 'https://sivadurga485.github.io'
const TITLE = 'Sivadurga Kondapalli — Power BI Developer & BI Engineer'
const DESCRIPTION =
  'Power BI Developer with 3 years of experience across Power BI, DAX, Power Query (M), SQL/T-SQL and Snowflake — paginated reports, semantic modeling, performance tuning and legacy-to-cloud migration.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  authors: [{ name: 'Sivadurga Kondapalli' }],
  keywords: [
    'Power BI Developer',
    'BI Engineer',
    'DAX',
    'Power Query',
    'SQL',
    'Snowflake',
    'Paginated Reports',
    'Chennai',
  ],
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'Sivadurga Kondapalli',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_IN',
    images: [
      {
        /* Static PNG (rendered once from next/og) so Pages serves image/png. */
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
}

/* Tells search engines this page is about a person, and which profiles are the same person. */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://sivadurga485.github.io/#website",
      "url": "https://sivadurga485.github.io/",
      "name": "Sivadurga Kondapalli",
      "inLanguage": "en"
    },
    {
      "@type": "ProfilePage",
      "@id": "https://sivadurga485.github.io/#profile",
      "url": "https://sivadurga485.github.io/",
      "isPartOf": {
        "@id": "https://sivadurga485.github.io/#website"
      },
      "mainEntity": {
        "@id": "https://sivadurga485.github.io/#person"
      }
    },
    {
      "@type": "Person",
      "@id": "https://sivadurga485.github.io/#person",
      "name": "Sivadurga Kondapalli",
      "alternateName": "Siva Durga Kondapalli",
      "url": "https://sivadurga485.github.io/",
      "jobTitle": "Power BI Developer",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chennai",
        "addressCountry": "IN"
      },
      "knowsAbout": [
        "Power BI",
        "DAX",
        "Power Query",
        "SQL",
        "Snowflake",
        "Paginated Reports"
      ],
      "sameAs": [
        "https://linkedin.com/in/siva-durga-kondapalli",
        "https://github.com/SivaDurga485"
      ]
    }
  ]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} font-sans antialiased bg-ink text-fg`}
      >
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </body>
    </html>
  )
}
