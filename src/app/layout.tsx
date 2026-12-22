import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { STUDIO } from '@/data/apps';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: {
    default: `${STUDIO.name} — Mobile & Mac AI, Creative & Productivity Apps`,
    template: `%s | ${STUDIO.name}`,
  },
  description: STUDIO.description,
  keywords: [
    'TapTapCreate',
    'Sketchly',
    'Avenlith',
    'Avenlith for Mac',
    'Todo List Desktop',
    'Age Calculator DOB Zodiac',
    'Money Manager Track Expenses',
    'iOS apps',
    'macOS apps',
    'Android apps',
  ],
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
