'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Sparkles, Sun, X, ChevronDown } from 'lucide-react';
import { APPS, STUDIO } from '@/data/apps';
import { useTheme } from './ThemeProvider';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Apps', href: '/apps' },
  { label: 'Founders', href: '/founders' },
  { label: 'About', href: '/about' },
  { label: 'Support', href: '/support' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appsMenuOpen, setAppsMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#090d16]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-slate-900 dark:text-white"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-white shadow-sm shadow-violet-500/25 transition-transform duration-200 group-hover:scale-105">
            <Sparkles className="h-4.5 w-4.5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight">{STUDIO.name}</span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Mobile &amp; Mac Studio
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          <Link
            href="/"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive('/')
                ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
            }`}
          >
            Home
          </Link>

          {/* Apps Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setAppsMenuOpen(true)}
            onMouseLeave={() => setAppsMenuOpen(false)}
          >
            <Link
              href="/apps"
              className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive('/apps')
                  ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
              }`}
            >
              Apps
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </Link>

            {appsMenuOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
                  {APPS.map((app) => (
                    <Link
                      key={app.slug}
                      href={`/apps/${app.slug}`}
                      onClick={() => setAppsMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
                    >
                      <img
                        src={app.icon}
                        alt={app.name}
                        className="h-10 w-10 rounded-xl border border-slate-200/80 object-cover dark:border-slate-700"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                            {app.name}
                          </span>
                          <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {app.platforms.join(' · ')}
                          </span>
                        </div>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {app.subtitle}
                        </p>
                      </div>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-slate-100 pt-1 dark:border-slate-800">
                    <Link
                      href="/apps"
                      onClick={() => setAppsMenuOpen(false)}
                      className="block rounded-xl px-3 py-2 text-center text-xs font-semibold text-violet-600 hover:bg-violet-50 dark:text-violet-400 dark:hover:bg-violet-950/40"
                    >
                      View all {APPS.length} TapTapCreate apps →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/founders"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive('/founders')
                ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
            }`}
          >
            Founders
          </Link>
          <Link
            href="/about"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive('/about')
                ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
            }`}
          >
            About
          </Link>
          <Link
            href="/support"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive('/support')
                ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
            }`}
          >
            Support
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/apps"
            className="hidden rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 sm:inline-flex"
          >
            Explore Apps
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#090d16]">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium ${
                  isActive(item.href)
                    ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Our Apps
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {APPS.map((app) => (
                <Link
                  key={app.slug}
                  href={`/apps/${app.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  <img
                    src={app.icon}
                    alt={app.name}
                    className="h-8 w-8 rounded-lg object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {app.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {app.platforms.join(' · ')}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
