import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Code2, Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { APPS, SITE_URL, STUDIO } from '@/data/apps';

export const metadata: Metadata = {
  title: 'About TapTapCreate',
  description: `Learn about ${STUDIO.name}, co-founded by Pursharth Zutshi, Mahika Panesar, and Paras Bagri, and how we craft creative, AI, and productivity apps for iOS, Android, and macOS.`,
  alternates: { canonical: '/about' },
  openGraph: {
    url: `${SITE_URL}/about`,
    title: `About ${STUDIO.name}`,
    description: `Meet the studio behind Sketchly, Avenlith, Todo List, Age Calculator, and Money Manager.`,
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
        About the Studio
      </span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
        Building calm, capable apps for everyday life.
      </h1>
      <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
        {STUDIO.name} is an independent product studio co-founded by three software engineers—Pursharth Zutshi, Mahika Panesar, and Paras Bagri. We design and engineer focused applications for iPhone, iPad, Android, and macOS—combining playful creativity, practical AI workflows, and local-first productivity tools.
      </p>

      <div className="mt-6">
        <Link
          href="/founders"
          className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-700"
        >
          Meet the 3 Co-Founders
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Studio Story & Stack */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            Why TapTapCreate exists
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Great software shouldn’t force you into noisy feeds or lock your personal work in opaque clouds. Whether it’s a child turning a toy photo into a coloring puzzle or a Mac user drafting a book with keyboard shortcuts, we build tools that respect your focus and stay fast offline.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400">
            <Code2 className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            Native-first cross-platform craft
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Our apps blend React Native / Expo and Skia graphics on mobile with Electron, Swift WidgetKit extensions, Apple Vision OCR, ARKit/ARCore, and macOS Services on desktop—giving each platform the integrations people actually expect.
          </p>
        </div>
      </div>

      {/* Principles */}
      <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50/80 p-7 dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Our Engineering Principles
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Explicit Consent',
              text: 'Before AI sees a spreadsheet range, video frame, or workplace task, you review and approve the exact preview.',
            },
            {
              icon: Layers,
              title: 'Local-First Ownership',
              text: 'Notes, tasks, and artwork drafts stay on your device with JSON, Markdown, or PDF exports.',
            },
            {
              icon: Cpu,
              title: 'On-Device When Possible',
              text: 'Apple Vision screenshot OCR, speech dictation, and interactive desktop widgets run directly on your machine.',
            },
          ].map((pillar) => (
            <div key={pillar.title}>
              <pillar.icon className="h-5 w-5 text-violet-600 dark:text-violet-400" />
              <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* App Lineup Summary */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Apps in the TapTapCreate Family
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {APPS.map((app) => (
            <Link
              key={app.slug}
              href={`/apps/${app.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-[#111827]/90"
            >
              <img
                src={app.icon}
                alt={app.name}
                className="h-14 w-14 rounded-2xl border border-slate-200/70 object-cover dark:border-slate-700"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-bold text-slate-900 dark:text-white">
                    {app.name}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                  {app.subtitle}
                </p>
                <p className="mt-1 text-[11px] font-medium text-violet-600 dark:text-violet-400">
                  {app.platforms.join(' · ')}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Storefront Links */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Find TapTapCreate on Official Stores
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Questions or partnership inquiries? Reach us at {STUDIO.email}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={STUDIO.appleDeveloperUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white dark:bg-white dark:text-slate-900"
          >
            Apple App Store
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={STUDIO.googlePlayDeveloperUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
          >
            Google Play
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
