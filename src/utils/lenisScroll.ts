import Lenis, { type ScrollToOptions } from 'lenis';

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function smoothScrollTo(
  target: string | number | HTMLElement,
  options?: ScrollToOptions,
) {
  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset: typeof target === 'number' ? 0 : -88,
      ...options,
    });
    return;
  }

  // Fallback when reduced-motion is preferred or Lenis is not mounted
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'auto' });
    return;
  }

  const el =
    typeof target === 'string'
      ? document.querySelector<HTMLElement>(target)
      : target;
  if (el) {
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
  if (activeLenis) {
    options?.onComplete?.(activeLenis);
  }
}
