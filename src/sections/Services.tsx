import { ArrowRight } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Services() {
  const { t } = useLang();
  const ref = useScrollReveal<HTMLDivElement>();

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" ref={ref} className="bg-carbon px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="reveal mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
          {t.services.label}
        </p>
        <h2 className="reveal reveal-delay-1 max-w-3xl text-4xl font-bold tracking-tightest text-ink sm:text-5xl lg:text-6xl text-balance">
          {t.services.title}
        </h2>
        <p className="reveal reveal-delay-2 mt-6 max-w-xl text-lg text-ink-soft leading-relaxed">
          {t.services.intro}
        </p>

        {/* Service rows */}
        <div className="mt-24 border-t border-line/40">
          {t.services.list.map((service, i) => (
            <div
              key={i}
              className={`reveal ${i % 2 === 0 ? 'cc-slide-left' : 'cc-slide-right'} group flex flex-col gap-2 border-b border-line/70 py-8 transition-colors hover:bg-black/[0.02] sm:flex-row sm:items-baseline sm:gap-8 sm:py-10`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="sm:w-1/3">
                <h3 className="text-xl font-semibold tracking-tighter text-ink sm:text-2xl">
                  {service.name}
                </h3>
              </div>
              <div className="sm:w-2/3">
                <p className="text-base text-ink-soft leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Closing */}
        <div className="reveal mt-24 text-center">
          <p className="mx-auto max-w-2xl text-xl text-ink leading-relaxed text-balance sm:text-2xl">
            {t.services.closing}
          </p>
          <button
            onClick={scrollToContact}
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-medium text-white transition-all hover:bg-accent-hover hover:gap-3"
          >
            {t.services.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
