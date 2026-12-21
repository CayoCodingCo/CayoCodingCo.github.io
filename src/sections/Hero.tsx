import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import { TypedText } from '@/components/TypedText';

const base = import.meta.env.BASE_URL;

export const Hero: React.FC = () => {
  const { t } = useLang();
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="home" className="cc-hero" aria-labelledby="hero-title">
      <div className="cc-hero-art" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={`${base}hero/hero-mobile.webp`} type="image/webp" />
          <source media="(max-width: 1279px)" srcSet={`${base}hero/hero-tablet.webp`} type="image/webp" />
          <img className="cc-hero-img" src={`${base}hero/hero-desktop.webp`} width={1344} height={756} alt="" decoding="async" />
        </picture>
        <div className="cc-hero-fade" />
      </div>
      <div className="cc-hero-copy">
        <p className="cc-eyebrow"><TypedText text={t.hero.brand} /></p>
        <h1 id="hero-title" className="cc-heading">{t.hero.headline}</h1>
        <p className="cc-hero-description">{t.hero.sub}</p>
        <button className="cc-primary-button" onClick={() => scrollTo('#contact')}>
          {t.hero.cta}
        </button>
      </div>
      <div className="cc-scroll-cue" aria-hidden="true">
        <span>{t.hero.scroll}</span>
        <ChevronDown size={14} />
      </div>
    </section>
  );
};
