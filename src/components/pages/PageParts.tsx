// Shared parts for the service, case study and services pages:
// header, breadcrumb, section label, call to action, structured data and footer.
import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { ROUTES } from '../../data/pages';
import CtaButton from '../ui/CtaButton';

export const SITE = 'https://masmena.com';

/** Keeps the tab title and description right when React takes over the prerendered page. */
export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
};

export const JsonLd: React.FC<{ data: object }> = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export const breadcrumbLd = (items: { name: string; url: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const PageHeader: React.FC = () => (
  <header className="relative z-10 py-10 border-b border-[var(--border-color)]">
    <div className="container-custom flex justify-between items-center gap-6">
      <a href="/" className="flex items-center group" aria-label="MAS MENA home">
        <img src="logo-masmena.png" alt="MAS MENA" style={{ filter: 'var(--logo-filter)' }} className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
      </a>
      <nav aria-label="Main" className="flex items-center gap-6 md:gap-10 text-[11px] uppercase tracking-[0.3em] font-bold">
        <a href="/services" className="hidden sm:inline text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Services</a>
        <a href="/work" className="hidden sm:inline text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Work</a>
        <a href="/insights" className="hidden md:inline text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Insights</a>
        <a href="/" className="flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors group">
          <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Home
        </a>
      </nav>
    </div>
  </header>
);

export const Breadcrumb: React.FC<{ items: { name: string; href?: string }[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-10">
    <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[var(--text-secondary)]">
      {items.map((it, i) => (
        <li key={i} className="flex items-center gap-2">
          {it.href ? <a href={it.href} className="hover:text-[var(--text-primary)] transition-colors">{it.name}</a> : <span aria-current="page" className="text-[var(--text-primary)]/70">{it.name}</span>}
          {i < items.length - 1 && <span aria-hidden="true">/</span>}
        </li>
      ))}
    </ol>
  </nav>
);

export const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-[var(--text-secondary)] uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">{children}</span>
);

export const PageCta: React.FC<{ title?: string }> = ({ title = 'Tell us what you need' }) => (
  <section className="border-t border-[var(--border-color)] mt-24 md:mt-32 pt-16 md:pt-24">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
      <div>
        <Label>Start a project</Label>
        <h2 className="font-display text-[36px] md:text-[56px] font-medium leading-[1.05] tracking-tight">{title}</h2>
        <p className="text-[var(--text-secondary)] text-[15px] md:text-[16px] leading-relaxed max-w-[520px] mt-6">
          Book a call with our team in Amman. We reply within 1–2 business days, Sunday to Thursday, 9:00 AM to 5:00 PM.
        </p>
      </div>
      <div className="flex flex-wrap gap-4 lg:justify-end">
        <CtaButton href="/#contact" text="Book a call" />
        <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-6 md:px-8 py-4 text-[11px] md:text-[11.5px] tracking-[0.25em] font-bold uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
          WhatsApp us <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  </section>
);

/** Site footer with links to every service and case study (shared by all pages). */
export const SiteFooter: React.FC = () => (
  <footer className="border-t border-[var(--border-color)] bg-[var(--bg-primary)] transition-colors duration-700 relative z-10">
    <div className="container-custom py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-[13px]">
      <div>
        <img src="logo-masmena.png" alt="MAS MENA" style={{ filter: 'var(--logo-filter)' }} className="h-7 w-auto object-contain mb-6" loading="lazy" />
        <p className="text-[var(--text-secondary)] leading-relaxed max-w-[260px]">
          A full-service marketing agency in Amman, Jordan, for brands across Jordan, the GCC and MENA.
        </p>
      </div>
      <div>
        <h2 className="!text-[11px] !font-sans uppercase tracking-[0.3em] font-bold text-[var(--text-secondary)] mb-5">Services</h2>
        <ul className="space-y-3">
          {ROUTES.services.map((s) => (
            <li key={s.slug}><a href={`/${s.slug}`} className="hover:text-[var(--accent-color)] transition-colors">{s.name}</a></li>
          ))}
          <li><a href="/services" className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">All services</a></li>
        </ul>
      </div>
      <div>
        <h2 className="!text-[11px] !font-sans uppercase tracking-[0.3em] font-bold text-[var(--text-secondary)] mb-5">Case studies</h2>
        <ul className="space-y-3">
          {ROUTES.caseStudies.map((c) => (
            <li key={c.slug}><a href={`/${c.slug}`} className="hover:text-[var(--accent-color)] transition-colors">{c.name}</a></li>
          ))}
          <li><a href="/work" className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">Video work</a></li>
        </ul>
        <h2 className="!text-[11px] !font-sans uppercase tracking-[0.3em] font-bold text-[var(--text-secondary)] mt-10 mb-5">Insights</h2>
        <ul className="space-y-3">
          {ROUTES.articles.slice(0, 4).map((a) => (
            <li key={a.slug}><a href={`/${a.slug}`} className="hover:text-[var(--accent-color)] transition-colors">{a.name}</a></li>
          ))}
          <li><a href="/insights" className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">All guides</a></li>
        </ul>
      </div>
      <div>
        <h2 className="!text-[11px] !font-sans uppercase tracking-[0.3em] font-bold text-[var(--text-secondary)] mb-5">Contact</h2>
        <address className="not-italic space-y-3">
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-[var(--accent-color)] transition-colors">{BUSINESS.address}</a>
          <a href={BUSINESS.phoneHref} className="block hover:text-[var(--accent-color)] transition-colors" dir="ltr">{BUSINESS.phoneDisplay}</a>
          <a href={`mailto:${BUSINESS.email}`} className="block hover:text-[var(--accent-color)] transition-colors">{BUSINESS.email}</a>
          <span className="block text-[var(--text-secondary)]">{BUSINESS.hours}</span>
        </address>
      </div>
    </div>
    <div className="container-custom py-8 border-t border-[var(--border-color)] flex flex-wrap gap-6 justify-between items-center text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
      <div>© {new Date().getFullYear()} MAS MENA® · <a href="/ar" hrefLang="ar" lang="ar" className="hover:text-[var(--text-primary)] transition-colors">العربية</a></div>
      <div className="flex gap-6 items-center">
        <a href="https://www.facebook.com/ModernAdvancedServices" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] transition-colors p-1" aria-label="Facebook"><Facebook size={16} /></a>
        <a href="https://www.instagram.com/modern.advanced.services/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] transition-colors p-1" aria-label="Instagram"><Instagram size={16} /></a>
        <a href="https://www.linkedin.com/company/mas-modern-advanced-services/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] transition-colors p-1" aria-label="LinkedIn"><Linkedin size={16} /></a>
      </div>
    </div>
  </footer>
);

export const PageShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-700 relative overflow-hidden">
    <PageHeader />
    <main className="container-custom relative z-10 pt-16 md:pt-24 pb-24">{children}</main>
    <SiteFooter />
  </div>
);

/** Renders text that may contain [label](/path) links. */
export const Rich: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <a key={i} href={m[2]} className="text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--accent-color)] hover:text-[var(--accent-color)] transition-colors">
            {m[1]}
          </a>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        );
      })}
    </>
  );
};
