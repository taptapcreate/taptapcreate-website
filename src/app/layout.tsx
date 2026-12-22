import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SITE_URL, STUDIO } from '@/data/apps';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${STUDIO.name} — Mobile & Mac AI, Creative & Productivity Apps`,
    template: `%s | ${STUDIO.name}`,
  },
  description: STUDIO.description,
  applicationName: STUDIO.name,
  authors: [
    { name: 'Pursharth Zutshi', url: 'https://portfolio-website-beta-self-85.vercel.app/' },
    { name: 'Mahika Panesar', url: 'https://www.linkedin.com/in/mahika-panesar-b9a4751b6/' },
    { name: 'Paras Bagri', url: 'https://golden-cucurucho-730d04.netlify.app/' },
  ],
  creator: STUDIO.name,
  publisher: STUDIO.name,
  category: 'technology',
  keywords: [
    'TapTapCreate',
    'Sketchly',
    'Avenlith',
    'Avenlith for Mac',
    'Todo List Desktop',
    'Age Calculator DOB Zodiac',
    'Money Manager Track Expenses',
    'Pursharth Zutshi',
    'Mahika Panesar',
    'Paras Bagri',
    'iOS apps',
    'macOS apps',
    'Android apps',
    'indie software studio',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: STUDIO.name,
    title: `${STUDIO.name} — Mobile & Mac AI, Creative & Productivity Apps`,
    description: STUDIO.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${STUDIO.name} — Mobile & Mac AI, Creative & Productivity Apps`,
    description: STUDIO.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[var(--bg)] font-sans text-[var(--text)] antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
