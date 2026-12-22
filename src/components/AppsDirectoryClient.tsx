'use client';

import React, { useMemo, useState } from 'react';
import { APPS, type AppCategory, type Platform } from '@/data/apps';
import AppCard from './AppCard';

const PLATFORM_FILTERS: Array<'All' | Platform> = ['All', 'iOS', 'Android', 'macOS'];
const CATEGORY_FILTERS: Array<'All' | AppCategory> = [
  'All',
  'Creativity',
  'AI & Writing',
  'Productivity',
  'Utilities',
  'Finance',
];

export default function AppsDirectoryClient() {
  const [platform, setPlatform] = useState<'All' | Platform>('All');
  const [category, setCategory] = useState<'All' | AppCategory>('All');

  const filtered = useMemo(() => {
    return APPS.filter((app) => {
      const matchPlatform = platform === 'All' || app.platforms.includes(platform);
      const matchCategory = category === 'All' || app.category === category;
      return matchPlatform && matchCategory;
    });
  }, [platform, category]);

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Platform:
          </span>
          {PLATFORM_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPlatform(item)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                platform === item
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Category:
          </span>
          {CATEGORY_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                category === item
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No apps match that combination.
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Reset filters to view all {APPS.length} TapTapCreate apps.
          </p>
          <button
            type="button"
            onClick={() => {
              setPlatform('All');
              setCategory('All');
            }}
            className="mt-4 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filtered.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}
