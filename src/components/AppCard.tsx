import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Monitor, Smartphone } from 'lucide-react';
import type { TapTapApp } from '@/data/apps';
import StoreButtons from './StoreButtons';

function PlatformBadge({ platform }: { platform: string }) {
  const isMac = platform === 'macOS';
  return (
    <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200">
      {isMac ? <Monitor className="h-3 w-3" /> : <Smartphone className="h-3 w-3" />}
      {platform}
    </span>
  );
}

export default function AppCard({ app }: { app: TapTapApp }) {
  const topHighlights = app.featureGroups[0]?.highlights.slice(0, 3) ?? [];

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#111827]/90 dark:hover:border-slate-700 dark:hover:shadow-black/40 sm:p-7">
      {/* Subtle top accent glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-25"
        style={{ background: app.accentColor }}
      />

      <div>
        {/* Header Row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={app.icon}
              alt={`${app.name} icon`}
              className="h-16 w-16 shrink-0 rounded-2xl border border-slate-200/80 object-cover shadow-md dark:border-slate-700"
            />
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor: `${app.accentColor}18`,
                    color: app.accentColor,
                  }}
                >
                  {app.badgeText}
                </span>
                {app.comingSoon && (
                  <span className="inline-flex items-center rounded-full border border-amber-300/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-300">
                    Coming Soon
                  </span>
                )}
              </div>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {app.name}
              </h3>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {app.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {app.tagline}
        </p>

        {/* Platforms */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {app.platforms.map((platform) => (
            <PlatformBadge key={platform} platform={platform} />
          ))}
        </div>

        {/* Key Highlights */}
        <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 dark:border-slate-800">
          {topHighlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: app.accentColor }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Download Buttons + Footer CTA */}
      <div className="mt-6 space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800">
        <StoreButtons links={app.storeLinks} variant="card" />

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
            {app.category}
          </span>
          <Link
            href={`/apps/${app.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:opacity-95"
            style={{
              background: `linear-gradient(135deg, ${app.accentColor}, ${app.accentSecondary})`,
            }}
          >
            View App Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
