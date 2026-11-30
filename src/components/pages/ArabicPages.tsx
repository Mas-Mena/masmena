// Arabic pages (right-to-left): the Arabic homepage (/ar) and the Arabic service pages.
import React, { useEffect } from 'react';
import { ArrowUpRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { CASE_STUDIES, caseBySlug, SERVICES } from '../../data/pages';
import { AR_HOME, AR_ROUTES, AR_SERVICES, arImage, type ArService } from '../../data/ar';
import { Breadcrumb, JsonLd, Label, SITE, breadcrumbLd, faqLd, usePageMeta } from './PageParts';
import CtaButton from '../ui/CtaButton';

const AR_FONT = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';

/** Sets lang/dir on <html> and loads the Arabic font while an Arabic page is open. */
const useArabicDocument = () => {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = 'ar';
    html.dir = 'rtl';
    if (!document.querySelector(`link[href="${AR_FONT}"]`)) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = AR_FONT;
      document.head.appendChild(l);
    }
  }, []);
};

const ArHeader: React.FC<{ enHref: string }> = ({ enHref }) => (
  <header className="relative z-10 py-10 border-b border-[var(--border-color)]">
    <div className="container-custom flex justify-between items-center gap-6">
      <a href="/ar" className="flex items-center group" aria-label="MAS MENA الرئيسية">
        <img src="logo-masmena.png" alt="MAS MENA" style={{ filter: 'var(--logo-filter)' }} className="h-7 w-auto object-contain" />
      </a>
      <nav aria-label="القائمة الرئيسية" className="flex items-center gap-6 md:gap-10 text-[14px] font-semibold">
        <a href="/ar#services" className="hidden sm:inline text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">الخدمات</a>
        <a href="/ar#pricing" className="hidden sm:inline text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">الأسعار</a>
        <a href={enHref} hrefLang="en" lang="en" className="text-[12px] uppercase tracking-[0.25em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">English</a>
      </nav>
    </div>
  </header>
);

const ArCta: React.FC = () => (
  <section className="border-t border-[var(--border-color)] mt-24 md:mt-32 pt-16 md:pt-24">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
      <div>
        <Label>ابدأ مشروعك</Label>
        <h2 className="font-display text-[34px] md:text-[52px] font-semibold leading-[1.2]">أخبرنا بما تحتاجه</h2>
        <p className="text-[var(--text-secondary)] text-[16px] leading-loose max-w-[520px] mt-6">
          احجز مكالمة مع فريقنا في عمّان. نرد خلال يوم إلى يومي عمل، من الأحد إلى الخميس، 9 صباحًا حتى 5 مساءً.
        </p>
      </div>
      <div className="flex flex-wrap gap-4 lg:justify-end">
        <CtaButton href="/#contact" text="احجز مكالمة" />
        <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-6 md:px-8 py-4 text-[14px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
          راسلنا على واتساب <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  </section>
);

const ArFooter: React.FC<{ enHref: string }> = ({ enHref }) => (
  <footer className="border-t border-[var(--border-color)] bg-[var(--bg-primary)] relative z-10">
    <div className="container-custom py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 text-[14px]">
      <div>
        <img src="logo-masmena.png" alt="MAS MENA" style={{ filter: 'var(--logo-filter)' }} className="h-7 w-auto object-contain mb-6" loading="lazy" />
        <p className="text-[var(--text-secondary)] leading-loose max-w-[280px]">وكالة تسويق متكاملة في عمّان، الأردن، للعلامات التجارية في الأردن والخليج والشرق الأوسط وشمال إفريقيا.</p>
      </div>
      <div>
        <h2 className="!text-[13px] !font-sans font-bold text-[var(--text-secondary)] mb-5">الخدمات</h2>
        <ul className="space-y-3">
          {AR_SERVICES.map((s) => (
            <li key={s.slug}><a href={`/${s.slug}`} className="hover:text-[var(--accent-color)] transition-colors">{s.name}</a></li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="!text-[13px] !font-sans font-bold text-[var(--text-secondary)] mb-5">تواصل معنا</h2>
        <address className="not-italic space-y-3">
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-[var(--accent-color)] transition-colors">شارع زهران، عمّان 11181، الأردن</a>
          <a href={BUSINESS.phoneHref} className="block hover:text-[var(--accent-color)] transition-colors" dir="ltr">{BUSINESS.phoneDisplay}</a>
          <a href={`mailto:${BUSINESS.email}`} className="block hover:text-[var(--accent-color)] transition-colors">{BUSINESS.email}</a>
          <span className="block text-[var(--text-secondary)]">الأحد – الخميس، 9 صباحًا – 5 مساءً</span>
        </address>
      </div>
    </div>
    <div className="container-custom py-8 border-t border-[var(--border-color)] flex flex-wrap gap-6 justify-between items-center text-[12px] text-[var(--text-secondary)]">
      <div>© {new Date().getFullYear()} MAS MENA® · <a href={enHref} hrefLang="en" lang="en" className="hover:text-[var(--text-primary)]">English</a></div>
      <div className="flex gap-6 items-center">
        <a href="https://www.facebook.com/ModernAdvancedServices" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] p-1" aria-label="فيسبوك"><Facebook size={16} /></a>
        <a href="https://www.instagram.com/modern.advanced.services/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] p-1" aria-label="إنستغرام"><Instagram size={16} /></a>
        <a href="https://www.linkedin.com/company/mas-modern-advanced-services/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] p-1" aria-label="لينكدإن"><Linkedin size={16} /></a>
      </div>
    </div>
  </footer>
);

const ArShell: React.FC<{ enHref: string; children: React.ReactNode }> = ({ enHref, children }) => {
  useArabicDocument();
  return (
    <div dir="rtl" lang="ar" className="arabic min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-hidden">
      <ArHeader enHref={enHref} />
      <main className="container-custom relative z-10 pt-16 md:pt-24 pb-24">{children}</main>
      <ArFooter enHref={enHref} />
    </div>
  );
};

const H2: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <h2 id={id} className="font-display text-[30px] md:text-[44px] font-semibold leading-[1.25] mb-12 max-w-[760px]">{children}</h2>
);

const Faqs: React.FC<{ faqs: { q: string; a: string }[] }> = ({ faqs }) => (
  <section className="mt-24 md:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10" aria-labelledby="faq-h">
    <div className="lg:col-span-4">
      <Label>أسئلة شائعة</Label>
      <h2 id="faq-h" className="font-display text-[30px] md:text-[44px] font-semibold leading-[1.25]">الأسئلة الشائعة</h2>
    </div>
    <dl className="lg:col-span-8 border-t border-[var(--border-color)]">
      {faqs.map((f) => (
        <div key={f.q} className="py-8 border-b border-[var(--border-color)]">
          <dt className="text-[19px] md:text-[22px] font-semibold mb-3">{f.q}</dt>
          <dd className="text-[var(--text-secondary)] text-[16px] leading-loose max-w-[680px]">{f.a}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const CaseGrid: React.FC<{ slugs: string[] }> = ({ slugs }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {slugs.map((slug) => {
      const c = caseBySlug(slug)!;
      return (
        <a key={slug} href={`/${slug}`} hrefLang="en" className="group block">
          <div className="overflow-hidden border border-white/5 aspect-[4/3]">
            <img src={c.image.src} alt={c.image.alt} width={c.image.w} height={c.image.h} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <h3 className="text-2xl font-semibold mt-5 group-hover:text-[var(--accent-color)] transition-colors" lang="en" dir="ltr" style={{ textAlign: 'right' }}>{c.name}</h3>
          <p className="text-[var(--text-secondary)] text-[13px] mt-1">دراسة حالة (بالإنجليزية)</p>
        </a>
      );
    })}
  </div>
);

export const ArabicHome: React.FC = () => {
  const meta = AR_ROUTES[0];
  usePageMeta(meta.title, meta.description);
  const url = `${SITE}/ar`;
  return (
    <ArShell enHref="/">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: meta.title, description: meta.description, inLanguage: 'ar', about: { '@id': `${SITE}/#organization` }, isPartOf: { '@id': `${SITE}/#website` } },
            faqLd(AR_HOME.faqs),
          ],
        }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
        <div className="lg:col-span-7">
          <Label>MAS MENA · عمّان</Label>
          <h1 className="font-display text-[40px] md:text-[64px] font-semibold leading-[1.2] mb-8">{AR_HOME.h1}</h1>
          {AR_HOME.intro.map((p, i) => (
            <p key={i} className="text-[var(--text-secondary)] text-[16px] md:text-[18px] leading-loose max-w-[640px] mb-4">{p}</p>
          ))}
          <p className="text-[var(--text-secondary)] text-[15px] mt-6">الأسواق: {AR_HOME.markets.join('، ')}</p>
        </div>
        <div className="lg:col-span-5">
          <img src="images/show-case-poster.webp" alt="أعمال MAS MENA الإبداعية" width={1600} height={900} className="w-full h-auto border border-white/5" fetchPriority="high" />
        </div>
      </div>

      <section id="services" className="mt-24 md:mt-32 scroll-mt-10" aria-labelledby="services-h">
        <Label>خدماتنا</Label>
        <H2 id="services-h">خدمات التسويق التي نقدمها</H2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-[var(--border-color)]">
          {AR_SERVICES.map((s) => (
            <a key={s.slug} href={`/${s.slug}`} className="group p-8 md:p-10 border-e border-b border-[var(--border-color)] block">
              <h3 className="text-[22px] font-semibold mb-4 group-hover:text-[var(--accent-color)] transition-colors">{s.name}</h3>
              <p className="text-[var(--text-secondary)] text-[15px] leading-loose">{AR_ROUTES.find((r) => r.slug === s.slug)!.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-24 md:mt-32" aria-labelledby="why-h">
        <Label>لماذا MAS MENA</Label>
        <H2 id="why-h">لماذا تختارنا العلامات التجارية</H2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {AR_HOME.why.map((w) => (
            <div key={w.title} className="border-t border-[var(--border-color)] pt-6">
              <h3 className="text-[22px] font-semibold mb-3">{w.title}</h3>
              <p className="text-[var(--text-secondary)] text-[15px] leading-loose">{w.text}</p>
            </div>
          ))}
        </div>
        <p className="text-[var(--text-secondary)] text-[15px] mt-12">من عملائنا: <span lang="en">{AR_HOME.clients.join('، ')}</span></p>
      </section>

      <section id="pricing" className="mt-24 md:mt-32 scroll-mt-10" aria-labelledby="pricing-h">
        <Label>الأسعار</Label>
        <H2 id="pricing-h">باقات شهرية واضحة</H2>
        <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-s border-[var(--border-color)]">
          {AR_HOME.pricing.map((p) => (
            <div key={p.name} className="p-8 md:p-10 border-e border-b border-[var(--border-color)]">
              <h3 className="text-[22px] font-semibold">{p.name}</h3>
              <p className="text-[var(--accent-color)] text-[20px] font-semibold mt-2 mb-6">{p.price}</p>
              <ul className="space-y-3 text-[15px] text-[var(--text-secondary)]">
                {p.items.map((i) => <li key={i}>— {i}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-[var(--text-secondary)] text-[14px] mt-6">الأسعار بالدينار الأردني. أجور المؤثرين وجلسات التصوير الكبيرة وميزانيات الإعلانات تُحسب بشكل منفصل.</p>
      </section>

      <section className="mt-24 md:mt-32" aria-labelledby="work-h">
        <Label>أعمالنا</Label>
        <H2 id="work-h">مختارات من أعمالنا</H2>
        <CaseGrid slugs={CASE_STUDIES.map((c) => c.slug)} />
      </section>

      <Faqs faqs={AR_HOME.faqs} />
      <ArCta />
    </ArShell>
  );
};

export const ArabicServicePage: React.FC<{ service: ArService }> = ({ service: s }) => {
  const meta = AR_ROUTES.find((r) => r.slug === s.slug)!;
  usePageMeta(meta.title, meta.description);
  const url = `${SITE}/${s.slug}`;
  const image = arImage(s.en);
  const related = SERVICES.find((x) => x.slug === s.en)!.related;
  return (
    <ArShell enHref={`/${s.en}`}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              '@id': `${url}#service`,
              name: s.name,
              serviceType: s.name,
              description: meta.description,
              url,
              inLanguage: 'ar',
              provider: { '@id': `${SITE}/#organization` },
              areaServed: ['Jordan', 'Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'],
              availableLanguage: ['ar', 'en'],
              sameAs: `${SITE}/${s.en}`,
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: s.name,
                itemListElement: s.included.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.title, description: i.text } })),
              },
            },
            breadcrumbLd([
              { name: 'الرئيسية', url: `${SITE}/ar` },
              { name: s.name, url },
            ]),
            faqLd(s.faqs),
          ],
        }}
      />
      <Breadcrumb items={[{ name: 'الرئيسية', href: '/ar' }, { name: 'الخدمات', href: '/ar#services' }, { name: s.name }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
        <div className="lg:col-span-7">
          <Label>{s.name}</Label>
          <h1 className="font-display text-[40px] md:text-[64px] font-semibold leading-[1.2] mb-8">{s.h1}</h1>
          {s.intro.map((p, i) => (
            <p key={i} className="text-[var(--text-secondary)] text-[16px] md:text-[18px] leading-loose max-w-[640px] mb-4">{p}</p>
          ))}
        </div>
        <div className="lg:col-span-5">
          <img src={image.src} width={image.w} height={image.h} alt={`${s.name} — MAS MENA`} className="w-full h-auto border border-white/5" fetchPriority="high" />
        </div>
      </div>

      <section className="mt-24 md:mt-32" aria-labelledby="included-h">
        <Label>ماذا تشمل الخدمة</Label>
        <H2 id="included-h">ما يشمله عملنا في {s.name}</H2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-[var(--border-color)]">
          {s.included.map((it) => (
            <div key={it.title} className="p-8 md:p-10 border-e border-b border-[var(--border-color)]">
              <h3 className="text-[22px] font-semibold mb-4">{it.title}</h3>
              <p className="text-[var(--text-secondary)] text-[15px] leading-loose">{it.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 md:mt-32" aria-labelledby="process-h">
        <Label>طريقة العمل</Label>
        <H2 id="process-h">كيف يسير المشروع</H2>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {s.steps.map((st, i) => (
            <li key={st.title} className="border-t border-[var(--border-color)] pt-6">
              <span className="text-[var(--accent-color)] text-[14px] font-bold">({i + 1})</span>
              <h3 className="text-[22px] font-semibold mt-3 mb-3">{st.title}</h3>
              <p className="text-[var(--text-secondary)] text-[15px] leading-loose">{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 md:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10" aria-labelledby="for-h">
        <div className="lg:col-span-5">
          <Label>لمن هذه الخدمة</Label>
          <h2 id="for-h" className="font-display text-[30px] md:text-[44px] font-semibold leading-[1.25]">علامات نعمل معها</h2>
          <p className="text-[var(--text-secondary)] text-[16px] leading-loose mt-6 max-w-[420px]">نعمل مع علامات في الأردن والسعودية والإمارات وقطر والكويت والبحرين وعُمان، بالعربية والإنجليزية.</p>
        </div>
        <ul className="lg:col-span-7 border-t border-[var(--border-color)]">
          {s.forWho.map((w) => (
            <li key={w} className="py-5 border-b border-[var(--border-color)] text-[18px] md:text-[20px]">{w}</li>
          ))}
        </ul>
      </section>

      <section className="mt-24 md:mt-32" aria-labelledby="related-h">
        <Label>أعمال ذات صلة</Label>
        <H2 id="related-h">دراسات حالة</H2>
        <CaseGrid slugs={related} />
      </section>

      <Faqs faqs={s.faqs} />

      <section className="mt-24 md:mt-32" aria-labelledby="others-h">
        <Label>خدمات أخرى</Label>
        <ul className="border-t border-[var(--border-color)]">
          {AR_SERVICES.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug} className="border-b border-[var(--border-color)]">
              <a href={`/${x.slug}`} className="flex justify-between items-center py-5 text-[18px] md:text-[22px] font-semibold hover:text-[var(--accent-color)] transition-colors">
                {x.name} <ArrowUpRight size={18} className="-scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ArCta />
    </ArShell>
  );
};
