'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ImagePlus,
  Loader2,
  Mail,
  Search,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { APPS, STUDIO, STUDIO_FAQS } from '@/data/apps';

interface FAQEntry {
  app: string;
  question: string;
  answer: string;
}

interface ScreenshotState {
  fileName: string;
  mimeType: string;
  size: number;
  dataUrl: string;
}

const MAX_FILE_BYTES = 4 * 1024 * 1024;
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

export default function SupportClient() {
  const [query, setQuery] = useState('');
  const [appFilter, setAppFilter] = useState<string>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedApp, setSelectedApp] = useState(APPS[0].name);
  const [topic, setTopic] = useState('Question');
  const [message, setMessage] = useState('');
  const [screenshot, setScreenshot] = useState<ScreenshotState | null>(null);
  const [fileError, setFileError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [successInfo, setSuccessInfo] = useState<{
    name: string;
    email: string;
    app: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Pre-warm MongoDB connection while user fills out the form
  useEffect(() => {
    fetch('/api/support', { method: 'GET' }).catch(() => {});
  }, []);

  // Close thank-you modal with Escape
  useEffect(() => {
    if (!successInfo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSuccessInfo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [successInfo]);

  const allFaqs: FAQEntry[] = useMemo(() => {
    const studioEntries = STUDIO_FAQS.map((item) => ({
      app: 'Studio',
      question: item.question,
      answer: item.answer,
    }));
    const appEntries = APPS.flatMap((app) =>
      app.faqs.map((item) => ({
        app: app.shortName,
        question: item.question,
        answer: item.answer,
      })),
    );
    return [...studioEntries, ...appEntries];
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFaqs.filter((item) => {
      const matchesApp = appFilter === 'All' || item.app === appFilter;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.app.toLowerCase().includes(q);
      return matchesApp && matchesQuery;
    });
  }, [allFaqs, appFilter, query]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`[${selectedApp}] ${topic} — TapTapCreate Support`);
    const details = [
      name ? `Name: ${name}` : null,
      email ? `Email: ${email}` : null,
      message.trim() || `Hi TapTapCreate team,\n\nI need help with ${selectedApp}:`,
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${STUDIO.email}?subject=${subject}&body=${encodeURIComponent(details)}`;
  }, [selectedApp, topic, name, email, message]);

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setFileError('Please select a PNG, JPG, or WebP screenshot.');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setFileError('Screenshot must be 4 MB or smaller.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshot({
          fileName: file.name,
          mimeType: file.type,
          size: file.size,
          dataUrl: reader.result,
        });
      }
    };
    reader.onerror = () => {
      setFileError('Could not read the selected image file.');
    };
    reader.readAsDataURL(file);
  };

  const clearScreenshot = () => {
    setScreenshot(null);
    setFileError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitting(true);

    const submittedName = name.trim();
    const submittedEmail = email.trim();
    const submittedApp = selectedApp;

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: submittedName,
          email: submittedEmail,
          app: submittedApp,
          topic,
          message,
          screenshot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data?.error || 'Could not submit your request. Please try again.');
        return;
      }

      setSuccessInfo({
        name: submittedName,
        email: submittedEmail,
        app: submittedApp,
      });
      setName('');
      setEmail('');
      setMessage('');
      clearScreenshot();
    } catch {
      setSubmitError('Network error while submitting. Please try again or use Email Draft.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-12">
        {/* FAQ Column */}
        <div className="lg:col-span-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search FAQs (credits, watermarks, widgets, recovery)..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {['All', 'Studio', ...APPS.map((a) => a.shortName)].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setAppFilter(tab)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  appFilter === tab
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                No matching FAQs found. Send us a direct message using the form!
              </div>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={`${faq.app}-${faq.question}`}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]/90"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                          {faq.app}
                        </span>
                        <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                          {faq.question}
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Contact Form */}
        <div id="contact" className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111827]/95 sm:p-7">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Contact {STUDIO.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Direct email: {STUDIO.email}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* User Name & Email */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="support-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="support-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Your Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* App Select */}
              <div>
                <label
                  htmlFor="support-app"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Which app is this about?
                </label>
                <select
                  id="support-app"
                  value={selectedApp}
                  onChange={(e) => setSelectedApp(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {APPS.map((app) => (
                    <option key={app.slug} value={app.name}>
                      {app.name} ({app.platforms.join(', ')})
                    </option>
                  ))}
                  <option value="TapTapCreate General">General Studio Inquiry</option>
                </select>
              </div>

              {/* Topic Pills */}
              <div>
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Topic
                </span>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {['Question', 'Bug Report', 'Billing & Credits', 'Feature Idea'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                        topic === item
                          ? 'bg-violet-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="support-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Your message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your device/OS and how we can help (please don't include passwords or tokens)..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              {/* Issue Screenshot Input */}
              <div>
                <label
                  htmlFor="support-screenshot"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Issue Screenshot{' '}
                  <span className="font-normal text-slate-400">(Optional, max 4 MB)</span>
                </label>

                {!screenshot ? (
                  <label
                    htmlFor="support-screenshot"
                    className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-center transition-colors hover:border-violet-400 hover:bg-violet-50/40 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-violet-500 dark:hover:bg-violet-950/20"
                  >
                    <ImagePlus className="h-5 w-5 text-violet-500" />
                    <span className="mt-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                      Click to attach an issue screenshot
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-400">
                      PNG, JPG, or WebP up to 4 MB
                    </span>
                    <input
                      ref={fileInputRef}
                      id="support-screenshot"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleScreenshotChange}
                      className="sr-only"
                    />
                  </label>
                ) : (
                  <div className="mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900">
                    <div className="flex items-center justify-between gap-2 pb-2">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {screenshot.fileName}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {(screenshot.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={clearScreenshot}
                        aria-label="Remove screenshot"
                        className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                    <img
                      src={screenshot.dataUrl}
                      alt="Attached issue screenshot preview"
                      className="max-h-40 w-full rounded-lg border border-slate-200/70 object-contain dark:border-slate-800"
                    />
                  </div>
                )}

                {fileError && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">{fileError}</p>
                )}
              </div>

              {/* Error Alert */}
              {submitError && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Support Request
                  </>
                )}
              </button>

              <div className="text-center">
                <a
                  href={mailtoHref}
                  className="text-xs font-medium text-slate-500 underline hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400"
                >
                  Or open email draft to {STUDIO.email}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Thank You Modal Popup */}
      {successInfo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSuccessInfo(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-2xl dark:border-slate-800 dark:bg-[#111827]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSuccessInfo(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <h3
              id="support-modal-title"
              className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white"
            >
              Thank you for contacting {STUDIO.name}!
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Hi <span className="font-semibold text-slate-900 dark:text-white">{successInfo.name}</span>, we’ve received your request regarding{' '}
              <span className="font-semibold text-violet-600 dark:text-violet-400">{successInfo.app}</span>. Our team will review it and contact you soon at{' '}
              <span className="font-medium text-slate-900 dark:text-white">{successInfo.email}</span>.
            </p>

            <button
              type="button"
              onClick={() => setSuccessInfo(null)}
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95"
            >
              Got it, Thanks!
            </button>
          </div>
        </div>
      )}
    </>
  );
}
