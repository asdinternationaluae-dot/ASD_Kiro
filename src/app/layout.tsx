import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://asdinternational.co'),
  title: {
    default: 'ASD International — Innovation for Your Health',
    template: '%s | ASD International',
  },
  description:
    'ASD International Medical Requisites LLC — pharmaceutical-grade nutritional supplements engineered for maximum bioavailability. Based in Abu Dhabi, serving the GCC and Middle East.',
  keywords: [
    'ASD International',
    'pharmaceutical',
    'nutritional supplements',
    'UAE',
    'Abu Dhabi',
    'sustained release',
    'chelation',
    'Zinco Q10',
    'INPRO',
    'ASD SUSTAINED VIT',
  ],
  openGraph: {
    title: 'ASD International — Innovation for Your Health',
    description:
      'Pharmaceutical-grade nutritional supplements engineered for maximum bioavailability.',
    type: 'website',
    locale: 'en_AE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ASD International — Innovation for Your Health',
    description:
      'Pharmaceutical-grade nutritional supplements engineered for maximum bioavailability.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="bg-ink-900 text-slate-100 font-sans">{children}</body>
    </html>
  );
}
