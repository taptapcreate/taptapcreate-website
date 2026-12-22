import type { Metadata } from 'next';
import SupportClient from '@/components/SupportClient';
import JsonLd from '@/components/JsonLd';
import { APPS, SITE_URL, STUDIO, STUDIO_FAQS } from '@/data/apps';

export const metadata: Metadata = {
  title: 'Support & FAQ',
  description: `Get help with ${STUDIO.name} apps: Sketchly, Avenlith, Avenlith for Mac, Todo List, Age Calculator, and Money Manager.`,
  alternates: { canonical: '/support' },
  openGraph: {
    url: `${SITE_URL}/support`,
    title: `Support & FAQ | ${STUDIO.name}`,
    description: `FAQs and direct support for all ${APPS.length} ${STUDIO.name} apps.`,
  },
};

export default function SupportPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      ...STUDIO_FAQS,
      ...APPS.flatMap((a) => a.faqs),
    ].map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <JsonLd data={faqSchema} />
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
          Help Center
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Support &amp; Frequently Asked Questions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Browse answers across all six {STUDIO.name} apps, or prepare a direct support email to{' '}
          <a
            href={`mailto:${STUDIO.email}`}
            className="font-semibold text-violet-600 underline dark:text-violet-400"
          >
            {STUDIO.email}
          </a>
          .
        </p>
      </div>

      <div className="mt-10">
        <SupportClient />
      </div>
    </div>
  );
}
