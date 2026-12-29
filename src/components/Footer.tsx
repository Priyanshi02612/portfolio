import { HandHeart, SparkleStar } from './EditorialDoodles';

export function Footer() {
  return (
    <footer className="border-t border-ink/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-4 text-center sm:flex-row sm:gap-2.5 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-ink/85">
          Designed &amp; Developed by{' '}
          <span className="font-display font-bold text-royal">
            Priyanshi Kalsariya
          </span>
        </p>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <HandHeart className="h-5 w-5" color="#FF6B61" />
          <SparkleStar className="h-4 w-4" color="#F8DC65" />
        </div>
      </div>
    </footer>
  );
}
