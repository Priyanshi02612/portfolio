import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { ScrollProgress } from './components/ScrollProgress';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';
import { PROJECTS } from './data/portfolio';
import type { ProjectItem } from './types/portfolio';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('pk-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    const legacy = localStorage.getItem('darkMode');
    if (legacy !== null) return JSON.parse(legacy) === true;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function getProjectFromLocation(): ProjectItem | null {
  if (typeof window === 'undefined') return null;
  const pathname = window.location.pathname;
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = match[1].toLowerCase();
  return PROJECTS.find((p) => p.id.toLowerCase() === slug) ?? null;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    getProjectFromLocation,
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('pk-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('pk-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const onPopState = () => {
      setActiveCaseStudy(getProjectFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openCaseStudy = (project: ProjectItem) => {
    window.history.pushState(null, '', `/projects/${project.id}`);
    setActiveCaseStudy(project);
  };

  const navigateBackToSection = (sectionId: string) => {
    window.history.pushState(null, '', `/#${sectionId}`);
    setActiveCaseStudy(null);
    window.requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-text selection:bg-accent-soft selection:text-text">
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-xl focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isCaseStudyView={Boolean(activeCaseStudy)}
          onNavigateHomeSection={navigateBackToSection}
        />

        <main id="main-content">
          <AnimatePresence mode="wait">
            {activeCaseStudy ? (
              <CaseStudyPage
                key={activeCaseStudy.id}
                project={activeCaseStudy}
                onBack={() => navigateBackToSection('projects')}
                onSelectProject={openCaseStudy}
              />
            ) : (
              <div key="home-view">
                <Hero />
                <TechMarquee />
                <AboutSection />
                <ExperienceSection />
                <ProjectsSection onOpenCaseStudy={openCaseStudy} />
                <SkillsSection />
                <CapabilitiesSection />
                <EducationSection />
                <ResumeSection />
                <ContactSection />
              </div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          isCaseStudyView={Boolean(activeCaseStudy)}
          onNavigateHomeSection={navigateBackToSection}
        />
      </div>
    </MotionConfig>
  );
}
