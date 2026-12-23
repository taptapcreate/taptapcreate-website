import React from 'react';
import { ArrowUpRight, Monitor } from 'lucide-react';
import type { StoreLink } from '@/data/apps';

function AppleIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

function PlayStoreIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.48 1.48 0 01-.61-1.202V3.016c0-.476.23-.922.609-1.202z" fill="#32BBFF" />
      <path d="M17.213 8.58l-3.421 3.42 3.421 3.42 3.86-2.207c.917-.524.917-1.902 0-2.426l-3.86-2.207z" fill="#FFBC00" />
      <path d="M13.792 12L3.61 22.186c.357.258.828.327 1.258.081l12.345-6.847L13.792 12z" fill="#F14336" />
      <path d="M17.213 8.58L4.868 1.733a1.464 1.464 0 00-1.259.081L13.792 12l3.421-3.42z" fill="#00E676" />
    </svg>
  );
}

function getPlatformMeta(platform: StoreLink['platform']) {
  switch (platform) {
    case 'Android':
      return {
        shortLabel: 'Android',
        eyebrow: 'Android · Get it on',
        icon: <PlayStoreIcon className="h-4 w-4 shrink-0" />,
        cardClass:
          'border-emerald-200/90 bg-emerald-50/70 text-emerald-900 hover:border-emerald-300 hover:bg-emerald-100/80 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-950/70',
      };
    case 'iOS':
      return {
        shortLabel: 'iOS',
        eyebrow: 'iOS · Download on',
        icon: <AppleIcon className="h-4 w-4 shrink-0" />,
        cardClass:
          'border-slate-200/90 bg-slate-50 text-slate-900 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-700/80',
      };
    case 'macOS':
    default:
      return {
        shortLabel: 'Desktop',
        eyebrow: 'Desktop · macOS',
        icon: <Monitor className="h-4 w-4 shrink-0" />,
        cardClass:
          'border-violet-200/90 bg-violet-50/70 text-violet-900 hover:border-violet-300 hover:bg-violet-100/80 dark:border-violet-900/70 dark:bg-violet-950/40 dark:text-violet-200 dark:hover:bg-violet-950/70',
      };
  }
}

export default function StoreButtons({
  links,
  variant = 'detail',
  accentColor,
  accentSecondary,
}: {
  links: StoreLink[];
  variant?: 'card' | 'detail';
  accentColor?: string;
  accentSecondary?: string;
}) {
  if (variant === 'card') {
    return (
      <div className="flex flex-wrap gap-2">
        {links.map((store) => {
          const meta = getPlatformMeta(store.platform);
          if (store.disabled) {
            return (
              <span
                key={`${store.platform}-${store.label}`}
                aria-disabled="true"
                title="Coming Soon"
                className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/80 px-3 py-1.5 text-xs font-semibold text-slate-400 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-500"
              >
                <span className="opacity-60">{meta.icon}</span>
                <span>{meta.shortLabel} · Soon</span>
              </span>
            );
          }
          return (
            <a
              key={`${store.platform}-${store.label}`}
              href={store.href}
              target="_blank"
              rel="noopener noreferrer"
              title={store.note ? `${store.label} — ${store.note}` : `${meta.shortLabel}: ${store.label}`}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all hover:-translate-y-0.5 ${meta.cardClass}`}
            >
              {meta.icon}
              <span>{meta.shortLabel}</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <>
      {links.map((store) => {
        const meta = getPlatformMeta(store.platform);
        const isPrimary = store.platform !== 'macOS';
        if (store.disabled) {
          return (
            <button
              key={`${store.platform}-${store.label}`}
              type="button"
              disabled
              aria-disabled="true"
              title={store.note || 'Coming Soon'}
              className="inline-flex cursor-not-allowed items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-100 px-4 py-2.5 text-left text-slate-500 opacity-80 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-400"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-200/80 opacity-70 dark:bg-slate-700/70">
                {meta.icon}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Coming Soon · {store.platform}
                </span>
                <span className="text-sm font-bold">{store.label}</span>
              </span>
            </button>
          );
        }
        return (
          <a
            key={`${store.platform}-${store.label}`}
            href={store.href}
            target="_blank"
            rel="noopener noreferrer"
            title={store.note}
            className="inline-flex items-center gap-3 rounded-2xl border border-transparent px-4 py-2.5 text-left text-white shadow-md transition-transform hover:-translate-y-0.5"
            style={
              isPrimary && accentColor && accentSecondary
                ? {
                    background: `linear-gradient(135deg, ${accentColor}, ${accentSecondary})`,
                  }
                : {
                    background:
                      'linear-gradient(135deg, #0f172a, #334155)',
                  }
            }
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
              {meta.icon}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] font-medium uppercase tracking-wider text-white/80">
                {meta.eyebrow}
              </span>
              <span className="text-sm font-bold">{store.label}</span>
            </span>
            <ArrowUpRight className="ml-1 h-4 w-4 opacity-85" />
          </a>
        );
      })}
    </>
  );
}
