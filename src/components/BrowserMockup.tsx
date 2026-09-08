import type { ReactNode } from 'react';

type BrowserMockupProps = {
  url: string;
  children: ReactNode;
  className?: string;
  /** Larger variant for spotlight/featured use */
  featured?: boolean;
};

/**
 * A premium browser-window frame with layered shadows, edge highlights,
 * and subtle 3D presence. Designed to feel like a physical object
 * floating in space.
 */
export function BrowserMockup({ url, children, className = '', featured = false }: BrowserMockupProps) {
  return (
    <div
      className={`group relative edge-highlight preserve-3d rounded-2xl border border-line/60 bg-[#16161A] overflow-hidden transition-[box-shadow,border-color] duration-700 ease-smooth2 hover:border-white/15 ${
        featured
          ? 'shadow-[0_40px_120px_-20px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.04),0_1px_0_0_rgba(255,255,255,0.08)_inset]'
          : 'shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.03),0_1px_0_0_rgba(255,255,255,0.06)_inset]'
      } ${className}`}
    >
      {/* Browser chrome */}
      <div className="relative flex items-center gap-3 border-b border-line/40 bg-[#1C1C20] px-4 py-3">
        {/* Subtle top highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Traffic lights */}
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57] shadow-sm" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E] shadow-sm" />
          <span className="h-3 w-3 rounded-full bg-[#28C840] shadow-sm" />
        </div>

        {/* URL bar */}
        <div className="ml-2 flex-1">
          <div className="mx-auto max-w-xs rounded-md border border-line/40 bg-[#101013] px-3 py-1 text-center text-xs text-ink-muted">
            {url}
          </div>
        </div>
        <div className="w-12" />
      </div>

      {/* Content area */}
      <div className="relative bg-[#16161A]">
        {/* Subtle inner shadow at top */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-black/20 to-transparent" />
        {children}
      </div>
    </div>
  );
}
