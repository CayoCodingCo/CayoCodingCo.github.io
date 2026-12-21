import { useLang } from '@/i18n/LangContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function About() {
  const { t } = useLang();
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" ref={ref} className="bg-[#F2F3F5] px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="reveal mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
          {t.about.label}
        </p>
        <div className="mt-6 max-w-3xl space-y-6">
          <p className="reveal text-lg leading-relaxed text-ink-soft">{t.about.p1}</p>
          <p className="reveal reveal-delay-1 text-lg leading-relaxed text-ink-soft">{t.about.p2}</p>
          <p className="reveal reveal-delay-2 text-lg leading-relaxed text-ink-soft">{t.about.p3}</p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-px sm:grid-cols-2">
          {t.about.pillars.map((pillar, i) => (
            <div key={pillar.title} className="reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="cc-pillar" tabIndex={0}>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
