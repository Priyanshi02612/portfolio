import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingBubbles } from './components/FloatingBubbles';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';
import { PROJECTS } from './data/portfolio';
import type { ProjectItem } from './types/portfolio';
import { setLenisInstance, smoothScrollTo } from './utils/lenisScroll';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('pk-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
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
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      allowNestedScroll: true,
      anchors: {
        offset: -88,
      },
    });

    setLenisInstance(lenis);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.destroy();
        setLenisInstance(null);
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, []);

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
    window.history.pushState(
      null,
      '',
      sectionId === 'home' ? '/' : `/#${sectionId}`,
    );
    setActiveCaseStudy(null);
    window.requestAnimationFrame(() => {
      setTimeout(() => {
        if (sectionId === 'home') {
          smoothScrollTo(0);
          return;
        }
        smoothScrollTo(`#${sectionId}`);
      }, 60);
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-text selection:bg-cyan/20 selection:text-text">
        <FloatingBubbles />
        <ScrollProgress />

        <a
          href="#main-content"
          className="gradient-cyan-blue sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isCaseStudyView={Boolean(activeCaseStudy)}
          onNavigateHomeSection={navigateBackToSection}
        />

        <main id="main-content" className="relative z-10">
          <AnimatePresence mode="wait">
            {activeCaseStudy ? (
              <CaseStudyPage
                key={activeCaseStudy.id}
                project={activeCaseStudy}
                onBack={() => navigateBackToSection('work')}
                onSelectProject={openCaseStudy}
              />
            ) : (
              <div key="home-view">
                <Hero />
                <TechMarquee />
                <AboutSection />
                <ExperienceSection />
                <SkillsSection />
                <ProjectsSection onOpenCaseStudy={openCaseStudy} />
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
