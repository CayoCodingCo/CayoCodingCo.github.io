import { useLang } from '@/i18n/LangContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Capabilities() {
  const { t } = useLang();
  const ref = useScrollReveal<HTMLDivElement>();

  const items = [
    { title: t.capabilities.websites.title, desc: t.capabilities.websites.desc },
    { title: t.capabilities.ecommerce.title, desc: t.capabilities.ecommerce.desc },
    { title: t.capabilities.automation.title, desc: t.capabilities.automation.desc },
    { title: t.capabilities.hosting.title, desc: t.capabilities.hosting.desc },
  ];

  return (
    <section id="services" ref={ref} className="bg-carbon px-6 pt-16 pb-20 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-5xl">
        <p className="reveal mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
          {t.capabilities.label}
        </p>

        <div className="mt-20 space-y-28 lg:space-y-36">
          {items.map((item, i) => (
            <div
              key={i}
              className={`reveal flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-20 ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Number */}
              <div className="lg:w-1/4">
                <span className="text-5xl font-bold tracking-tightest text-line lg:text-6xl">
                  0{i + 1}
                </span>
              </div>
              {/* Content */}
              <div className="lg:w-3/4">
                <h3 className="text-3xl font-semibold tracking-tighter text-ink sm:text-4xl lg:text-5xl">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-lg text-lg text-ink-soft leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
