import { Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          <Zap className="h-4 w-4 text-indigo-600" />
          <span>PulseFlow</span>
        </div>
        <p>© {new Date().getFullYear()} PulseFlow. Built by Saurabh Mishra.</p>
      </div>
    </footer>
  );
}
