import { useCallback, useEffect, useState } from 'react';
import { BackgroundBackdrop } from './components/BackgroundBackdrop';
import { BentoInfoSection } from './components/BentoInfoSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Sidebar } from './components/Sidebar';
import { ThemeToggle } from './components/ThemeToggle';
import { portfolioData } from './data/portfolio';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const { profile, socials, projects, showGithubMoreCard, experience, skills, education } =
    portfolioData;
  const [theme, setTheme] = useState(getInitialTheme);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState('projects');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    if (profile.name && profile.name !== 'Your Name') {
      document.title = `${profile.name} — ${profile.role}`;
    } else {
      document.title = `${profile.role} Portfolio`;
    }
  }, [profile.name, profile.role]);

  useEffect(() => {
    const sectionIds = ['projects', 'experience', 'stack', 'education', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleCopyEmail = useCallback(async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }, [profile.email]);

  return (
    <div className="relative min-h-screen bg-[#f4f7f6] text-slate-900 transition-colors duration-300 dark:bg-[#090d11] dark:text-slate-100">
      <BackgroundBackdrop />

      {/* Compact Sticky Mobile Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/75 bg-[#f4f7f6]/85 backdrop-blur-md lg:hidden dark:border-slate-800/75 dark:bg-[#090d11]/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#projects" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-200/80 bg-teal-50 text-xs font-semibold text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-300">
              {profile.initials}
            </span>
            <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
          </a>

          <div className="flex items-center gap-3">
            <nav className="hidden items-center gap-3 text-xs font-medium text-slate-600 sm:flex dark:text-slate-400">
              <a href="#projects" className="hover:text-slate-900 dark:hover:text-slate-100">
                Projects
              </a>
              <a href="#experience" className="hover:text-slate-900 dark:hover:text-slate-100">
                Experience
              </a>
              <a href="#stack" className="hover:text-slate-900 dark:hover:text-slate-100">
                Stack
              </a>
              <a href="#contact" className="hover:text-slate-900 dark:hover:text-slate-100">
                Contact
              </a>
            </nav>
            <ThemeToggle theme={theme} onToggle={toggleTheme} compact />
          </div>
        </div>
      </header>

      {/* Main Split-Sidebar + Bento Canvas */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="animate-fade-up lg:col-span-4">
            <Sidebar
              profile={profile}
              socials={socials}
              theme={theme}
              onToggleTheme={toggleTheme}
              copiedEmail={copiedEmail}
              onCopyEmail={handleCopyEmail}
              activeSection={activeSection}
            />
          </div>

          <div
            className="animate-fade-up space-y-6 lg:col-span-8"
            style={{ animationDelay: '90ms' }}
          >
            <ProjectsSection
              projects={projects}
              githubSocial={socials.github}
              showGithubMoreCard={showGithubMoreCard}
            />

            <BentoInfoSection
              profile={profile}
              socials={socials}
              experience={experience}
              skills={skills}
              education={education}
              copiedEmail={copiedEmail}
              onCopyEmail={handleCopyEmail}
            />

            <footer className="pb-4 pt-2 text-center text-xs text-slate-400 dark:text-slate-500">
              © {new Date().getFullYear()} {profile.name} · Kolkata, India
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
