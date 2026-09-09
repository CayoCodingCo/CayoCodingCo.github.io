import { useLang } from '@/i18n/LangContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Process() {
  const { t } = useLang();
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="bg-void px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="reveal mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
          {t.process.label}
        </p>
        <h2 className="reveal reveal-delay-1 max-w-2xl text-4xl font-bold tracking-tightest text-ink sm:text-5xl text-balance">
          {t.process.title}
        </h2>

        <div className="mt-20 flex flex-col items-center gap-10 sm:flex-row sm:justify-between sm:gap-4">
          {t.process.steps.map((step, i) => (
            <div key={i} className="reveal flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              <span className="text-2xl font-semibold tracking-tighter text-ink sm:text-3xl">
                {step}
              </span>
              {i < t.process.steps.length - 1 && (
                <span className="text-line rotate-90 sm:rotate-0">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
