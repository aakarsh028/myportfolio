import {
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  GraduationCap,
  Layers,
  Mail,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function BentoInfoSection({
  profile,
  socials,
  experience,
  skills,
  education,
  copiedEmail,
  onCopyEmail,
}) {
  return (
    <>
      {/* Dedicated Experience Bento Card */}
      <section id="experience" className="scroll-mt-20">
        <div className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-xs backdrop-blur-md dark:border-slate-800/85 dark:bg-slate-900/65">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Experience
            </h2>
          </div>

          <div className="mt-4 space-y-5">
            {experience.map((item) => (
              <div
                key={`${item.period}-${item.role}`}
                className="relative rounded-xl border border-slate-100/90 bg-slate-50/75 p-4 dark:border-slate-800/80 dark:bg-slate-950/50"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.role}
                    </h3>
                    <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                      {item.company}
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    {item.period}
                  </span>
                </div>

                {item.highlights?.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Bento Card */}
      <section id="stack" className="scroll-mt-20">
        <div className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-xs backdrop-blur-md dark:border-slate-800/85 dark:bg-slate-900/65">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Tech Stack
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {skills.map((category) => (
              <div
                key={category.group}
                className="rounded-xl border border-slate-100/90 bg-slate-50/75 p-4 dark:border-slate-800/80 dark:bg-slate-950/50"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {category.group}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200/90 bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Me + Education 2-Column Bento Row */}
      <section id="education" className="scroll-mt-20 grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-xs backdrop-blur-md md:col-span-5 dark:border-slate-800/85 dark:bg-slate-900/65">
          <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            About Me
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {profile.about}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-xs backdrop-blur-md md:col-span-7 dark:border-slate-800/85 dark:bg-slate-900/65">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Education
            </h2>
          </div>

          <div className="mt-4 space-y-4">
            {education.map((item) => (
              <div
                key={`${item.period}-${item.degree}`}
                className="relative border-l-2 border-slate-200 pl-4 dark:border-slate-800"
              >
                <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-teal-500" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.degree}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    {item.period}
                  </span>
                </div>
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  {item.institution}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Bento Footer Card */}
      <section id="contact" className="scroll-mt-20">
        <div className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-xs backdrop-blur-md dark:border-slate-800/85 dark:bg-slate-900/65">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Get in Touch
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Open to web development roles, internships, and collaborative builds.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {profile.email && (
                <>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email Me
                  </a>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" />
                        Copy Email
                      </>
                    )}
                  </button>
                </>
              )}

              {socials.linkedin?.url && (
                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-teal-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-500/40 dark:hover:bg-slate-800"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              )}

              {socials.github?.url && (
                <a
                  href={socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-teal-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-500/40 dark:hover:bg-slate-800"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
