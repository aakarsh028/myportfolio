import { useMemo, useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection({ projects, githubSocial, showGithubMoreCard }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const nonFeaturedCount = filteredProjects.filter((p) => !p.featured).length;
  const shouldShowGithubFiller =
    showGithubMoreCard && githubSocial?.url && nonFeaturedCount % 2 === 1;

  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Selected Projects
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Full-stack and frontend builds focused on clean UX and practical architecture.
          </p>
        </div>

        {categories.length > 0 && (
          <div className="inline-flex rounded-xl border border-slate-200/85 bg-white/80 p-1 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}

        {shouldShowGithubFiller && (
          <a
            href={githubSocial.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-dashed border-slate-300/90 bg-white/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-400/80 hover:bg-white/90 dark:border-slate-800 dark:bg-slate-900/45 dark:hover:border-teal-500/40 dark:hover:bg-slate-900/75"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                More on GitHub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Explore repositories, experiments, and ongoing web development work on my GitHub profile.
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-medium text-teal-700 dark:text-teal-400">
              <Code2 className="h-3.5 w-3.5" />
              <span>{githubSocial.handle || 'View repositories'}</span>
            </div>
          </a>
        )}
      </div>
    </section>
  );
}
