import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { smoothScrollTo } from '../utils/lenisScroll';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  isCaseStudyView?: boolean;
  onNavigateHomeSection?: (sectionId: string) => void;
}

export function Navbar({
  isDark,
  onToggleTheme,
  isCaseStudyView = false,
  onNavigateHomeSection,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>(
    isCaseStudyView ? 'work' : 'home',
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollLockRef = useRef(false);
  const scrollLockTimerRef = useRef<number | null>(null);

  const unlockScrollSpy = () => {
    scrollLockRef.current = false;
    if (scrollLockTimerRef.current !== null) {
      window.clearTimeout(scrollLockTimerRef.current);
      scrollLockTimerRef.current = null;
    }
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const cancelLockOnUserInput = () => {
      if (scrollLockRef.current) {
        unlockScrollSpy();
      }
    };
    window.addEventListener('wheel', cancelLockOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelLockOnUserInput, { passive: true });
    return () => {
      window.removeEventListener('wheel', cancelLockOnUserInput);
      window.removeEventListener('touchstart', cancelLockOnUserInput);
      if (scrollLockTimerRef.current !== null) {
        window.clearTimeout(scrollLockTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isCaseStudyView) {
      setActiveId('work');
      return;
    }

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollLockRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: 0.01,
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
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
    event.preventDefault();
    setActiveId(sectionId);
    setMobileOpen(false);

    if (isCaseStudyView && onNavigateHomeSection) {
      onNavigateHomeSection(sectionId);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      // Lock scroll-spy while jumping across tabs so the indicator glides directly to the target tab
      scrollLockRef.current = true;
      if (scrollLockTimerRef.current !== null) {
        window.clearTimeout(scrollLockTimerRef.current);
      }
      scrollLockTimerRef.current = window.setTimeout(() => {
        unlockScrollSpy();
      }, 1300);

      smoothScrollTo(sectionId === 'home' ? 0 : target, {
        duration: 1.0,
        onComplete: () => {
          unlockScrollSpy();
          setActiveId(sectionId);
        },
      });
      window.history.replaceState(
        null,
        '',
        sectionId === 'home' ? '/' : `#${sectionId}`,
      );
    }
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-5xl rounded-full border border-border bg-surface/85 backdrop-blur-md transition-all duration-300 ${
          isScrolled
            ? 'shadow-[0_12px_32px_-10px_rgba(2,132,199,0.2)]'
            : 'shadow-[0_6px_20px_-8px_rgba(36,55,70,0.1)]'
        }`}
      >
        <div className="flex h-14 items-center justify-between px-4 sm:h-16 sm:px-6">
          {/* Left: "Portfolio." with cyan gradient text */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            aria-label={`${PROFILE.name} — Back to home`}
            className="font-display text-xl font-extrabold tracking-tight text-gradient-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-lg px-1"
          >
            {PROFILE.brandMark}
          </a>

          {/* Center: Navigation Links */}
          <LayoutGroup id="navbar-tabs">
            <div className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                      isActive
                        ? 'text-cyan'
                        : 'text-text-secondary hover:text-text'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill-active"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 32,
                          mass: 0.75,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-cyan/12 dark:bg-cyan/18"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Right: Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-text-secondary transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-text transition-colors hover:border-cyan md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface/95 p-3 shadow-xl backdrop-blur-md md:hidden"
          >
            <div className="grid gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-cyan/12 text-cyan'
                        : 'text-text-secondary hover:bg-surface-subtle hover:text-text'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-cyan" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
