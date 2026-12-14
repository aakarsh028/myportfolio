import { ArrowUpRight, CheckCircle2, FolderGit2, Terminal } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';

const ACCENT_STYLES = {
  indigo: {
    badge:
      'border-teal-200/90 bg-teal-50/90 text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-300',
    panel:
      'from-teal-50/70 via-slate-50/80 to-white/90 dark:from-teal-950/35 dark:via-slate-900/80 dark:to-slate-900',
    dot: 'bg-teal-500',
  },
  emerald: {
    badge:
      'border-emerald-200/90 bg-emerald-50/90 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300',
    panel:
      'from-emerald-50/70 via-slate-50/80 to-white/90 dark:from-emerald-950/35 dark:via-slate-900/80 dark:to-slate-900',
    dot: 'bg-emerald-500',
  },
  slate: {
    badge:
      'border-sky-200/90 bg-sky-50/90 text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300',
    panel:
      'from-sky-50/70 via-slate-50/80 to-white/90 dark:from-sky-950/35 dark:via-slate-900/80 dark:to-slate-900',
    dot: 'bg-sky-500',
  },
};

export function ProjectCard({ project }) {
  const accent = ACCENT_STYLES[project.accent] || ACCENT_STYLES.indigo;
  const isFeatured = Boolean(project.featured);

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-xs backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300/80 hover:shadow-md dark:border-slate-800/85 dark:bg-slate-900/65 dark:hover:border-teal-500/40 ${
        isFeatured ? 'md:col-span-2' : 'md:col-span-1'
      }`}
    >
      <div className={isFeatured ? 'grid gap-6 md:grid-cols-12 md:items-center' : 'space-y-4'}>
        {/* Main Project Details */}
        <div className={isFeatured ? 'md:col-span-7' : ''}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${accent.badge}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                {project.category}
              </span>
              {isFeatured && (
                <span className="rounded-full border border-slate-200/90 bg-slate-50/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-400">
                  Featured
                </span>
              )}
            </div>
            {project.year && (
              <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                {project.year}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">
              {project.subtitle}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.summary}
          </p>

          {(project.problem || project.solution) && (
            <div className="mt-3 space-y-2 rounded-xl border border-teal-200/70 bg-teal-50/55 p-3 text-xs leading-relaxed text-slate-700 dark:border-teal-500/20 dark:bg-teal-500/10 dark:text-slate-300">
              {project.problem && (
                <p>
                  <span className="font-semibold text-teal-800 dark:text-teal-300">
                    {project.problemLabel || 'Problem'}:{' '}
                  </span>
                  {project.problem}
                </p>
              )}
              {project.solution && (
                <p>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Solution:{' '}
                  </span>
                  {project.solution}
                </p>
              )}
            </div>
          )}

          {project.highlights?.length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Clean Code/Architecture Preview Block on Featured Cards */}
        {isFeatured && project.previewLines?.length > 0 && (
          <div
            className={`rounded-xl border border-slate-200/80 bg-gradient-to-br p-4 md:col-span-5 dark:border-slate-800 ${accent.panel}`}
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-200/70 pb-2 dark:border-slate-800">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-slate-600 dark:text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                architecture.log
              </span>
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
              </div>
            </div>
            <div className="space-y-2 font-mono text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
              {project.previewLines.map((line) => (
                <div
                  key={line}
                  className="rounded-lg bg-white/85 px-2.5 py-1.5 shadow-2xs dark:bg-slate-950/65"
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer: Stack & Links */}
      <div className="mt-5 border-t border-slate-100/90 pt-4 dark:border-slate-800/80">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200/80 bg-slate-50/90 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Source Code
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {!project.githubUrl && !project.liveUrl && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
              <FolderGit2 className="h-3.5 w-3.5" />
              Local Project
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
