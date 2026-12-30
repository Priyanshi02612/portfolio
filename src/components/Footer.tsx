import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { smoothScrollTo } from '../utils/lenisScroll';

const QUICK_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface FooterProps {
  isCaseStudyView?: boolean;
  onNavigateHomeSection?: (sectionId: string) => void;
}

export function Footer({
  isCaseStudyView = false,
  onNavigateHomeSection,
}: FooterProps) {
  const scrollToTop = () => {
    smoothScrollTo(0);
  };

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    if (isCaseStudyView && onNavigateHomeSection) {
      event.preventDefault();
      onNavigateHomeSection(sectionId);
    }
  };

  return (
    <footer className="relative z-10 border-t border-border bg-surface/80 py-10 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-7 md:flex-row md:items-center">
          {/* Identity */}
          <div>
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="font-display text-lg font-extrabold tracking-tight text-gradient-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-lg"
            >
              {PROFILE.name}
            </a>
            <p className="mt-0.5 text-xs font-semibold text-text-secondary sm:text-sm">
              {PROFILE.designation} · {PROFILE.location}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {QUICK_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="text-xs font-semibold text-text-secondary transition-colors hover:text-cyan sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-text-secondary transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <Github size={15} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-text-secondary transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <Linkedin size={15} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-text-secondary transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <Mail size={15} />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="gradient-cyan-blue ml-1 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <ArrowUp size={13} />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 text-xs text-text-secondary sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights
            reserved.
          </p>
          <p>Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
