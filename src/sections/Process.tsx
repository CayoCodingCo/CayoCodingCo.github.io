import { useLang } from '@/i18n/LangContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Process() {
  const { t } = useLang();
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="process" ref={ref} className="bg-void px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="reveal mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
          {t.process.label}
        </p>
        <h2 className="reveal reveal-delay-1 max-w-2xl text-4xl font-bold tracking-tightest text-ink sm:text-5xl text-balance">
          {t.process.title}
        </h2>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, i) => (
            <div key={i} className="reveal">
              <span className="text-2xl font-semibold tracking-tighter text-ink sm:text-3xl">
                {step}
              </span>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{t.process.descriptions[i]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
