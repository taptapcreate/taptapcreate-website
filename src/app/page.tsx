import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
  Monitor,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { APPS, SITE_URL, STUDIO, STUDIO_FAQS } from '@/data/apps';
import { FOUNDERS } from '@/data/founders';
import AppCard from '@/components/AppCard';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    url: SITE_URL,
    title: `${STUDIO.name} — Mobile & Mac AI, Creative & Productivity Apps`,
    description: STUDIO.description,
  },
};

export default function HomePage() {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: STUDIO.name,
      url: SITE_URL,
      email: STUDIO.email,
      description: STUDIO.description,
      founders: FOUNDERS.map((f) => ({
        '@type': 'Person',
        name: f.name,
        jobTitle: f.role,
        sameAs: [f.linkedinUrl, f.githubUrl, ...(f.portfolioUrl ? [f.portfolioUrl] : [])],
      })),
      sameAs: [STUDIO.appleDeveloperUrl, STUDIO.googlePlayDeveloperUrl],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: STUDIO.name,
      url: SITE_URL,
      description: STUDIO.description,
      publisher: { '@type': 'Organization', name: STUDIO.name },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: STUDIO_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <JsonLd data={structuredData} />
      {/* HERO SECTION */}
      <section className="studio-grid-bg relative border-b border-slate-200/80 dark:border-slate-800/80">
        {/* Background glows */}
        <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl">
          <div className="h-96 w-[44rem] rounded-full bg-gradient-to-tr from-violet-500/25 via-sky-400/20 to-orange-400/20 dark:from-violet-600/25 dark:via-sky-500/15 dark:to-orange-500/15" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/80 px-3.5 py-1.5 text-xs font-semibold text-violet-700 shadow-xs dark:border-violet-800/60 dark:bg-violet-950/60 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Independent Software Studio · iOS, Android &amp; macOS</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl sm:leading-[1.08]">
              Apps built to help you{' '}
              <span className="bg-gradient-to-r from-violet-600 via-sky-500 to-orange-500 bg-clip-text text-transparent">
                create, think &amp; finish
              </span>
              .
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {STUDIO.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/apps"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:shadow-white/10 dark:hover:bg-slate-100"
              >
                Explore All {APPS.length} Apps
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                About {STUDIO.name}
              </Link>
            </div>

            {/* Platform Pills */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-violet-500" />
                iPhone &amp; iPad
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-emerald-500" />
                Android Devices
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Monitor className="h-3.5 w-3.5 text-sky-500" />
                macOS Desktop &amp; Widgets
              </span>
            </div>
          </div>

          {/* App Dock Strip */}
          <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
            {APPS.map((app) => (
              <Link
                key={app.slug}
                href={`/apps/${app.slug}`}
                className="group flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white/90 p-4 text-center shadow-sm backdrop-blur transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700"
              >
                <img
                  src={app.icon}
                  alt={app.name}
                  className="h-14 w-14 rounded-2xl border border-slate-200/70 object-cover shadow-sm transition-transform group-hover:scale-105 dark:border-slate-700"
                />
                <span className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {app.shortName}
                </span>
                <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {app.platforms.join(' · ')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED APPS GRID */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Our Product Lineup
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Six focused apps, one design standard
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Every TapTapCreate app is crafted around fast local workflows, clear user control over AI requests, and native OS integration.
            </p>
          </div>
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300"
          >
            Filter &amp; compare apps
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {APPS.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </section>

      {/* VISUAL SHOWCASE STRIP */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-[#0d1322]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                Built for Real Work &amp; Play
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                From family camera sketches to macOS desktop studios
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Whether a child is turning a toy photo into a glitter coloring puzzle on Sketchly or an author is drafting chapters inside Avenlith for Mac’s Book Studio, every screen is tailored to the device in front of you.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  'Native macOS WidgetKit extensions & Finder Quick Actions',
                  'Cross-device Avenlith recovery code for purchased credit balances',
                  'Explicit preview approval before sending workplace or document content to AI',
                  'Watermark-free coloring & PDF book exports in Sketchly',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/apps/ai-notes-mac"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-violet-700"
                >
                  Explore Avenlith for Mac
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/apps/sketchly"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  Explore Sketchly
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-md dark:border-slate-800 dark:bg-slate-900">
                <img
                  src="/images/previews/ai-notes-mac-preview.png"
                  alt="Avenlith for Mac workspace"
                  className="aspect-[16/10] w-full rounded-xl object-cover object-top"
                />
                <div className="mt-3 px-1">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Avenlith for Mac
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Book Studio, Screenshot Explain, Apple Notes &amp; Connectors
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-md dark:border-slate-800 dark:bg-slate-900">
                <img
                  src="/images/previews/sketchly-preview.jpg"
                  alt="Sketchly camera-to-sketch artwork"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <div className="mt-3 px-1">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Sketchly
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Camera to coloring pages, AR puzzles &amp; printable books
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            TapTapCreate Philosophy
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Designed with clarity, speed, and respect for your data
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Lock,
              title: 'Local-First Storage',
              desc: 'Your notes, tasks, and coloring drafts live on your device—readable offline and exportable anytime.',
              color: 'text-violet-600 dark:text-violet-400',
              bg: 'bg-violet-50 dark:bg-violet-950/50',
            },
            {
              icon: ShieldCheck,
              title: 'Consent Before AI',
              desc: 'Preview exact spreadsheet ranges, video frames, or workplace tasks before anything is sent to AI.',
              color: 'text-emerald-600 dark:text-emerald-400',
              bg: 'bg-emerald-50 dark:bg-emerald-950/50',
            },
            {
              icon: Cpu,
              title: 'Native OS Craft',
              desc: 'Swift WidgetKit extensions, Apple Vision OCR, ARKit/ARCore puzzles, and macOS Services.',
              color: 'text-sky-600 dark:text-sky-400',
              bg: 'bg-sky-50 dark:bg-sky-950/50',
            },
            {
              icon: Layers,
              title: 'Flexible Credits & Pro',
              desc: 'Start free on every app, unlock Pro allowances across Apple devices, or pick non-expiring packs.',
              color: 'text-orange-600 dark:text-orange-400',
              bg: 'bg-orange-50 dark:bg-orange-950/50',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#111827]/80"
            >
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.bg}`}>
                <item.icon className={`h-5 w-5 ${item.color}`} />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK FAQ + SUPPORT CTA */}
      <section className="border-t border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-[#0d1322]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                Common Questions
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Everything you need to know
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Questions about cross-device credits, Apple Store subscriptions, or how our apps keep data private? Visit our full Support hub.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                >
                  Open Support &amp; FAQ
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  Email {STUDIO.email}
                </a>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {STUDIO_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/90"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {faq.category}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
