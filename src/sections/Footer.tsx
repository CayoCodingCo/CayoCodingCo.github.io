import { useLang } from '@/i18n/LangContext';
import { Logo } from '@/components/Logo';

export function Footer() {
  const { t } = useLang();

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#work', label: t.nav.work },
    { href: '#services', label: t.nav.services },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-line/70 bg-[#F2F3F5] px-6 py-16">
      <div className="cc-footer-glow" aria-hidden="true">
        <div className="cc-ambient cc-footer-glow-a" />
        <div className="cc-ambient cc-footer-glow-b" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
              {t.footer.tagline}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.15em] text-ink-muted">
              {t.footer.builtIn}
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
              {t.footer.nav}
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
              {t.footer.contact}
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:cayocodingco@protonmail.com"
                  className="text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  cayocodingco@protonmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5016214804"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-16 border-t border-line/30 pt-8">
          <div className="flex flex-col gap-2 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <p>{t.footer.legal}</p>
            <a href="/privacy.html" className="w-fit transition-colors hover:text-ink">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
