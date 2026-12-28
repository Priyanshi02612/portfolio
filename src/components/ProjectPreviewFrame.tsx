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
  const padClass = size === 'large' ? 'p-5 sm:p-7' : 'p-4 sm:p-5';

  switch (visualKind) {
    case 'madchef':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text">
              <ChefHat size={13} className="text-accent" />
              <span>Food Cost &amp; Payment Engine</span>
            </div>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
              Stripe · Prisma · Jest
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {['Menu Costing', 'Payment Intents', 'Retry Cron'].map((panel) => (
              <div
                key={panel}
                className="rounded-xl border border-border bg-surface p-3"
              >
                <div className="h-1.5 w-8 rounded-full bg-accent/55" />
                <div className="mt-2 truncate text-[11px] font-semibold text-text">
                  {panel}
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-surface-subtle" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'purchr':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text">
              <BellRing size={13} className="text-accent" />
              <span>Chrome Extension</span>
            </div>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
              Target Price Alerts
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                <BellRing size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold text-text">
                  Automated Price Watchlist
                </div>
                <div className="mt-1 h-1.5 w-3/4 rounded-full bg-surface-subtle" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'udyogbill':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text">
              <FileText size={13} className="text-accent" />
              <span>Smart Invoicing &amp; Stock</span>
            </div>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
              Next.js · NestJS
            </span>
          </div>
          <div className="mt-4 rounded-xl border border-border bg-surface p-3.5">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <span className="text-[11px] font-semibold text-text">
                Invoice &amp; Inventory Ledger
              </span>
              <span className="h-2 w-2 rounded-full bg-accent" />
            </div>
            <div className="mt-2.5 space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-1/3 rounded-full bg-surface-subtle" />
                <div className="h-2 w-1/2 rounded-full bg-accent-soft" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-1/2 rounded-full bg-surface-subtle" />
                <div className="h-2 w-1/4 rounded-full bg-surface-subtle" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'dinebuddy':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text">
              <UtensilsCrossed size={13} className="text-accent" />
              <span>Marketplace &amp; Owner Console</span>
            </div>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
              Prisma · MongoDB
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-border bg-surface p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                Search &amp; Menus
              </div>
              <div className="mt-2 h-2 w-3/4 rounded-full bg-accent/35" />
              <div className="mt-1.5 h-2 w-1/2 rounded-full bg-surface-subtle" />
            </div>
            <div className="rounded-xl border border-border bg-surface p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                Orders &amp; Analytics
              </div>
              <div className="mt-2 h-2 w-2/3 rounded-full bg-surface-subtle" />
              <div className="mt-1.5 h-2 w-4/5 rounded-full bg-accent-soft" />
            </div>
          </div>
        </div>
      );

    case 'pragatidesk':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text">
              <LayoutGrid size={13} className="text-accent" />
              <span>Role-Based Workspace</span>
            </div>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
              Pusher Live
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {['Admin', 'Team Lead', 'Employee'].map((role) => (
              <div
                key={role}
                className="rounded-xl border border-border bg-surface p-2.5"
              >
                <div className="text-[10px] font-semibold text-text">
                  {role}
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-accent/30" />
                <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-surface-subtle" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'zeecare':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text">
              <CalendarClock size={13} className="text-accent" />
              <span>Appointment System</span>
            </div>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
              React · Chakra UI
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-border bg-surface p-3">
              <div className="text-[10px] font-semibold text-text">
                Patient Booking
              </div>
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-accent/35" />
            </div>
            <div className="rounded-xl border border-border bg-surface p-3">
              <div className="text-[10px] font-semibold text-text">
                Doctor &amp; Admin
              </div>
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-surface-subtle" />
            </div>
          </div>
        </div>
      );

    case 'swiftcart':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text">
              <ShoppingBag size={13} className="text-accent" />
              <span>E-Commerce Storefront</span>
            </div>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
              Cart · Stripe
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {['Catalog', 'Wishlist', 'Checkout'].map((step) => (
              <div
                key={step}
                className="rounded-xl border border-border bg-surface p-2.5"
              >
                <div className="text-[10px] font-semibold text-text">
                  {step}
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-accent/30" />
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
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text">
              <Wallet size={13} className="text-accent" />
              <span>Responsive Expense UI</span>
            </div>
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
              React · Bootstrap
            </span>
          </div>
          <div className="mt-4 rounded-xl border border-border bg-surface p-3">
            <div className="text-[11px] font-semibold text-text">
              {title} — {subtitle}
            </div>
            <div className="mt-2 flex gap-2">
              <div className="h-2 w-1/3 rounded-full bg-accent/40" />
              <div className="h-2 w-1/2 rounded-full bg-surface-subtle" />
            </div>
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
      <div className="flex items-center justify-between border-b border-border bg-surface px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </div>
        <span className="truncate font-mono text-[10px] text-text-secondary">
          {project.title.toLowerCase().replace(/\s+/g, '-')}.app
        </span>
      </div>

      <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
        {project.screenshotUrl ? (
          <img
            src={project.screenshotUrl}
            alt={`${project.title} — ${project.subtitle} preview`}
            loading="lazy"
            className={`w-full object-cover ${
              size === 'large' ? 'h-56 sm:h-64' : 'h-44 sm:h-48'
            }`}
          />
        ) : (
          <div
            className={
              size === 'large' ? 'min-h-[195px] sm:min-h-[220px]' : 'min-h-[154px]'
            }
          >
            <DomainPreview project={project} size={size} />
          </div>
        )}
      </div>
    </div>
  );
}
