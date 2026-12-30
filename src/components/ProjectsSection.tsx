import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  Hand,
} from 'lucide-react';
import { CHARACTER_ASSETS, PROJECTS } from '../data/portfolio';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { HangingProjectCard } from './HangingProjectCard';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Professional',
  'Full-Stack',
  'Extension & UI',
];

interface ProjectsSectionProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenCaseStudy }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [charError, setCharError] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 12);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    updateScrollButtons();

    const onResize = () => updateScrollButtons();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [filteredProjects.length]);

  const scrollGalleryBy = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 360) * direction;
    el.scrollBy({ left: step, behavior: 'smooth' });
  };

  const handleGalleryKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollGalleryBy(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollGalleryBy(-1);
    }
  };

  return (
    <section
      id="work"
      className="relative z-10 overflow-x-hidden py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-cyan shadow-xs">
              <FolderGit2 size={13} />
              <span>SELECTED WORK — MY PROJECTS</span>
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-text sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              <span className="block">Turning ideas into</span>
              <span className="text-gradient-cyan block">
                digital experiences.
              </span>
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-text-secondary sm:text-base">
              A collection of applications built with creativity, curiosity and
              clean code.
            </p>
          </div>

          {/* Character 5 Presenter Card (Preserved from 3D Character System) */}
          <div className="soft-card flex items-center gap-4 self-start rounded-3xl px-4 py-3 lg:self-auto">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-cyan/50 bg-gradient-to-b from-[#EDF8FC] to-[#CFEAF8] dark:from-[#18314A] dark:to-[#102133]">
              {!charError ? (
                <img
                  src={CHARACTER_ASSETS.projects}
                  alt="Priyanshi Kalsariya — 3D character holding tablet presenting projects"
                  loading="lazy"
                  onError={() => setCharError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-sm font-extrabold text-cyan">
                  PK
                </div>
              )}
            </div>
            <div>
              <div className="font-display text-sm font-bold text-text">
                Interactive Hanging Gallery
              </div>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-text-secondary">
                <Hand size={12} className="text-cyan" />
                <span>Drag to swing · Click card to flip</span>
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs + Carousel Navigation Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2 text-xs font-bold transition-all sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                    isSelected
                      ? 'gradient-cyan-blue text-white shadow-[0_8px_18px_-6px_rgba(0,180,216,0.5)]'
                      : 'border border-border bg-surface text-text-secondary hover:border-cyan hover:text-cyan'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Left / Right Gallery Controls */}
          <div className="flex items-center gap-2">
            <span className="mr-1 hidden text-xs font-semibold text-text-secondary sm:inline">
              {filteredProjects.length} Projects
            </span>
            <button
              type="button"
              onClick={() => scrollGalleryBy(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll hanging gallery left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text shadow-xs transition-all hover:border-cyan hover:text-cyan disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollGalleryBy(1)}
              disabled={!canScrollRight}
              aria-label="Scroll hanging gallery right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text shadow-xs transition-all hover:border-cyan hover:text-cyan disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Interactive Hanging Card Carousel Stage */}
        <div className="relative rounded-[2rem] border border-border/80 bg-surface/45 py-4 backdrop-blur-[2px] dark:bg-surface/35">
          {/* Subtle Edge Fade Hints on Scrollable Sides */}
          {canScrollLeft && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 z-30 w-8 rounded-l-[2rem] bg-gradient-to-r from-bg/85 to-transparent"
            />
          )}
          {canScrollRight && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 bottom-0 z-30 w-8 rounded-r-[2rem] bg-gradient-to-l from-bg/85 to-transparent"
            />
          )}

          <div
            ref={scrollRef}
            tabIndex={0}
            role="region"
            aria-label="Interactive hanging project cards. Use Left and Right arrow keys to scroll."
            onScroll={updateScrollButtons}
            onKeyDown={handleGalleryKeyDown}
            className="no-scrollbar relative overflow-x-auto snap-x snap-mandatory scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-[2rem]"
          >
            <div
              className={`relative inline-flex min-w-full items-start gap-7 px-3 pb-10 sm:gap-8 sm:px-5 ${
                filteredProjects.length <= 2 ? 'md:justify-center' : ''
              }`}
            >
              {/* Curved Horizontal Overhead Wire (SVG) */}
              <svg
                viewBox="0 0 1000 64"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[64px] w-full"
              >
                <defs>
                  <linearGradient id="wireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#0284C7" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.65" />
                  </linearGradient>
                </defs>
                {/* Soft wire shadow */}
                <path
                  d="M 0 18 Q 500 44 1000 18"
                  fill="none"
                  stroke="rgba(36,55,70,0.12)"
                  strokeWidth="3.5"
                />
                {/* Metallic horizontal cable */}
                <path
                  d="M 0 16 Q 500 42 1000 16"
                  fill="none"
                  stroke="url(#wireGrad)"
                  strokeWidth="2.2"
                />
                {/* End anchor pins */}
                <circle cx="4" cy="16" r="3.5" fill="#64748B" />
                <circle cx="996" cy="16" r="3.5" fill="#64748B" />
              </svg>

              {filteredProjects.map((project, index) => (
                <HangingProjectCard
                  key={`${activeCategory}-${project.id}`}
                  project={project}
                  index={index}
                  total={filteredProjects.length}
                  onOpenCaseStudy={onOpenCaseStudy}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
