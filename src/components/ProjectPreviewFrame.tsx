import {
  BellRing,
  CalendarClock,
  ChefHat,
  FileText,
  LayoutGrid,
  ShoppingBag,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectPreviewFrameProps {
  project: ProjectItem;
  size?: 'compact' | 'large';
  className?: string;
}

function DomainPreview({
  project,
  size = 'compact',
}: {
  project: ProjectItem;
  size?: 'compact' | 'large';
}) {
  const { visualKind, title, subtitle } = project;
  const padClass = size === 'large' ? 'p-5 sm:p-6' : 'p-4';

  switch (visualKind) {
    case 'madchef':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text">
              <ChefHat size={13} className="text-cyan" />
              <span>Food Cost &amp; Stripe</span>
            </div>
            <span className="rounded-md bg-cyan/12 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan">
              Prisma · Cron
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {['Menu Costing', 'Commission', 'Retry Cron'].map((panel) => (
              <div
                key={panel}
                className="rounded-xl border border-border bg-surface p-2.5"
              >
                <div className="gradient-cyan-blue h-1.5 w-7 rounded-full" />
                <div className="mt-2 truncate text-[10px] font-bold text-text">
                  {panel}
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-deco/60" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'purchr':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text">
              <BellRing size={13} className="text-cyan" />
              <span>Chrome Extension</span>
            </div>
            <span className="rounded-md bg-cyan/12 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan">
              Price Alerts
            </span>
          </div>
          <div className="mt-3.5 flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan/12 text-cyan">
              <BellRing size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-text">
                Target Price Watchlist
              </div>
              <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-deco/70" />
            </div>
          </div>
        </div>
      );

    case 'udyogbill':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text">
              <FileText size={13} className="text-cyan" />
              <span>Smart Invoicing</span>
            </div>
            <span className="rounded-md bg-cyan/12 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan">
              Next.js · NestJS
            </span>
          </div>
          <div className="mt-3.5 rounded-xl border border-border bg-surface p-3">
            <div className="flex items-center justify-between border-b border-border pb-1.5">
              <span className="text-[11px] font-bold text-text">
                Invoice &amp; Stock Ledger
              </span>
              <span className="h-2 w-2 rounded-full bg-cyan" />
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-2/3 rounded-full bg-deco/70" />
              <div className="h-2 w-1/2 rounded-full bg-cyan/25" />
            </div>
          </div>
        </div>
      );

    case 'dinebuddy':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text">
              <UtensilsCrossed size={13} className="text-cyan" />
              <span>Marketplace</span>
            </div>
            <span className="rounded-md bg-cyan/12 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan">
              Prisma · MongoDB
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-border bg-surface p-2.5">
              <div className="text-[10px] font-bold text-text">Discovery</div>
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-cyan/40" />
            </div>
            <div className="rounded-xl border border-border bg-surface p-2.5">
              <div className="text-[10px] font-bold text-cyan">
                Owner Console
              </div>
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-deco/70" />
            </div>
          </div>
        </div>
      );

    case 'pragatidesk':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text">
              <LayoutGrid size={13} className="text-cyan" />
              <span>Role Workspace</span>
            </div>
            <span className="rounded-md bg-cyan/12 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan">
              Pusher Live
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {['Admin', 'Lead', 'Staff'].map((role) => (
              <div
                key={role}
                className="rounded-xl border border-border bg-surface p-2"
              >
                <div className="text-[10px] font-bold text-text">{role}</div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-cyan/35" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'zeecare':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text">
              <CalendarClock size={13} className="text-cyan" />
              <span>Appointments</span>
            </div>
            <span className="rounded-md bg-cyan/12 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan">
              Chakra UI
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-border bg-surface p-2.5">
              <div className="text-[10px] font-bold text-text">Patients</div>
              <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-cyan/40" />
            </div>
            <div className="rounded-xl border border-border bg-surface p-2.5">
              <div className="text-[10px] font-bold text-text">Doctors</div>
              <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-deco/70" />
            </div>
          </div>
        </div>
      );

    case 'swiftcart':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text">
              <ShoppingBag size={13} className="text-cyan" />
              <span>Storefront</span>
            </div>
            <span className="rounded-md bg-cyan/12 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan">
              Cart · Stripe
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {['Catalog', 'Wishlist', 'Checkout'].map((step) => (
              <div
                key={step}
                className="rounded-xl border border-border bg-surface p-2"
              >
                <div className="text-[10px] font-bold text-text">{step}</div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-cyan/35" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'cashflowcanvas':
    default:
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text">
              <Wallet size={13} className="text-cyan" />
              <span>Expense UI</span>
            </div>
            <span className="rounded-md bg-cyan/12 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan">
              React · Bootstrap
            </span>
          </div>
          <div className="mt-3.5 rounded-xl border border-border bg-surface p-2.5">
            <div className="text-[11px] font-bold text-text">
              {title} — {subtitle}
            </div>
            <div className="mt-2 h-1.5 w-2/3 rounded-full bg-cyan/35" />
          </div>
        </div>
      );
  }
}

export function ProjectPreviewFrame({
  project,
  size = 'compact',
  className = '',
}: ProjectPreviewFrameProps) {
  return (
    <div
      className={`group/preview relative overflow-hidden rounded-2xl border border-border bg-surface-subtle ${className}`}
    >
      {/* Browser Frame Header */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-cyan/55" />
          <span className="h-2 w-2 rounded-full bg-blue/55" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </div>
        <span className="truncate font-mono text-[10px] text-text-secondary">
          {project.title.toLowerCase().replace(/\s+/g, '-')}.app
        </span>
      </div>

      <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
        {project.screenshotUrl ? (
          <img
            src={project.screenshotUrl}
            alt={`${project.title} — ${project.subtitle} screenshot`}
            loading="lazy"
            className={`w-full object-cover ${
              size === 'large' ? 'h-56 sm:h-64' : 'h-44 sm:h-48'
            }`}
          />
        ) : (
          <div
            className={
              size === 'large' ? 'min-h-[180px] sm:min-h-[205px]' : 'min-h-[144px]'
            }
          >
            <DomainPreview project={project} size={size} />
          </div>
        )}
      </div>
    </div>
  );
}
