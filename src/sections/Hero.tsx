import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

type WidgetKind = 'react' | 'build' | 'flow';

function FloatingModule({ className, kind, label }: { className: string; kind: WidgetKind; label: string }) {
  const glyph = kind === 'react' ? '{}' : kind === 'build' ? '>_' : '\u221E';

  return (
    <div className={`cc-module ${className}`}>
      <div className={`cc-widget-visual cc-widget-${kind}`}>
        <span className="cc-widget-glyph">{glyph}</span>
        <span className="cc-widget-word">{label}</span>
      </div>
      <span className="sr-only">{label} widget</span>
    </div>
  );
}

export const Hero: React.FC = () => {
  const { t } = useLang();

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="cc-hero" aria-labelledby="hero-title">
      <div className="cc-hero-art" aria-hidden="true">
        <FloatingModule className="cc-module-react" label="REACT" kind="react" />
        <FloatingModule className="cc-module-build" label="BUILD" kind="build" />
        <FloatingModule className="cc-module-flow" label="FLOW" kind="flow" />
        <div className="cc-soft-square" />
        <div className="cc-ambient cc-ambient-left" />
        <div className="cc-ambient cc-ambient-right" />
        <div className="cc-ambient cc-ambient-bottom" />
        <div className="cc-ambient cc-ambient-mid" />
      </div>

      <div className="cc-hero-copy">
        <p className="cc-eyebrow">{t.hero.brand}</p>
        <h1 id="hero-title" className="cc-heading">
          {t.hero.headline}
        </h1>
        <p className="cc-hero-description">{t.hero.sub}</p>
        <button className="cc-primary-button" onClick={() => scrollTo('#contact')}>
          {t.hero.cta} <ArrowRight size={18} strokeWidth={1.8} />
        </button>
      </div>

      <button className="cc-scroll-cue" onClick={() => scrollTo('#work')}>
        <span>{t.hero.scroll}</span>
        <ChevronDown size={14} />
      </button>
    </section>
  );
};
