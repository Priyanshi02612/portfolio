import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Calendar,
  ChevronDown,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  CHARACTER_ASSETS,
  EDUCATION,
  EXPERIENCE_COMPANIES,
} from '../data/portfolio';
import type { CompanyExperience, ExperienceRoleEntry } from '../types/portfolio';

function parseYearMonth(ym: string): { year: number; month: number } | null {
  const match = ym.match(/^(\d{4})-(\d{2})$/);
  if (!match) return null;
  return { year: Number(match[1]), month: Number(match[2]) };
}

function calculateDurationLabel(
  startDate: string,
  endDate: string,
  override?: string,
): string | null {
  if (override) return override;
  const start = parseYearMonth(startDate);
  if (!start) return null;

  let endYear: number;
  let endMonth: number;
  if (endDate.toLowerCase() === 'present') {
    const now = new Date();
    endYear = now.getFullYear();
    endMonth = now.getMonth() + 1;
  } else {
    const parsedEnd = parseYearMonth(endDate);
    if (!parsedEnd) return null;
    endYear = parsedEnd.year;
    endMonth = parsedEnd.month;
  }

  const totalMonths =
    (endYear - start.year) * 12 + (endMonth - start.month) + 1;
  if (totalMonths < 1) return 'Less than 1 mo';
  if (totalMonths < 12) {
    return `${totalMonths} ${totalMonths === 1 ? 'mo' : 'mos'}`;
  }
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const yearLabel = `${years} ${years === 1 ? 'yr' : 'yrs'}`;
  if (months === 0) return yearLabel;
  return `${yearLabel} ${months} ${months === 1 ? 'mo' : 'mos'}`;
}

function CompanyLogoBadge({
  company,
  size = 'md',
}: {
  company: CompanyExperience;
  size?: 'sm' | 'md';
}) {
  const [logoFailed, setLogoFailed] = useState(false);
  const sizeClass =
    size === 'sm'
      ? 'h-6 w-6 rounded-lg p-0.5'
      : 'h-12 w-12 rounded-2xl p-1.5';
  const textClass = size === 'sm' ? 'text-[10px]' : 'text-sm';

  return (
    <a
      href={company.companyWebsite}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${company.companyName} official website`}
      className={`flex shrink-0 items-center justify-center overflow-hidden border border-border bg-white shadow-xs transition-transform duration-200 hover:scale-105 hover:border-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan dark:bg-surface-subtle ${sizeClass}`}
    >
      {company.companyLogo && !logoFailed ? (
        <img
          src={company.companyLogo}
          alt={`${company.companyName} official logo`}
          loading="lazy"
          onError={() => setLogoFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span
          className={`font-display font-extrabold tracking-tight text-gradient-cyan ${textClass}`}
        >
          {company.companyInitials}
        </span>
      )}
    </a>
  );
}

function EngagementBadge({ type }: { type: ExperienceRoleEntry['engagementType'] }) {
  const styleClass =
    type === 'Project-Based Collaboration'
      ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
      : type === 'Full-Time'
        ? 'bg-cyan/12 text-cyan border border-cyan/25'
        : 'bg-surface-subtle text-text-secondary border border-border';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${styleClass}`}
    >
      {type}
    </span>
  );
}

export function ExperienceSection() {
  const [charError, setCharError] = useState(false);
  const [expandedRoleIds, setExpandedRoleIds] = useState<Record<string, boolean>>({
    'flexteam-fullstack': true,
    'projecttree-reactjs-intern': true,
  });

  const toggleRole = (roleId: string) => {
    setExpandedRoleIds((prev) => ({ ...prev, [roleId]: !prev[roleId] }));
  };

  // Reverse chronological left-column companies (Staviya Solutions + Flexteam)
  // and right-column Education + ProjectTree to maintain balanced 3-column composition
  const leftCompanies = EXPERIENCE_COMPANIES.filter(
    (c) => c.id !== 'projecttree',
  );
  const projectTreeCompany = EXPERIENCE_COMPANIES.find(
    (c) => c.id === 'projecttree',
  );

  const renderCompanyCard = (
    company: CompanyExperience,
    index: number,
    side: 'left' | 'right',
  ) => {
    const companyDuration = calculateDurationLabel(
      company.overallStartDate,
      company.overallEndDate,
      company.totalDurationOverride,
    );
    const hasMultipleRoles = company.roles.length > 1;

    return (
      <motion.article
        key={company.id}
        initial={{ opacity: 0, x: side === 'left' ? -16 : 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        className="soft-card rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan"
      >
        {/* Company Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <CompanyLogoBadge company={company} />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={company.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 font-display text-lg font-extrabold text-text transition-colors hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded"
                >
                  <span>{company.companyName}</span>
                  <ExternalLink
                    size={13}
                    className="shrink-0 text-cyan transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                {company.isCurrent && company.statusLabel && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span>{company.statusLabel}</span>
                  </span>
                )}
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-text-secondary">
                {company.overallPeriodDisplay && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={12} className="text-cyan" />
                    <span>
                      {company.overallPeriodDisplay}
                      {companyDuration ? ` · ${companyDuration}` : ''}
                    </span>
                  </span>
                )}
                {company.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={11} className="text-cyan" />
                    <span>{company.location}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Nested Progression Timeline (for multi-role companies like Flexteam) or Single Role */}
        {hasMultipleRoles ? (
          <div className="relative mt-5 pl-5">
            {/* Nested vertical timeline line */}
            <div
              className="absolute top-2 bottom-2 left-[5px] w-[2px] rounded-full bg-gradient-to-b from-cyan via-cyan/50 to-border"
              aria-hidden="true"
            />

            <div className="space-y-4">
              {company.roles.map((role, roleIdx) => {
                const isExpanded = Boolean(expandedRoleIds[role.id]);
                const roleDuration = calculateDurationLabel(
                  role.startDate,
                  role.endDate,
                  role.durationOverride,
                );
                const hasDetails =
                  Boolean(role.description) ||
                  role.responsibilities.length > 0 ||
                  role.technologies.length > 0 ||
                  role.associatedProjects.length > 0;

                return (
                  <div key={role.id} className="relative">
                    {/* Timeline dot */}
                    <span
                      className={`absolute top-1.5 -left-5 h-3 w-3 rounded-full border-2 border-surface ${
                        roleIdx === 0
                          ? 'bg-cyan shadow-[0_0_0_3px_rgba(0,180,216,0.2)]'
                          : 'bg-cyan/60'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="rounded-2xl border border-border/80 bg-surface-subtle/60 p-3.5 transition-colors hover:border-cyan/50">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-start gap-2.5">
                          <div className="mt-0.5">
                            <CompanyLogoBadge company={company} size="sm" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-display text-base font-bold text-text">
                              {role.position}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                              <EngagementBadge type={role.engagementType} />
                              <span className="text-[11px] font-semibold text-text-secondary">
                                {role.periodDisplay}
                                {roleDuration ? ` · ${roleDuration}` : ''}
                              </span>
                            </div>
                          </div>
                        </div>

                        {hasDetails && (
                          <button
                            type="button"
                            onClick={() => toggleRole(role.id)}
                            aria-expanded={isExpanded}
                            aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${role.position}`}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                          >
                            <ChevronDown
                              size={14}
                              className={`transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && hasDetails && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 space-y-2.5 border-t border-border/80 pt-2.5">
                              {role.description && (
                                <p className="text-xs leading-relaxed text-text-secondary">
                                  {role.description}
                                </p>
                              )}

                              {role.responsibilities.length > 0 && (
                                <ul className="space-y-1.5">
                                  {role.responsibilities.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"
                                    >
                                      <span
                                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                                        aria-hidden="true"
                                      />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}

                              {role.associatedProjects.length > 0 && (
                                <div className="space-y-2">
                                  {role.associatedProjects.map((proj) => (
                                    <div
                                      key={proj.title}
                                      className="rounded-xl border border-cyan/25 bg-cyan/6 p-2.5"
                                    >
                                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-cyan">
                                        <FolderGit2 size={12} />
                                        <span>Key Project: {proj.title}</span>
                                        {proj.subtitle && (
                                          <span className="font-medium text-text-secondary">
                                            — {proj.subtitle}
                                          </span>
                                        )}
                                      </div>
                                      {proj.highlights && proj.highlights.length > 0 && (
                                        <ul className="mt-1.5 space-y-1">
                                          {proj.highlights.map((h) => (
                                            <li
                                              key={h}
                                              className="flex items-start gap-1.5 text-[11px] leading-snug text-text-secondary"
                                            >
                                              <span
                                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan"
                                                aria-hidden="true"
                                              />
                                              <span>{h}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}

                              {role.technologies.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {role.technologies.map((tech) => (
                                    <span
                                      key={tech}
                                      className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-text"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          company.roles.map((role) => {
            const hasExtra =
              role.responsibilities.length > 0 ||
              role.technologies.length > 0 ||
              role.associatedProjects.length > 0;
            const isExpanded = Boolean(expandedRoleIds[role.id]);

            return (
              <div
                key={role.id}
                className="mt-4 border-t border-border/80 pt-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-text">
                      {role.position}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <EngagementBadge type={role.engagementType} />
                    </div>
                  </div>

                  {hasExtra && (
                    <button
                      type="button"
                      onClick={() => toggleRole(role.id)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${role.position}`}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle text-text-secondary transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                    >
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {role.description && (
                  <p className="mt-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
                    {role.description}
                  </p>
                )}

                {hasExtra && (
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 space-y-2.5">
                          {role.responsibilities.length > 0 && (
                            <ul className="space-y-1.5">
                              {role.responsibilities.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"
                                >
                                  <span
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {role.associatedProjects.length > 0 && (
                            <div className="space-y-2">
                              {role.associatedProjects.map((proj) => (
                                <div
                                  key={proj.title}
                                  className="rounded-xl border border-cyan/25 bg-cyan/6 p-2.5"
                                >
                                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-cyan">
                                    <FolderGit2 size={12} />
                                    <span>Key Project: {proj.title}</span>
                                    {proj.subtitle && (
                                      <span className="font-medium text-text-secondary">
                                        — {proj.subtitle}
                                      </span>
                                    )}
                                  </div>
                                  {proj.highlights && proj.highlights.length > 0 && (
                                    <ul className="mt-1.5 space-y-1">
                                      {proj.highlights.map((h) => (
                                        <li
                                          key={h}
                                          className="flex items-start gap-1.5 text-[11px] leading-snug text-text-secondary"
                                        >
                                          <span
                                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan"
                                            aria-hidden="true"
                                          />
                                          <span>{h}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {role.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {role.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-text"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })
        )}
      </motion.article>
    );
  };

  return (
    <section id="experience" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1 text-xs font-bold uppercase tracking-wider text-cyan shadow-xs">
            <Briefcase size={13} />
            <span>Career &amp; Academics</span>
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-text sm:text-4xl lg:text-[2.65rem]">
            My <span className="text-gradient-cyan">Experience</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
            From foundational React.js engineering to shipping production
            full-stack applications, payments and ongoing project collaborations.
          </p>
        </div>

        {/* Three-Column Composition */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-7">
          {/* Left Column: Staviya Solutions + Grouped Flexteam Nested Timeline */}
          <div className="space-y-5 lg:col-span-4">
            {leftCompanies.map((company, idx) =>
              renderCompanyCard(company, idx, 'left'),
            )}
          </div>

          {/* Center Column: Existing 3D Character in Black Blazer (Pose Preserved) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48 }}
            className="relative mx-auto flex w-full max-w-[300px] flex-col items-center justify-center py-6 lg:col-span-4 lg:max-w-none"
          >
            <div
              className="pointer-events-none absolute inset-x-8 top-8 bottom-12 rounded-full bg-gradient-to-b from-cyan/20 to-[#C9DDF5]/45 opacity-70 dark:from-cyan/15 dark:to-blue/10"
              aria-hidden="true"
            />

            <div className="relative z-10 flex h-[380px] w-full items-end justify-center sm:h-[430px]">
              {!charError ? (
                <img
                  src={CHARACTER_ASSETS.experience}
                  alt="Priyanshi Kalsariya — 3D character in black formal blazer presenting career journey"
                  loading="lazy"
                  onError={() => setCharError(true)}
                  className="h-full w-auto object-contain drop-shadow-[0_18px_28px_rgba(2,132,199,0.22)]"
                />
              ) : (
                <div className="soft-card flex h-72 w-56 items-center justify-center rounded-3xl">
                  <span className="font-display text-4xl font-extrabold text-gradient-cyan">
                    2+ Yrs
                  </span>
                </div>
              )}

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="soft-card absolute -bottom-2 inline-flex items-center gap-2 rounded-full border-cyan/50 px-5 py-2.5 text-sm font-bold text-text"
              >
                <Sparkles size={15} className="text-cyan" />
                <span>2+ Years Journey.</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Bachelor's Degree + ProjectTree Internship */}
          <div className="space-y-5 lg:col-span-4">
            {EDUCATION.map((edu, index) => (
              <motion.article
                key={edu.degree}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="soft-card rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan/12 px-3 py-1 text-[11px] font-bold text-cyan">
                    <GraduationCap size={13} />
                    Bachelor&apos;s Degree
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-text-secondary">
                    <Calendar size={12} className="text-cyan" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-xl font-bold text-text">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-cyan">
                  {edu.institution}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  {edu.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-xs font-medium text-text-secondary">
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 font-semibold text-text">
                    Class of {edu.graduationYear}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} className="text-cyan" />
                    {edu.location}
                  </span>
                </div>
              </motion.article>
            ))}

            {projectTreeCompany &&
              renderCompanyCard(projectTreeCompany, 1, 'right')}
          </div>
        </div>
      </div>
    </section>
  );
}
