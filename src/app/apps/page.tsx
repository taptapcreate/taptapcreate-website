import type { Metadata } from 'next';
import AppsDirectoryClient from '@/components/AppsDirectoryClient';
import { STUDIO } from '@/data/apps';

export const metadata: Metadata = {
  title: 'All Apps',
  description: `Browse all mobile and macOS apps built by ${STUDIO.name}: Sketchly, Avenlith, Avenlith for Mac, Todo List, Age Calculator, and Money Manager.`,
};

export default function AppsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
          {STUDIO.name} Catalog
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Apps for Mobile &amp; Desktop
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Explore our complete suite across iOS, Android, and macOS. Select any app to inspect features, pricing tiers, platform integrations, and privacy details.
        </p>
      </div>

      <div className="mt-10">
        <AppsDirectoryClient />
      </div>
    </div>
  );
}
