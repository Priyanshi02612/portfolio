import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  isCaseStudyView?: boolean;
  onNavigateHomeSection?: (sectionId: string) => void;
}

export function Navbar({
  isCaseStudyView = false,
  onNavigateHomeSection,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>(
    isCaseStudyView ? 'work' : 'about',
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isCaseStudyView) {
      setActiveId('work');
      return;
    }

    let rafId = 0;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (viewportBottom >= docHeight - 60) {
        setActiveId('contact');
        return;
      }

      if (scrollY < 260) {
        setActiveId('');
        return;
      }

      const probeY = 190;
      const trackedSections = ['about', 'work', 'experience', 'skills', 'contact'];
      let current = 'about';
      let lastTop = -Infinity;

      for (const id of trackedSections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rectTop = el.getBoundingClientRect().top;
        if (rectTop <= probeY && rectTop > lastTop + 8) {
          current = id;
          lastTop = rectTop;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateActiveSection();
        rafId = 0;
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isCaseStudyView]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    setActiveId(sectionId);
    if (isCaseStudyView && onNavigateHomeSection) {
      event.preventDefault();
      setMobileOpen(false);
      onNavigateHomeSection(sectionId);
      return;
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-colors duration-200">
      <div
        className={`editorial-nav-blur border-b transition-all duration-200 ${
          isScrolled
            ? 'border-ink/12 shadow-[0_4px_20px_-10px_rgba(23,23,23,0.1)]'
            : 'border-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Left: Name + Small Coral Decorative Dot */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="group inline-flex items-center gap-2 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            aria-label={`${PROFILE.name} — Back to top`}
          >
            <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
              {PROFILE.name}
            </span>
            <span
              className="inline-block h-2.5 w-2.5 rounded-full bg-coral transition-transform duration-200 group-hover:scale-125"
              aria-hidden="true"
            />
          </a>

          {/* Right: Desktop Navigation Links */}
          <div className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                    isActive
                      ? 'text-royal'
                      : 'text-ink/80 hover:text-royal'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.svg
                      layoutId="nav-hand-underline"
                      viewBox="0 0 80 10"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-2.5 w-full"
                    >
                      <path
                        d="M2 6 C 20 2, 52 9, 78 4"
                        stroke="#FF6B61"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </motion.svg>
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/15 bg-paper text-ink transition-colors hover:border-royal hover:text-royal md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>

        {/* Responsive Mobile Navigation Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="overflow-hidden border-t border-ink/10 bg-cream md:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-lavender/55 text-royal'
                          : 'text-ink hover:bg-paper'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-2 w-2 rounded-full bg-coral"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
