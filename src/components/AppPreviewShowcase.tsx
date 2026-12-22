'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Camera,
  Check,
  Clock,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Gift,
  Heart,
  Layers,
  MessageSquare,
  Mic,
  Palette,
  PieChart,
  Share2,
  Sparkles,
  Wallet,
  Wand2,
} from 'lucide-react';
import type { TapTapApp } from '@/data/apps';

export default function AppPreviewShowcase({ app }: { app: TapTapApp }) {
  const [notesMode, setNotesMode] = useState<'notes' | 'reply'>('notes');
  const [todoTab, setTodoTab] = useState<'workspace' | 'widgets'>('workspace');
  const [ageTab, setAgeTab] = useState<'tools' | 'astro'>('tools');
  const [moneyTab, setMoneyTab] = useState<'dashboard' | 'budget'>('dashboard');
  const [hideBalance, setHideBalance] = useState(false);

  // Apps with real high-res screenshots / artwork from the repository
  if (app.previewImage) {
    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/40">
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {app.name} Preview
          </span>
          <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {app.platforms.join(' · ')}
          </span>
        </div>
        <div className="bg-slate-100/70 p-3 dark:bg-slate-950/60 sm:p-5">
          <img
            src={app.previewImage}
            alt={app.previewCaption || app.name}
            className="w-full rounded-2xl border border-slate-200/60 object-cover shadow-md dark:border-slate-800"
          />
          {app.previewCaption && (
            <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
              {app.previewCaption}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Interactive preview for Avenlith Mobile
  if (app.slug === 'ai-notes') {
    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#0F172A] p-6 text-white shadow-xl shadow-violet-950/20 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <img
              src={app.icon}
              alt={app.name}
              className="h-9 w-9 rounded-xl border border-white/10 object-cover"
            />
            <div>
              <div className="text-sm font-semibold">Avenlith</div>
              <div className="text-[11px] text-slate-400">Interactive Feature Preview</div>
            </div>
          </div>
          <div className="inline-flex rounded-xl bg-white/10 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setNotesMode('notes')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                notesMode === 'notes' ? 'bg-violet-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Smart Notes
            </button>
            <button
              type="button"
              onClick={() => setNotesMode('reply')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                notesMode === 'reply' ? 'bg-sky-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Smart Reply
            </button>
          </div>
        </div>

        {notesMode === 'notes' ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#1B2C44] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                Supported Sources
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-200">
                {[
                  { icon: FileText, label: 'PDF & Office Docs' },
                  { icon: Camera, label: 'Up to 5 Photos' },
                  { icon: Mic, label: 'Voice (up to 5 min)' },
                  { icon: Layers, label: 'Video Frames' },
                  { icon: Palette, label: 'iPad Sketch' },
                  { icon: Calendar, label: 'Calendar & Places' },
                ].map((src) => (
                  <div
                    key={src.label}
                    className="flex items-center gap-2 rounded-xl bg-white/5 px-2.5 py-2"
                  >
                    <src.icon className="h-3.5 w-3.5 text-violet-400" />
                    <span>{src.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1B2C44] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                13 Formats &amp; Visuals
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  'Summary',
                  'Bullet Points',
                  'Meeting Minutes',
                  'Study Guide',
                  'Quiz Gen',
                  'Code Explainer',
                  'Email Draft',
                  'Mermaid Mindmap',
                ].map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Choose Brief, Standard, Detailed, or Pro In-depth across 20 output languages, then export to Markdown, Text, or Apple Notes.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#1B2C44] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                <MessageSquare className="h-3.5 w-3.5" />
                Reply, Compose &amp; Refine
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                Generate 3 reply options free (5 with Pro) tailored to your tone, length, platform, and language—or attach a Word, Excel, or CSV document for grounded context.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#1B2C44] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <Wand2 className="h-3.5 w-3.5" />
                Pro Communication Tools
              </div>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Explain before replying: spot hidden asks &amp; ambiguities</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>How my message could sound: catch tone pitfalls early</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Interactive preview for Age Calculator – DOB & Zodiac
  if (app.slug === 'age-calculator') {
    return (
      <div className="overflow-hidden rounded-3xl border border-blue-200/80 bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900 p-6 text-white shadow-xl shadow-blue-950/20 dark:border-blue-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <img
              src={app.icon}
              alt={app.name}
              className="h-9 w-9 rounded-xl border border-white/15 object-cover"
            />
            <div>
              <div className="text-sm font-semibold">Age Calculator – DOB &amp; Zodiac</div>
              <div className="text-[11px] text-blue-200/80">Interactive Feature Preview</div>
            </div>
          </div>
          <div className="inline-flex rounded-xl bg-white/10 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setAgeTab('tools')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                ageTab === 'tools' ? 'bg-blue-600 text-white' : 'text-blue-100/80 hover:text-white'
              }`}
            >
              Age &amp; Tools
            </button>
            <button
              type="button"
              onClick={() => setAgeTab('astro')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                ageTab === 'astro' ? 'bg-indigo-500 text-white' : 'text-blue-100/80 hover:text-white'
              }`}
            >
              Zodiac &amp; Planets
            </button>
          </div>
        </div>

        {ageTab === 'tools' ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
                <Clock className="h-3.5 w-3.5" />
                Exact Age Breakdown
              </div>
              <div className="mt-3 text-xl font-bold text-white">25 yrs · 11 mos · 18 days</div>
              <p className="mt-1.5 text-xs text-blue-100/75">
                Live tracking in weeks, days, hours, minutes, seconds &amp; heartbeats—plus birthday milestone countdowns.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                <Heart className="h-3.5 w-3.5" />
                Specialized Calculators
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-blue-50">
                {[
                  'Baby Age',
                  'Future Age',
                  'Reverse DOB',
                  'Love Tracker',
                  'Pet Age',
                  'Milestones',
                ].map((tool) => (
                  <div key={tool} className="rounded-xl bg-white/10 px-2.5 py-2 text-center font-medium">
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                Zodiac &amp; Planetary Ages
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-blue-100/80">
                Explore Western &amp; Chinese zodiac signs, spirit animals, birthstones, lucky numbers, compatibility—and see your age on Mercury, Venus, Mars, Jupiter &amp; Saturn.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-pink-300">
                <Gift className="h-3.5 w-3.5" />
                Greetings Library
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-blue-100/80">
                Browse hundreds of curated wishes for Birthdays, Anniversaries, Holidays, Family, Motivation, Thank You &amp; Sorry—share with one tap.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Interactive preview for Money Manager – Track Expenses
  if (app.slug === 'money-manager') {
    return (
      <div className="overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-[#062b1f] via-[#063829] to-slate-900 p-6 text-white shadow-xl shadow-emerald-950/20 dark:border-emerald-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <img
              src={app.icon}
              alt={app.name}
              className="h-9 w-9 rounded-xl border border-white/15 bg-white object-cover p-0.5"
            />
            <div>
              <div className="text-sm font-semibold">Money Manager – Track Expenses</div>
              <div className="text-[11px] text-emerald-200/80">Interactive v1.0.3 Preview</div>
            </div>
          </div>
          <div className="inline-flex rounded-xl bg-white/10 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setMoneyTab('dashboard')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                moneyTab === 'dashboard'
                  ? 'bg-emerald-600 text-white'
                  : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => setMoneyTab('budget')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                moneyTab === 'budget'
                  ? 'bg-teal-600 text-white'
                  : 'text-emerald-100/80 hover:text-white'
              }`}
            >
              Budgets &amp; Trends
            </button>
          </div>
        </div>

        {moneyTab === 'dashboard' ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="h-3.5 w-3.5" />
                  Personal Profile
                </span>
                <button
                  type="button"
                  onClick={() => setHideBalance((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[10px] font-semibold normal-case text-white hover:bg-white/20"
                >
                  {hideBalance ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  {hideBalance ? 'Show' : 'Hide'}
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-emerald-500/15 p-2.5">
                  <div className="text-[10px] text-emerald-200/80">Income</div>
                  <div className="mt-0.5 text-sm font-bold">{hideBalance ? '••••' : '$4,250'}</div>
                </div>
                <div className="rounded-xl bg-rose-500/15 p-2.5">
                  <div className="text-[10px] text-rose-200/80">Expenses</div>
                  <div className="mt-0.5 text-sm font-bold">{hideBalance ? '••••' : '$1,840'}</div>
                </div>
              </div>
              <p className="mt-2.5 text-[11px] text-emerald-100/75">
                Tap Hide/Show to preview the Dashboard Privacy Balance toggle.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-300">
                <Share2 className="h-3.5 w-3.5" />
                Quick Entry &amp; Share
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                {['Today', 'Yesterday'].map((d) => (
                  <span key={d} className="rounded-full bg-emerald-500/20 px-2.5 py-1 font-medium text-emerald-100">
                    {d}
                  </span>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                {['+$5', '+$10', '+$50', '+$100'].map((amt) => (
                  <span key={amt} className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-semibold">
                    {amt}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] text-emerald-100/75">
                Region-scaled quick amount chips &amp; 1-tap transaction summary sharing.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <PieChart className="h-3.5 w-3.5" />
                Category Budgeting
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-emerald-100/80">
                Add budget amounts by category, let your monthly total auto-calculate instantly, and track exactly how much remains for Personal or Business finances.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-300">
                <Check className="h-3.5 w-3.5" />
                Spending Trends
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-emerald-100/80">
                Visualize multi-month category breakdowns, track income and expenses on one timeline, and build healthier monthly spending habits.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Interactive preview for Todo List
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#F7F1FF] p-6 text-slate-900 shadow-xl shadow-violet-950/10 dark:border-slate-800 dark:bg-[#18171E] dark:text-[#F3F0F9]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-200/70 pb-4 dark:border-[#373341]">
        <div className="flex items-center gap-2.5">
          <img
            src={app.icon}
            alt={app.name}
            className="h-9 w-9 rounded-xl border border-violet-200 object-cover dark:border-[#373341]"
          />
          <div>
            <div className="text-sm font-bold">Todo List Studio</div>
            <div className="text-[11px] text-slate-500 dark:text-[#BAB3C8]">
              Plan deeper · Focus better · Finish stronger
            </div>
          </div>
        </div>
        <div className="inline-flex rounded-xl bg-white/80 p-1 text-xs font-medium shadow-sm dark:bg-[#211F29]">
          <button
            type="button"
            onClick={() => setTodoTab('workspace')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              todoTab === 'workspace'
                ? 'bg-[#5B21B6] text-white'
                : 'text-slate-600 dark:text-[#BAB3C8]'
            }`}
          >
            Workspace &amp; Checkpoints
          </button>
          <button
            type="button"
            onClick={() => setTodoTab('widgets')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              todoTab === 'widgets'
                ? 'bg-[#5B21B6] text-white'
                : 'text-slate-600 dark:text-[#BAB3C8]'
            }`}
          >
            macOS Widgets &amp; OCR
          </button>
        </div>
      </div>

      {todoTab === 'workspace' ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-violet-200/70 bg-white p-4 shadow-sm dark:border-[#373341] dark:bg-[#211F29]">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5B21B6] dark:text-[#AC98EE]">
              <span className="inline-flex items-center gap-1.5">
                <FolderKanban className="h-3.5 w-3.5" />
                Active Task &amp; Checkpoint
              </span>
              <span className="rounded-md bg-violet-100 px-2 py-0.5 text-[10px] dark:bg-[#332C49]">
                Today
              </span>
            </div>
            <div className="mt-3 space-y-2.5 text-xs">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-[#2A2734]">
                <div className="font-semibold">Prepare App Store Launch Checklist</div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-[#BAB3C8]">
                  Checkpoint: Finalized macOS widget screenshots · Next step: Verify privacy link
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="rounded-md bg-violet-50 px-2 py-1 text-violet-700 dark:bg-[#332C49] dark:text-[#AC98EE]">
                  3 Attached Files
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-1 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  Subtasks 4/5
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-violet-200/70 bg-white p-4 shadow-sm dark:border-[#373341] dark:bg-[#211F29]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5B21B6] dark:text-[#AC98EE]">
              <Calendar className="h-3.5 w-3.5" />
              7-Day Planner &amp; Imports
            </div>
            <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-[#BAB3C8]">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-violet-600 dark:text-[#AC98EE]" />
                <span>Agenda, Day &amp; Week views with Apple Calendar block sync</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-violet-600 dark:text-[#AC98EE]" />
                <span>Import from Apple Reminders, CSV &amp; Todoist checklists</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-violet-600 dark:text-[#AC98EE]" />
                <span>Finish &amp; Handover PDF + rich-text summaries</span>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-violet-200/70 bg-white p-4 shadow-sm dark:border-[#373341] dark:bg-[#211F29]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5B21B6] dark:text-[#AC98EE]">
              <Sparkles className="h-3.5 w-3.5" />
              macOS 14+ Native Widgets
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-[#BAB3C8]">
              Pin My Tasks or Today &amp; Overdue widgets directly to your desktop in Small, Medium, or Large sizes. Complete tasks in the background or tap + for the frameless Quick-Add glass panel.
            </p>
          </div>
          <div className="rounded-2xl border border-violet-200/70 bg-white p-4 shadow-sm dark:border-[#373341] dark:bg-[#211F29]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5B21B6] dark:text-[#AC98EE]">
              <BookOpen className="h-3.5 w-3.5" />
              On-Device OCR &amp; IDE Bridge
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-[#BAB3C8]">
              Drop any screenshot to extract tasks via local Apple Vision OCR, use on-device voice dictation, or sync active work with the optional VS Code Task Bridge.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
