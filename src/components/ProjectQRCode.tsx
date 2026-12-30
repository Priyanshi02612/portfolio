import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

export function isValidLiveDemoUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

interface ProjectQRCodeProps {
  url?: string;
  projectTitle: string;
  size?: number;
  className?: string;
}

export function ProjectQRCode({
  url,
  projectTitle,
  size = 84,
  className = '',
}: ProjectQRCodeProps) {
  if (!isValidLiveDemoUrl(url)) {
    return null;
  }

  const normalizedUrl = url.trim();

  const stopCardFlipPropagation = (
    event: React.SyntheticEvent<HTMLAnchorElement>,
  ) => {
    event.stopPropagation();
  };

  return (
    <a
      href={normalizedUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={stopCardFlipPropagation}
      onPointerDown={stopCardFlipPropagation}
      onTouchStart={stopCardFlipPropagation}
      onKeyDown={stopCardFlipPropagation}
      aria-label={`Scan or open ${projectTitle} live demo`}
      title={`Open ${projectTitle} live demo (${normalizedUrl})`}
      className={`group/qr inline-flex shrink-0 flex-col items-center rounded-2xl border border-[#D6EAF2] bg-white p-2 shadow-[0_4px_14px_-4px_rgba(36,55,70,0.14)] transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan dark:border-cyan/40 ${className}`}
      style={{
        transform: 'translateZ(1px)',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
    >
      <div
        className="flex items-center justify-center rounded-lg bg-white"
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        <QRCodeSVG
          key={normalizedUrl}
          value={normalizedUrl}
          size={size}
          level="M"
          bgColor="#FFFFFF"
          fgColor="#243746"
          marginSize={2}
          shapeRendering="crispEdges"
          title={`QR code for ${projectTitle} live demo`}
        />
      </div>
      <span className="mt-1.5 text-[9.5px] font-bold tracking-tight text-[#243746] transition-colors group-hover/qr:text-[#0284C7]">
        Scan to explore
      </span>
    </a>
  );
}
