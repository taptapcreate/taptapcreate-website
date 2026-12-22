import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIO } from '@/data/apps';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${STUDIO.name} apps: Sketchly, Avenlith (iOS, Android & macOS), Todo List, Age Calculator, and Money Manager.`,
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
        Legal &amp; Trust
      </span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Last updated: December 2026 · Applies to {STUDIO.name} apps (Sketchly, Avenlith Mobile, Avenlith for Mac, Todo List, Age Calculator, and Money Manager)
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Overview &amp; Local-First Design
          </h2>
          <p className="mt-3">
            {STUDIO.name} ({STUDIO.founder}) builds apps designed to keep your personal library, drawings, and tasks stored locally on your device. We collect only the information necessary to deliver the specific feature you request (such as an AI generation, purchase verification, or optional sync).
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Avenlith (iOS, Android &amp; macOS)
          </h2>
          <div className="mt-3 space-y-3">
            <p>
              <strong>Information you submit:</strong> When you generate a note or reply, the text, selected image(s), voice recording, PDF pages, extracted document snippet, video frames, or webpage content you choose to submit is sent to our backend for AI processing. Audio tracks from local Video to Notes stay on your device; only selected still frames are submitted.
            </p>
            <p>
              <strong>Local storage &amp; credits:</strong> Your saved notes and reply history remain on your device. Linking a recovery code synchronizes your credit balance across devices without syncing your note library.
            </p>
            <p>
              <strong>Avenlith for Mac — optional workplace &amp; database connections:</strong> Connecting Asana, Todoist, Microsoft To Do, Jira Cloud, Zoho Projects, Trello, Apple Reminders, or PostgreSQL/MongoDB schemas authorizes access only to preview your existing items. It does not create or sign you in to an Avenlith account, and you can use Avenlith without connecting any service. Authorizing a connection does not approve sharing with AI—you must separately review and approve the selected preview before generating.
            </p>
            <p>
              <strong>AI processing &amp; service providers:</strong> When you approve and generate, the selected content and instructions go to the Avenlith backend hosted on Render, then through OpenRouter to the model provider (currently OpenAI; PDF cloud OCR may also use Mistral OCR through OpenRouter). Saved workplace tokens and database credentials are encrypted via macOS secure storage / Keychain and excluded from AI requests and backups. See the privacy policies of{' '}
              <a href="https://render.com/privacy" target="_blank" rel="noopener noreferrer" className="font-medium text-violet-600 underline dark:text-violet-400">Render</a>,{' '}
              <a href="https://openrouter.ai/privacy" target="_blank" rel="noopener noreferrer" className="font-medium text-violet-600 underline dark:text-violet-400">OpenRouter</a>,{' '}
              <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer" className="font-medium text-violet-600 underline dark:text-violet-400">OpenAI</a>, and{' '}
              <a href="https://legal.mistral.ai/terms/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-medium text-violet-600 underline dark:text-violet-400">Mistral AI</a>.
            </p>
            <p>
              <strong>Retention &amp; disconnecting:</strong> On Mac, previews stay temporarily in memory and expire after 15 minutes; temporary screenshot PNGs are deleted after processing. Interrupted-request recovery results may remain on the server for up to 24 hours before periodic removal. You can disconnect any workplace or database service anytime under Settings → Connections.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. Sketchly (iOS &amp; Android)
          </h2>
          <div className="mt-3 space-y-3">
            <p>
              <strong>Camera, motion &amp; photos:</strong> Sketchly requests camera access only when you capture real-world objects to turn into coloring pages, explore quests, or use Tabletop AR / Camera Puzzle, and motion access for parallax artwork tilt.
            </p>
            <p>
              <strong>Local artwork &amp; family safety:</strong> Unfinished drawings, completed artwork, and compiled PDF coloring books are stored locally on your device. Watermark-free exports stay under your control.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            4. Todo List (macOS, iOS &amp; Android)
          </h2>
          <div className="mt-3 space-y-3">
            <p>
              <strong>Offline-first &amp; on-device tools:</strong> Tasks, subtasks, folders, and checkpoints are stored locally using SQLite and local device storage. On macOS, Apple Vision screenshot OCR and on-device speech dictation process content directly on your Mac.
            </p>
            <p>
              <strong>Optional Calendar, Reminders &amp; attached files:</strong> Calendar blocking and Apple Reminders imports run only when you explicitly grant macOS permission and choose an item. Attached files and folders remain in their original locations via macOS security-scoped bookmarks and are not uploaded.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            5. Age Calculator – DOB &amp; Zodiac (iOS &amp; Android)
          </h2>
          <p className="mt-3">
            Age calculations, zodiac lookups, pet/baby age conversions, and milestone countdowns run locally on your device. See the dedicated{' '}
            <a href="https://age-calculator-website-beta.vercel.app/privacy" target="_blank" rel="noopener noreferrer" className="font-medium text-violet-600 underline dark:text-violet-400">
              Age Calculator Privacy Policy
            </a>{' '}
            for full app-specific details.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            6. Money Manager – Track Expenses (iOS &amp; Android)
          </h2>
          <p className="mt-3">
            Money Manager includes a Dashboard Privacy Balance toggle to hide your amounts anytime, and data is encrypted in transit per Google Play Data safety disclosures. See the dedicated{' '}
            <a href="https://money-manager-app-website.vercel.app/privacy" target="_blank" rel="noopener noreferrer" className="font-medium text-violet-600 underline dark:text-violet-400">
              Money Manager Privacy Policy
            </a>{' '}
            for full app-specific details.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            7. In-App Purchases, Ads &amp; Security
          </h2>
          <p className="mt-3">
            Subscriptions and credit packs are processed by Apple App Store or Google Play (and optional PayPal/Razorpay checkout where offered in desktop builds), with entitlement verification handled via RevenueCat. Avenlith for Mac has no ads. Where mobile free tiers display ads, ad consent and tracking prompts follow Apple App Tracking Transparency and Google Play policies.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            8. Contact &amp; Data Removal
          </h2>
          <p className="mt-3">
            For privacy questions, account/credit deletion requests, or workplace connector inquiries, email{' '}
            <a href={`mailto:${STUDIO.email}`} className="font-semibold text-violet-600 underline dark:text-violet-400">
              {STUDIO.email}
            </a>
            . Please do not email passwords or third-party tokens. You can also visit our{' '}
            <Link href="/support" className="font-semibold text-violet-600 underline dark:text-violet-400">
              Support page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
