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
        <h2 className="reveal reveal-delay-1 max-w-3xl text-4xl font-bold tracking-tightest text-ink sm:text-5xl lg:text-6xl text-balance">
          {t.about.title}
        </h2>

        {/* Pull quote */}
        <blockquote className="reveal reveal-delay-2 mt-20 max-w-3xl">
          <p className="text-2xl font-medium leading-relaxed text-ink sm:text-3xl lg:text-4xl tracking-tighter text-balance">
            &ldquo;{t.about.pullquote}&rdquo;
          </p>
        </blockquote>

        {/* Supporting paragraphs */}
        <div className="mt-20 max-w-3xl space-y-8">
          <p className="reveal text-lg text-ink-soft leading-relaxed">
            {t.about.p1}
          </p>
          <p className="reveal reveal-delay-1 text-lg text-ink-soft leading-relaxed">
            {t.about.p2}
          </p>
          <p className="reveal reveal-delay-2 text-lg text-ink-soft leading-relaxed">
            {t.about.p3}
          </p>
        </div>

        {/* Pillars */}
        <div className="mt-24 grid grid-cols-1 gap-px bg-line/40 sm:grid-cols-2">
          {t.about.pillars.map((pillar, i) => (
            <div
              key={i}
              className="reveal bg-[#F2F3F5] p-10"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <h3 className="text-xl font-semibold tracking-tighter text-ink">
                {pillar.title}
              </h3>
              <p className="mt-3 text-base text-ink-soft leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
