import { useState } from 'react';
import { Menu } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import { Logo } from '@/components/Logo';

export function NavBar() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#work', label: t.nav.work },
    { href: '#services', label: t.nav.services },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLangClick = (l: 'en' | 'es') => {
    setLang(l);
    setMenuOpen(false);
  };

  return (
    <header className="cc-header-bar">
      <div className="cc-header">
        <button
          onClick={() => handleNavClick('#home')}
          className="flex items-center gap-2 text-ink transition-opacity hover:opacity-70"
          aria-label="Cayo Coding Co. home"
        >
          <Logo />
        </button>

        <button
          className="cc-menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          <Menu size={22} />
        </button>

        <nav className={menuOpen ? 'cc-nav-links is-open' : 'cc-nav-links'}>
          {links.map((link) => (
            <button key={link.href} onClick={() => handleNavClick(link.href)}>
              {link.label}
            </button>
          ))}

          <div className="cc-language">
            <button
              className={lang === 'en' ? 'is-active' : ''}
              onClick={() => handleLangClick('en')}
            >
              EN
            </button>
            <span>|</span>
            <button
              className={lang === 'es' ? 'is-active' : ''}
              onClick={() => handleLangClick('es')}
            >
              ES
            </button>
          </div>

          <button className="cc-quote-button" onClick={() => handleNavClick('#contact')}>
            {t.nav.quote}
          </button>
        </nav>
      </div>
    </header>
  );
}
