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
  const padClass = size === 'large' ? 'p-5 sm:p-6' : 'p-4 sm:p-5';

  switch (visualKind) {
    case 'madchef':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
              <ChefHat size={13} className="text-royal" />
              <span>Food Cost &amp; Payment Engine</span>
            </div>
            <span className="rounded-md bg-lavender px-2 py-0.5 font-mono text-[10px] font-bold text-royal">
              Stripe · Prisma · Cron
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {['Menu Costing', 'Payment Intents', 'Retry Cron'].map((panel) => (
              <div
                key={panel}
                className="rounded-xl border border-ink/10 bg-cream/70 p-3"
              >
                <div className="h-1.5 w-8 rounded-full bg-royal/65" />
                <div className="mt-2 truncate text-[11px] font-bold text-ink">
                  {panel}
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-ink/10" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'purchr':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
              <BellRing size={13} className="text-coral" />
              <span>Chrome Extension</span>
            </div>
            <span className="rounded-md bg-coral/15 px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
              Target Price Alerts
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center gap-3 rounded-xl border border-ink/10 bg-cream/75 p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-coral/20 text-coral">
                <BellRing size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-bold text-ink">
                  Automated Price Watchlist
                </div>
                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-ink/12" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'udyogbill':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
              <FileText size={13} className="text-royal" />
              <span>Smart Invoicing &amp; Stock</span>
            </div>
            <span className="rounded-md bg-yellow/60 px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
              Next.js · NestJS
            </span>
          </div>
          <div className="mt-4 rounded-xl border border-ink/10 bg-cream/75 p-3.5">
            <div className="flex items-center justify-between border-b border-ink/10 pb-2">
              <span className="text-[11px] font-bold text-ink">
                Invoice &amp; Inventory Ledger
              </span>
              <span className="h-2 w-2 rounded-full bg-royal" />
            </div>
            <div className="mt-2.5 space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-1/3 rounded-full bg-ink/12" />
                <div className="h-2 w-1/2 rounded-full bg-lavender" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-1/2 rounded-full bg-ink/12" />
                <div className="h-2 w-1/4 rounded-full bg-lime" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'dinebuddy':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
              <UtensilsCrossed size={13} className="text-royal" />
              <span>Marketplace &amp; Owner Console</span>
            </div>
            <span className="rounded-md bg-lime/70 px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
              Prisma · MongoDB
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-ink/10 bg-cream/75 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                Search &amp; Menus
              </div>
              <div className="mt-2 h-2 w-3/4 rounded-full bg-royal/40" />
              <div className="mt-1.5 h-2 w-1/2 rounded-full bg-ink/10" />
            </div>
            <div className="rounded-xl border border-ink/10 bg-cream/75 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-royal">
                Orders &amp; Analytics
              </div>
              <div className="mt-2 h-2 w-2/3 rounded-full bg-ink/12" />
              <div className="mt-1.5 h-2 w-4/5 rounded-full bg-lime" />
            </div>
          </div>
        </div>
      );

    case 'pragatidesk':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
              <LayoutGrid size={13} className="text-royal" />
              <span>Role-Based Workspace</span>
            </div>
            <span className="rounded-md bg-lavender px-2 py-0.5 font-mono text-[10px] font-bold text-royal">
              Pusher Live
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {['Admin', 'Team Lead', 'Employee'].map((role) => (
              <div
                key={role}
                className="rounded-xl border border-ink/10 bg-cream/75 p-2.5"
              >
                <div className="text-[10px] font-bold text-ink">{role}</div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-royal/35" />
                <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-ink/10" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'zeecare':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
              <CalendarClock size={13} className="text-royal" />
              <span>Appointment System</span>
            </div>
            <span className="rounded-md bg-lime/65 px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
              React · Chakra UI
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-ink/10 bg-cream/75 p-3">
              <div className="text-[10px] font-bold text-ink">
                Patient Booking
              </div>
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-royal/40" />
            </div>
            <div className="rounded-xl border border-ink/10 bg-cream/75 p-3">
              <div className="text-[10px] font-bold text-ink">
                Doctor &amp; Admin
              </div>
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-ink/12" />
            </div>
          </div>
        </div>
      );

    case 'swiftcart':
      return (
        <div className={`flex h-full flex-col justify-between ${padClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
              <ShoppingBag size={13} className="text-coral" />
              <span>E-Commerce Storefront</span>
            </div>
            <span className="rounded-md bg-yellow/65 px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
              Cart · Stripe
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {['Catalog', 'Wishlist', 'Checkout'].map((step) => (
              <div
                key={step}
                className="rounded-xl border border-ink/10 bg-cream/75 p-2.5"
              >
                <div className="text-[10px] font-bold text-ink">{step}</div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-coral/45" />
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
            <div className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">
              <Wallet size={13} className="text-royal" />
              <span>Responsive Expense UI</span>
            </div>
            <span className="rounded-md bg-yellow/65 px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
              React · Bootstrap
            </span>
          </div>
          <div className="mt-4 rounded-xl border border-ink/10 bg-cream/75 p-3">
            <div className="text-[11px] font-bold text-ink">
              {title} — {subtitle}
            </div>
            <div className="mt-2 flex gap-2">
              <div className="h-2 w-1/3 rounded-full bg-royal/40" />
              <div className="h-2 w-1/2 rounded-full bg-ink/12" />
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
      className={`group/preview relative overflow-hidden rounded-2xl border-2 border-ink/85 bg-paper shadow-[0_6px_16px_-6px_rgba(23,23,23,0.14)] ${className}`}
    >
      {/* Browser Frame Header */}
      <div className="flex items-center justify-between border-b border-ink/15 bg-cream px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-coral/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow" />
          <span className="h-2.5 w-2.5 rounded-full bg-lime" />
        </div>
        <span className="truncate font-mono text-[10px] font-medium text-ink-muted">
          {project.title.toLowerCase().replace(/\s+/g, '-')}.app
        </span>
      </div>

      <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
        {project.screenshotUrl ? (
          <img
            src={project.screenshotUrl}
            alt={`${project.title} — ${project.subtitle} screenshot`}
            loading="lazy"
            className={`w-full object-cover ${
              size === 'large' ? 'h-56 sm:h-64' : 'h-48 sm:h-52'
            }`}
          />
        ) : (
          <div
            className={
              size === 'large' ? 'min-h-[185px] sm:min-h-[210px]' : 'min-h-[155px]'
            }
          >
            <DomainPreview project={project} size={size} />
          </div>
        )}
      </div>
    </div>
  );
}
