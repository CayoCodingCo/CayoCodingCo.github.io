import { useEffect, useState, type FormEvent } from 'react';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Contact() {
  const { t } = useLang();
  const ref = useScrollReveal<HTMLDivElement>();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [cooldown, setCooldown] = useState(false);

  useEffect(() => {
    if (!cooldown) return;
    const timer = window.setTimeout(() => setCooldown(false), 30_000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cooldown || status === 'loading') return;
    setStatus('loading');

    const form = e.currentTarget;
    const formData = new FormData(form);
    if (formData.has('botcheck')) {
      setStatus('success');
      form.reset();
      return;
    }
    const data = {
      name: formData.get('name'),
      contact: formData.get('contact'),
      type: formData.get('type'),
      description: formData.get('description'),
      botcheck: false,
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'c540f62b-0008-48a2-a157-f7da274cee9d',
          subject: 'New project inquiry: Cayo Coding Co.',
          from_name: 'Cayo Coding Co. Website',
          ...data,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setCooldown(true);
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" ref={ref} className="bg-void px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="reveal mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
          {t.contact.label}
        </p>
        <h2 className="reveal reveal-delay-1 text-4xl font-bold tracking-tightest text-ink sm:text-5xl lg:text-6xl text-balance">
          {t.contact.title}
        </h2>
        <p className="reveal reveal-delay-2 mt-6 text-lg text-ink-soft leading-relaxed">
          {t.contact.intro}
        </p>
      </div>

      {/* Contact methods */}
      <div className="reveal reveal-delay-3 mx-auto mt-12 flex max-w-md flex-col gap-4 sm:flex-row sm:justify-center">
        <a
          href="https://wa.me/5016214804"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <MessageCircle className="h-5 w-5" />
          {t.contact.whatsapp}
        </a>
        <a
          href="mailto:cayocodingco@protonmail.com"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-7 py-3.5 text-base font-medium text-ink transition-colors hover:bg-black/[0.03]"
        >
          <Mail className="h-5 w-5" />
          {t.contact.email}
        </a>
      </div>

      {/* Form */}
      <div className="reveal mt-20 mx-auto max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off" style={{ display: 'none' }} />
          <div>
            <label className="mb-2 block text-sm font-medium text-ink">
              {t.contact.form.name}
            </label>
            <input
              type="text"
              name="name"
              maxLength={100}
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3.5 text-base text-ink shadow-sm outline-none transition-colors placeholder:text-ink-muted focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink">
              {t.contact.form.contact}
            </label>
            <input
              type="text"
              name="contact"
              maxLength={150}
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3.5 text-base text-ink shadow-sm outline-none transition-colors placeholder:text-ink-muted focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink">
              {t.contact.form.type}
            </label>
            <input
              type="text"
              name="type"
              placeholder={t.contact.form.typePlaceholder}
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3.5 text-base text-ink shadow-sm outline-none transition-colors placeholder:text-ink-muted focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink">
              {t.contact.form.desc}
            </label>
            <textarea
              name="description"
              maxLength={2000}
              rows={4}
              placeholder={t.contact.form.descPlaceholder}
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3.5 text-base text-ink shadow-sm outline-none transition-colors placeholder:text-ink-muted focus:border-accent focus:ring-1 focus:ring-accent resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading' || cooldown}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-medium text-white transition-all hover:bg-accent-hover hover:gap-3 disabled:opacity-60"
          >
            {t.contact.form.submit}
            <Send className="h-4 w-4" />
          </button>

          {status === 'success' && (
            <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
              {t.contact.form.success}
            </p>
          )}
          {status === 'error' && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {t.contact.form.error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
