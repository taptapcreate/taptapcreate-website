import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  HelpCircle,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { APPS, getAppBySlug, SITE_URL, STUDIO } from '@/data/apps';
import AppPreviewShowcase from '@/components/AppPreviewShowcase';
import StoreButtons from '@/components/StoreButtons';
import JsonLd from '@/components/JsonLd';

export function generateStaticParams() {
  return APPS.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) {
    return { title: 'App Not Found' };
  }
  return {
    title: `${app.name} — ${app.subtitle}`,
    description: app.tagline,
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/apps/${app.slug}`,
      title: `${app.name} — ${app.subtitle}`,
      description: app.tagline,
      images: [
        {
          url: `${SITE_URL}${app.previewImage || app.icon}`,
          alt: app.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${app.name} — ${app.subtitle}`,
      description: app.tagline,
      images: [`${SITE_URL}${app.previewImage || app.icon}`],
    },
  };
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) {
    notFound();
  }

  const otherApps = APPS.filter((item) => item.slug !== app.slug);

  const appSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: app.name,
      applicationCategory: app.category,
      operatingSystem: app.platforms.join(', '),
      description: app.description,
      url: `${SITE_URL}/apps/${app.slug}`,
      image: `${SITE_URL}${app.icon}`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      author: {
        '@type': 'Organization',
        name: STUDIO.name,
        url: SITE_URL,
      },
      installUrl: app.storeLinks.filter((s) => !s.disabled).map((s) => s.href),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: app.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Apps', item: `${SITE_URL}/apps` },
        { '@type': 'ListItem', position: 3, name: app.name, item: `${SITE_URL}/apps/${app.slug}` },
      ],
    },
  ];

  return (
    <div className="pb-20">
      <JsonLd data={appSchema} />
      {/* HERO HEADER */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/60 pt-10 pb-16 dark:border-slate-800/80 dark:bg-[#0b101d]">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
          style={{ background: app.accentColor }}
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Apps
          </Link>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4">
                <img
                  src={app.icon}
                  alt={`${app.name} icon`}
                  className="h-20 w-20 rounded-3xl border border-slate-200/80 object-cover shadow-lg dark:border-slate-700"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: `${app.accentColor}1c`,
                        color: app.accentColor,
                      }}
                    >
                      {app.badgeText}
                    </span>
                    {app.comingSoon && (
                      <span className="inline-flex items-center rounded-full border border-amber-300/80 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    {app.name}
                  </h1>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {app.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {app.description}
              </p>

              {/* Store CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <StoreButtons
                  links={app.storeLinks}
                  variant="detail"
                  accentColor={app.accentColor}
                  accentSecondary={app.accentSecondary}
                />
                <Link
                  href="/support#contact"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  Ask Support
                </Link>
              </div>

              {/* Hero Stats */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {app.heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </div>
                    <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive or Image Showcase */}
            <div className="lg:col-span-6">
              <AppPreviewShowcase app={app} />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES DEEP DIVE */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: app.accentColor }}
          >
            Capabilities
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            What {app.shortName} gives you
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {app.featureGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#111827]/90 sm:p-7"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4.5 w-4.5" style={{ color: app.accentColor }} />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {group.description}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                {group.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0"
                      style={{ color: app.accentColor }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Integrations Strip */}
        <div className="mt-8 rounded-3xl border border-slate-200/90 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Cpu className="h-5 w-5" style={{ color: app.accentColor }} />
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Platform &amp; System Integrations
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {app.integrations.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PLANS & PRICING MODEL */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: app.accentColor }}
            >
              Plans &amp; Access
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Free to start, flexible when you upgrade
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Exact localized pricing is shown inside the App Store &amp; Google Play in your region.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {app.plans.map((plan) => (
            <div
              key={plan.name}
              className="flex flex-col rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#111827]/90"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {plan.name}
                </h3>
                {plan.badge && (
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: `${app.accentColor}18`,
                      color: app.accentColor,
                    }}
                  >
                    {plan.badge}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {plan.summary}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                {plan.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <Layers
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: app.accentColor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PRIVACY & APP FAQS */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Privacy Card */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Privacy &amp; Data Handling
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Identifier: {app.bundleId}
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-3">
              {app.privacyHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Link
                href="/privacy"
                className="text-xs font-semibold text-violet-600 hover:underline dark:text-violet-400"
              >
                Read full {STUDIO.name} Privacy Policy →
              </Link>
            </div>
          </div>

          {/* App FAQs */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" style={{ color: app.accentColor }} />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {app.shortName} FAQ
              </h2>
            </div>

            {app.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]/90"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OTHER APPS */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="border-t border-slate-200 pt-12 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              More apps by {STUDIO.name}
            </h2>
            <Link
              href="/apps"
              className="text-xs font-semibold text-violet-600 hover:underline dark:text-violet-400"
            >
              View All Apps →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherApps.map((other) => (
              <Link
                key={other.slug}
                href={`/apps/${other.slug}`}
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90"
              >
                <img
                  src={other.icon}
                  alt={other.name}
                  className="h-12 w-12 rounded-xl border border-slate-200/70 object-cover dark:border-slate-700"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                    {other.name}
                  </div>
                  <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {other.platforms.join(' · ')}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
