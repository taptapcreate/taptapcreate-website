import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIO } from '@/data/apps';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: `Terms of Use for ${STUDIO.name} mobile and desktop applications.`,
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
        Legal
      </span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Last updated: November 2026 · {STUDIO.name} ({STUDIO.founder})
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p className="mt-3">
            By downloading or using any {STUDIO.name} application—including Sketchly, Avenlith, Avenlith for Mac, Todo List, Age Calculator – DOB &amp; Zodiac, and Money Manager – Track Expenses—you agree to these Terms of Use and our{' '}
            <Link href="/privacy" className="font-semibold text-violet-600 underline dark:text-violet-400">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Subscriptions, Credits &amp; Store Billing
          </h2>
          <div className="mt-3 space-y-3">
            <p>
              <strong>Subscriptions:</strong> Optional Pro and Pro+ subscriptions provide recurring monthly or daily allowances and premium tools as described inside each app. Subscriptions billed through Apple App Store or Google Play renew automatically unless canceled at least 24 hours before the end of the current period via your store account settings.
            </p>
            <p>
              <strong>Credit Packs:</strong> Purchased one-time credit packs remain available until used. When both a subscription allowance and wallet credits exist, subscription allowances are applied first according to each app’s documented billing policy.
            </p>
            <p>
              <strong>Restoring Purchases:</strong> Use the in-app Restore Purchases option with the store account that completed the purchase. For Avenlith, you may also use your private recovery code to access purchased credit balances across supported platforms.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. AI-Generated Output &amp; User Responsibility
          </h2>
          <p className="mt-3">
            AI features in Avenlith and Sketchly generate summaries, replies, diagrams, stories, and coloring outlines using automated models. AI output can contain inaccuracies—please review important details, dates, code, or external communications before relying on or sharing them. You are responsible for ensuring you have the rights to any photos, documents, or third-party workspace data you submit.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            4. Acceptable Use &amp; Fair Usage
          </h2>
          <p className="mt-3">
            You agree not to abuse, automate, reverse-engineer, or bypass credit, rate-limit, or subscription enforcement mechanisms in our apps or backend APIs. Welcome credits and promotional allowances are intended for genuine individual accounts.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            5. Your Content &amp; Exports
          </h2>
          <p className="mt-3">
            You retain ownership of the notes, books, tasks, and original coloring artwork you create and export. {STUDIO.name} retains all rights to the app software, branding, icons, and underlying code.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            6. Updates &amp; Contact
          </h2>
          <p className="mt-3">
            We may update features, supported integrations, or these Terms from time to time. Questions? Contact us at{' '}
            <a href={`mailto:${STUDIO.email}`} className="font-semibold text-violet-600 underline dark:text-violet-400">
              {STUDIO.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
