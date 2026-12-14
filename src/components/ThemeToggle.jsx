import { Moon, Sun } from 'lucide-react';

export function ThemeToggle({ theme, onToggle, compact = false }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/90 text-slate-700 transition-colors hover:border-teal-300/80 hover:bg-white dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-teal-500/40 dark:hover:bg-slate-800 ${
        compact ? 'h-9 px-2.5 text-xs font-medium' : 'h-9 px-3 text-xs font-medium'
      }`}
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-amber-300" />
          {!compact && <span>Light</span>}
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-teal-600" />
          {!compact && <span>Dark</span>}
        </>
      )}
    </button>
  );
}
