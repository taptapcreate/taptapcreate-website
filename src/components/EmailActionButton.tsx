'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';

interface EmailActionButtonProps {
  email: string;
  subject?: string;
  label?: string;
  variant?: 'cta' | 'inline';
  accentColor?: string;
}

export default function EmailActionButton({
  email,
  subject = 'Engineering Opportunity / Collaboration',
  label = 'Email Team',
  variant = 'cta',
  accentColor = '#7C3AED',
}: EmailActionButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email,
  )}&su=${encodeURIComponent(subject)}`;
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  if (variant === 'inline') {
    return (
      <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/90 px-3 py-2 text-xs dark:border-slate-700/80 dark:bg-slate-900/80">
        <a
          href={gmailUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`Email ${email} in Gmail`}
          className="flex min-w-0 items-center gap-2 font-medium text-slate-700 transition-colors hover:text-violet-600 dark:text-slate-200 dark:hover:text-violet-400"
        >
          <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} />
          <span className="truncate">{email}</span>
        </a>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleCopy}
            title={copied ? 'Copied!' : 'Copy email'}
            aria-label={`Copy ${email}`}
            className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-transform hover:-translate-y-0.5 cursor-pointer"
      >
        <Mail className="h-4 w-4" />
        <span>{label}</span>
      </button>

      {open && (
        <div className="absolute right-0 bottom-full z-30 mb-3 w-72 rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-white">
          <div className="border-b border-slate-100 px-2 pb-2 dark:border-slate-800">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Send email to
            </div>
            <div className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-white">
              {email}
            </div>
          </div>

          <div className="mt-2 space-y-1">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-violet-50 hover:text-violet-700 dark:text-slate-200 dark:hover:bg-violet-950/50 dark:hover:text-violet-300"
            >
              <span>Open in Gmail (Web)</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>{copied ? 'Email Copied!' : 'Copy Email Address'}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5 opacity-70" />
              )}
            </button>

            <a
              href={mailtoUrl}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <span>Open Default Mail App</span>
              <Mail className="h-3.5 w-3.5 opacity-70" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
