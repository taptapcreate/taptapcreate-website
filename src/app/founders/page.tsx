import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Rocket,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { APPS, SITE_URL, STUDIO } from '@/data/apps';
import { FOUNDERS } from '@/data/founders';
import EmailActionButton from '@/components/EmailActionButton';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Founders — Pursharth Zutshi, Mahika Panesar & Paras Bagri',
  description: `Meet the 3 co-founders and software engineers behind ${STUDIO.name}: Pursharth Zutshi (Full-Stack AI Engineer), Mahika Panesar (Frontend Engineer), and Paras Bagri (Full-Stack Engineer) — 6 live shipped apps across iOS, Android, and macOS.`,
  keywords: [
    'Pursharth Zutshi',
    'Mahika Panesar',
    'Paras Bagri',
    'TapTapCreate Founders',
    'Software Engineer',
    'Full Stack Developer',
    'Frontend Engineer',
    'React Next.js Developer',
    'React Native Developer',
    'GNDU',
    'Physics Wallah',
    'Recordbay',
    'Zversal',
  ],
  alternates: {
    canonical: '/founders',
  },
  openGraph: {
    type: 'profile',
    url: `${SITE_URL}/founders`,
    title: 'TapTapCreate Founders — Pursharth Zutshi, Mahika Panesar & Paras Bagri',
    description:
      'Three practicing software engineers building and shipping 6 live apps across iOS, Android, and macOS.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TapTapCreate Founders — 3 Engineers, 6 Shipped Apps',
    description:
      'Meet Pursharth Zutshi, Mahika Panesar & Paras Bagri — LinkedIn, GitHub, portfolios, and verified shipped work.',
  },
};

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export default function FoundersPage() {
  const foundersSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: `Founders & Engineering Team — ${STUDIO.name}`,
      url: `${SITE_URL}/founders`,
      description:
        'Three practicing software engineers who co-founded TapTapCreate and shipped 6 production apps.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: FOUNDERS.map((founder, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Person',
            name: founder.name,
            jobTitle: founder.role,
            description: founder.summary,
            email: `mailto:${founder.email}`,
            url: founder.portfolioUrl || founder.linkedinUrl,
            worksFor: {
              '@type': 'Organization',
              name: STUDIO.name,
              url: SITE_URL,
            },
            ...(founder.location
              ? {
                  homeLocation: {
                    '@type': 'Place',
                    name: founder.location,
                  },
                }
              : {}),
            ...(founder.education
              ? {
                  alumniOf: {
                    '@type': 'CollegeOrUniversity',
                    name: 'Guru Nanak Dev University',
                  },
                }
              : {}),
            knowsAbout: founder.skills,
            sameAs: [
              founder.linkedinUrl,
              founder.githubUrl,
              ...(founder.portfolioUrl ? [founder.portfolioUrl] : []),
            ],
          },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Founders', item: `${SITE_URL}/founders` },
      ],
    },
  ];

  return (
    <div className="pb-20">
      <JsonLd data={foundersSchema} />
      {/* HERO */}
      <section className="studio-grid-bg relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl">
          <div className="h-96 w-[46rem] rounded-full bg-gradient-to-tr from-violet-500/25 via-pink-400/15 to-emerald-400/20" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/90 px-3.5 py-1.5 text-xs font-semibold text-violet-700 shadow-xs dark:border-violet-800/60 dark:bg-violet-950/60 dark:text-violet-300">
              <Users className="h-3.5 w-3.5" />
              <span>The 3 Co-Founders &amp; Software Engineers</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl sm:leading-[1.08]">
              Three engineers.{' '}
              <span className="bg-gradient-to-r from-violet-600 via-pink-500 to-emerald-500 bg-clip-text text-transparent">
                {APPS.length} shipped apps.
              </span>{' '}
              Built end-to-end.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {STUDIO.name} is founded and engineered by three practicing software engineers building in company teams and shipping real products live on the Apple App Store, Google Play, and macOS.
            </p>
          </div>

          {/* Proof-of-Work Stats Strip */}
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {[
              { label: 'Co-Founders', value: '3 Engineers', icon: Users },
              { label: 'Live Products', value: `${APPS.length} Shipped Apps`, icon: Rocket },
              { label: 'Platforms', value: 'iOS · Android · Mac', icon: Layers },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 text-center shadow-xs backdrop-blur transition-transform hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
                  <stat.icon className="h-4.5 w-4.5" />
                </div>
                <div className="mt-3 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER CARDS — UNIFIED MONOGRAM DESIGN */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Meet the Founders
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Industry-tested engineers who ship real software
            </h2>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Full A-to-Z career timeline &amp; repos linked on LinkedIn &amp; GitHub
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FOUNDERS.map((founder) => (
            <article
              key={founder.slug}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#111827]/95 dark:hover:border-slate-700 dark:hover:shadow-black/40 sm:p-7"
            >
              {/* Top Gradient Accent Bar */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
                style={{
                  background: `linear-gradient(90deg, ${founder.accentFrom}, ${founder.accentTo})`,
                }}
              />
              {/* Soft Ambient Corner Glow */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-15 blur-3xl transition-opacity duration-300 group-hover:opacity-25"
                style={{ background: founder.accentFrom }}
              />

              <div className="flex flex-col">
                {/* Centered Monogram Header */}
                <div className="flex items-center gap-4">
                  <div
                    className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold tracking-tight text-white shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-105 dark:ring-slate-900"
                    style={{
                      background: `linear-gradient(135deg, ${founder.accentFrom}, ${founder.accentTo})`,
                    }}
                    aria-label={`${founder.name} initials`}
                  >
                    {founder.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      {founder.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {founder.role}
                    </p>
                  </div>
                </div>

                {/* Background Snapshot Box */}
                <div className="mt-5 space-y-2 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/70">
                  {founder.companies.length > 0 && (
                    <div className="flex items-start gap-2 text-slate-700 dark:text-slate-200">
                      <Building2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: founder.accentFrom }}
                      />
                      <span>
                        <strong className="font-semibold">Background:</strong>{' '}
                        {founder.companies.join(' · ')}
                      </span>
                    </div>
                  )}
                  {founder.education && (
                    <div className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
                      <GraduationCap
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: founder.accentFrom }}
                      />
                      <span>
                        <strong className="font-semibold text-slate-700 dark:text-slate-200">
                          Education:
                        </strong>{' '}
                        {founder.education}
                      </span>
                    </div>
                  )}
                  {(founder.location || founder.githubRepos) && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-slate-500 dark:text-slate-400">
                      {founder.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {founder.location}
                        </span>
                      )}
                      {founder.githubRepos && (
                        <span className="inline-flex items-center gap-1">
                          <Code2 className="h-3.5 w-3.5" />
                          {founder.githubRepos} public GitHub repos
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Bio */}
                <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {founder.summary}
                </p>

                {/* Engineering Highlights */}
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                  {founder.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: founder.accentFrom }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {founder.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Email + Portfolio + LinkedIn + GitHub CTAs */}
              <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <EmailActionButton
                  email={founder.email}
                  subject={`Connecting with ${founder.name} — TapTapCreate`}
                  variant="inline"
                  accentColor={founder.accentFrom}
                />

                {founder.portfolioUrl && (
                  <a
                    href={founder.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:opacity-95"
                    style={{
                      background: `linear-gradient(135deg, ${founder.accentFrom}, ${founder.accentTo})`,
                    }}
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>Visit Portfolio Website</span>
                    <ArrowUpRight className="h-3 w-3 opacity-85" />
                  </a>
                )}

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0A66C2] px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#004182]"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3 opacity-80" />
                  </a>
                  <a
                    href={founder.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:border-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 opacity-80" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY RECRUITERS LOVE THIS TEAM */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-slate-50/80 p-7 dark:border-slate-800 dark:bg-[#0d1322] sm:p-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Engineering Signal
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Why hiring teams &amp; recruiters value builders who ship
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Beyond our full-time roles in software companies, we take products from a blank repo all the way to real users on Google Play, the Apple App Store, and macOS.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Rocket,
                title: 'End-to-End Ownership',
                desc: 'Architecture, UI/UX, release builds, App Store & Play Store compliance, billing, and post-launch updates.',
              },
              {
                icon: Code2,
                title: 'Cross-Platform Depth',
                desc: 'Shipping across iOS, Android, macOS Desktop, React Native, Electron, Swift WidgetKit, and modern Next.js web.',
              },
              {
                icon: Cpu,
                title: 'AI & Backend Systems',
                desc: 'Practical LLM integrations, credit/entitlement workflows, MongoDB APIs, and robust error recovery.',
              },
              {
                icon: ShieldCheck,
                title: 'Privacy & UX Craft',
                desc: 'Local-first storage, explicit preview approval before AI calls, on-device OCR, and clean accessible design.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-[#111827]/90"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHIPPED PROOF OF WORK */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Proof of Work
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Production apps we’ve built &amp; shipped
            </h2>
          </div>
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:underline dark:text-violet-400"
          >
            Explore all {APPS.length} apps
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((app) => (
            <Link
              key={app.slug}
              href={`/apps/${app.slug}`}
              className="group flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-[#111827]/90"
            >
              <img
                src={app.icon}
                alt={app.name}
                className="h-12 w-12 shrink-0 rounded-xl border border-slate-200/70 object-cover dark:border-slate-700"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-bold text-slate-900 dark:text-white">
                    {app.name}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
                </div>
                <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                  {app.category} · {app.platforms.join(' · ')}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* RECRUITER CONTACT CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-600 p-8 text-white shadow-xl sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Hiring engineers or want to collaborate?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
              Connect with Pursharth, Mahika, or Paras directly on LinkedIn &amp; GitHub—or reach out to our team for engineering opportunities, consulting, or partnerships.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <EmailActionButton
              email={STUDIO.email}
              subject="Engineering Opportunity / Collaboration"
              label="Email Team"
              variant="cta"
            />
            <Link
              href="/support#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              Contact Form
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
