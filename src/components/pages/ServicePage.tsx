import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ROUTES, SERVICES, caseBySlug, type ServicePage as Service } from '../../data/pages';
import { ARTICLES } from '../../data/articles';
import { Breadcrumb, JsonLd, Label, PageCta, PageShell, SITE, breadcrumbLd, faqLd, usePageMeta, Rich } from './PageParts';

const ServicePage: React.FC<{ service: Service }> = ({ service: s }) => {
  const meta = ROUTES.services.find((r) => r.slug === s.slug)!;
  usePageMeta(meta.title, meta.description);
  const url = `${SITE}/${s.slug}`;
  const others = SERVICES.filter((x) => x.slug !== s.slug);

  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              '@id': `${url}#service`,
              name: meta.name,
              serviceType: meta.name,
              description: meta.description,
              url,
              provider: { '@id': `${SITE}/#organization` },
              areaServed: ['Jordan', 'Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'],
              availableLanguage: ['ar', 'en'],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: meta.name,
                itemListElement: s.included.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.title, description: i.text } })),
              },
            },
            breadcrumbLd([
              { name: 'Home', url: `${SITE}/` },
              { name: 'Services', url: `${SITE}/services` },
              { name: meta.name, url },
            ]),
            faqLd(s.faqs),
          ],
        }}
      />

      <Breadcrumb items={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: meta.name }]} />

      {/* Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
        <div className="lg:col-span-7">
          <Label>{meta.name}</Label>
          <h1 className="font-display text-[44px] md:text-[72px] font-medium leading-[1.02] tracking-tight mb-8">{s.h1}</h1>
          {s.intro.map((p, i) => (
            <p key={i} className="text-[var(--text-secondary)] text-[15px] md:text-[17px] leading-relaxed max-w-[620px] mb-4">{p}</p>
          ))}
        </div>
        <div className="lg:col-span-5">
          <img src={s.image.src} alt={s.image.alt} width={s.image.w} height={s.image.h} className="w-full h-auto border border-white/5" fetchPriority="high" />
        </div>
      </div>

      {/* Longer sections */}
      {s.details?.map((d, i) => (
        <section key={d.h2} className="mt-24 md:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10" aria-labelledby={`detail-${i}`}>
          <h2 id={`detail-${i}`} className="lg:col-span-5 font-display text-[30px] md:text-[42px] font-medium tracking-tight leading-[1.1]">{d.h2}</h2>
          <div className="lg:col-span-7">
            {d.body.map((b, j) => (
              <p key={j} className="text-[var(--text-secondary)] text-[16px] md:text-[17px] leading-[1.75] mb-6 max-w-[680px]"><Rich text={b} /></p>
            ))}
            {d.list && (
              <ul className="border-t border-[var(--border-color)] max-w-[680px]">
                {d.list.map((l) => (
                  <li key={l} className="py-4 border-b border-[var(--border-color)] text-[15px] leading-relaxed"><Rich text={l} /></li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {/* What's included */}
      <section className="mt-24 md:mt-32" aria-labelledby="included-h">
        <Label>What’s included</Label>
        <h2 id="included-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight mb-12 max-w-[760px]">What our {meta.name.toLowerCase()} work covers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border-color)]">
          {s.included.map((it) => (
            <div key={it.title} className="p-8 md:p-10 border-r border-b border-[var(--border-color)]">
              <h3 className="text-2xl font-medium tracking-tight mb-4">{it.title}</h3>
              <p className="text-[var(--text-secondary)] text-[14px] leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mt-24 md:mt-32" aria-labelledby="process-h">
        <Label>How we work</Label>
        <h2 id="process-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight mb-12">How a project runs</h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {s.steps.map((st, i) => (
            <li key={st.title} className="border-t border-[var(--border-color)] pt-6">
              <span className="text-[var(--accent-color)] text-[12px] font-bold tracking-[0.2em]">({String(i + 1).padStart(2, '0')})</span>
              <h3 className="text-2xl font-medium tracking-tight mt-3 mb-3">{st.title}</h3>
              <p className="text-[var(--text-secondary)] text-[14px] leading-relaxed">{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Who it's for */}
      <section className="mt-24 md:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10" aria-labelledby="for-h">
        <div className="lg:col-span-5">
          <Label>Who it’s for</Label>
          <h2 id="for-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight">Brands we do this for</h2>
          <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed mt-6 max-w-[420px]">
            We work with brands in Jordan, Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Oman, in Arabic and English.
          </p>
        </div>
        <ul className="lg:col-span-7 border-t border-[var(--border-color)]">
          {s.forWho.map((w) => (
            <li key={w} className="py-5 border-b border-[var(--border-color)] text-[17px] md:text-[20px] tracking-tight">{w}</li>
          ))}
        </ul>
      </section>

      {/* Related work */}
      <section className="mt-24 md:mt-32" aria-labelledby="related-h">
        <Label>Related work</Label>
        <h2 id="related-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight mb-12">Case studies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {s.related.map((slug) => {
            const c = caseBySlug(slug)!;
            return (
              <a key={slug} href={`/${slug}`} className="group block">
                <div className="overflow-hidden border border-white/5 aspect-[4/3]">
                  <img src={c.image.src} alt={c.image.alt} width={c.image.w} height={c.image.h} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex justify-between items-start gap-4 mt-5">
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight group-hover:text-[var(--accent-color)] transition-colors">{c.name}</h3>
                    <p className="text-[var(--text-secondary)] text-[13px] mt-1">{c.sector}</p>
                  </div>
                  <ArrowUpRight size={18} className="text-white/40 group-hover:text-white transition-colors flex-shrink-0 mt-1" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-24 md:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10" aria-labelledby="faq-h">
        <div className="lg:col-span-4">
          <Label>FAQ</Label>
          <h2 id="faq-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight">Questions about {meta.name.toLowerCase()}</h2>
        </div>
        <dl className="lg:col-span-8 border-t border-[var(--border-color)]">
          {s.faqs.map((f) => (
            <div key={f.q} className="py-8 border-b border-[var(--border-color)]">
              <dt className="text-[19px] md:text-[22px] font-medium tracking-tight mb-3">{f.q}</dt>
              <dd className="text-[var(--text-secondary)] text-[15px] leading-relaxed max-w-[680px]">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Guides that link to this service */}
      {ARTICLES.some((a) => a.related.includes(s.slug)) && (
        <section className="mt-24 md:mt-32" aria-labelledby="guides-h">
          <Label>Guides</Label>
          <h2 id="guides-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight mb-10">Read more about {meta.name.toLowerCase()}</h2>
          <ul className="border-t border-[var(--border-color)]">
            {ARTICLES.filter((a) => a.related.includes(s.slug)).map((a) => (
              <li key={a.slug} className="border-b border-[var(--border-color)]">
                <a href={`/${a.slug}`} className="group flex justify-between items-center gap-6 py-6 hover:pl-4 transition-all duration-300">
                  <span className="text-[18px] md:text-[24px] tracking-tight">{a.h1}</span>
                  <ArrowUpRight size={20} className="text-white/40 group-hover:text-white transition-colors flex-shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Other services */}
      <section className="mt-24 md:mt-32" aria-labelledby="other-h">
        <Label>More from MAS MENA</Label>
        <h2 id="other-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight mb-10">Other services</h2>
        <ul className="border-t border-[var(--border-color)]">
          {others.map((o) => (
            <li key={o.slug} className="border-b border-[var(--border-color)]">
              <a href={`/${o.slug}`} className="group flex justify-between items-center py-6 text-[22px] md:text-[30px] tracking-tight hover:pl-4 transition-all duration-300">
                {o.name}
                <ArrowUpRight size={20} className="text-white/40 group-hover:text-white transition-colors" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <PageCta title={`Talk to us about ${meta.name.toLowerCase()}`} />
    </PageShell>
  );
};

export default ServicePage;
