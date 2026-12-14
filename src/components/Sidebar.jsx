import { ArrowUpRight, Check, Copy, FileText, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Sidebar({
  profile,
  socials,
  theme,
  onToggleTheme,
  copiedEmail,
  onCopyEmail,
  activeSection,
}) {
  return (
    <aside className="lg:sticky lg:top-8 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col lg:justify-between">
      {/* Top profile Bento card */}
      <div className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-xs backdrop-blur-md dark:border-slate-800/85 dark:bg-slate-900/65">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal-200/80 bg-teal-50/90 text-base font-semibold tracking-tight text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-300">
              {profile.initials}
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                {profile.name}
              </h1>
              <p className="text-sm font-medium text-teal-700 dark:text-teal-400">
                {profile.role}
              </p>
            </div>
          </div>

          <div className="hidden lg:block">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
          </div>
        </div>

        {(profile.availability?.active || profile.location) && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            {profile.availability?.active && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-2.5 py-1 font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {profile.availability.label}
              </span>
            )}
            {profile.location && (
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-slate-50/90 px-2.5 py-1 text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                <MapPin className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                {profile.location}
              </span>
            )}
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {profile.tagline}
        </p>

        {/* Primary Contact & Social Actions */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          {socials.github?.url && (
            <a
              href={socials.github.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/80 px-3 py-2.5 text-xs font-medium text-slate-800 transition-colors hover:border-teal-300/80 hover:bg-white dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-teal-500/40 dark:hover:bg-slate-800"
            >
              <span className="inline-flex items-center gap-2">
                <GitHubIcon className="h-4 w-4" />
                {socials.github.label}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            </a>
          )}

          {socials.linkedin?.url && (
            <a
              href={socials.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/80 px-3 py-2.5 text-xs font-medium text-slate-800 transition-colors hover:border-teal-300/80 hover:bg-white dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-teal-500/40 dark:hover:bg-slate-800"
            >
              <span className="inline-flex items-center gap-2">
                <LinkedInIcon className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                {socials.linkedin.label}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            </a>
          )}
        </div>

        {/* Email & Resume Row */}
        {(profile.email || profile.resumeUrl) && (
          <div className="mt-2 flex flex-wrap gap-2">
            {profile.email && (
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex flex-1 items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-300 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-teal-500/40 dark:hover:text-teal-300"
              >
                <span className="inline-flex min-w-0 items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
                  <span className="truncate">{copiedEmail ? 'Email copied!' : profile.email}</span>
                </span>
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
                )}
              </button>
            )}

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>
            )}
          </div>
        )}
      </div>

      {/* Desktop section navigation */}
      <nav
        aria-label="Section navigation"
        className="mt-4 hidden rounded-2xl border border-slate-200/85 bg-white/80 p-3 shadow-xs backdrop-blur-md lg:block dark:border-slate-800/85 dark:bg-slate-900/65"
      >
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-50/90 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300'
                      : 'text-slate-600 hover:bg-slate-50/90 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                      isActive ? 'bg-teal-500 opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
