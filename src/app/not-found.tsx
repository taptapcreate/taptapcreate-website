import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-600 dark:bg-violet-950/60 dark:text-violet-400">
        404
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        That page doesn’t exist. Explore all TapTapCreate apps or head back home.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white dark:bg-white dark:text-slate-900"
        >
          Go Home
        </Link>
        <Link
          href="/apps"
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
        >
          View All Apps
        </Link>
      </div>
    </div>
  );
}
