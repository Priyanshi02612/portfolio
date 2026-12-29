import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ContactSection } from './components/ContactSection';
import { ExperienceEducationSkillsSection } from './components/ExperienceEducationSkillsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { PROJECTS } from './data/portfolio';
import type { ProjectItem } from './types/portfolio';

function getProjectFromLocation(): ProjectItem | null {
  if (typeof window === 'undefined') return null;
  const pathname = window.location.pathname;
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = match[1].toLowerCase();
  return PROJECTS.find((p) => p.id.toLowerCase() === slug) ?? null;
}

export default function App() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    getProjectFromLocation,
  );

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
    window.history.pushState(null, '', sectionId === 'home' ? '/' : `/#${sectionId}`);
    setActiveCaseStudy(null);
    window.requestAnimationFrame(() => {
      setTimeout(() => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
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
      <div className="paper-bg relative min-h-screen text-ink selection:bg-yellow/75 selection:text-ink">
        <div
          className="paper-grain-overlay pointer-events-none fixed inset-0 z-[1]"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <ScrollProgress />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:border-2 focus:border-ink focus:bg-royal focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar
            isCaseStudyView={Boolean(activeCaseStudy)}
            onNavigateHomeSection={navigateBackToSection}
          />

          <main id="main-content">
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
                  <AboutSection />
                  <CapabilitiesSection />
                  <ProjectsSection onOpenCaseStudy={openCaseStudy} />
                  <ExperienceEducationSkillsSection />
                  <ContactSection />
                </div>
              )}
            </AnimatePresence>
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
