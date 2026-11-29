import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, ROUTES, SERVICES } from '../../data/pages';
import { Breadcrumb, JsonLd, Label, PageCta, PageShell, SITE, breadcrumbLd, usePageMeta } from './PageParts';

const ServicesHub: React.FC = () => {
  const { title, description } = ROUTES.hub;
  usePageMeta(title, description);

  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': `${SITE}/services#webpage`,
              url: `${SITE}/services`,
              name: title,
              description,
              about: { '@id': `${SITE}/#organization` },
              hasPart: SERVICES.map((s) => ({ '@type': 'WebPage', name: s.name, url: `${SITE}/${s.slug}` })),
            },
            breadcrumbLd([
              { name: 'Home', url: `${SITE}/` },
              { name: 'Services', url: `${SITE}/services` },
            ]),
          ],
        }}
      />

      <Breadcrumb items={[{ name: 'Home', href: '/' }, { name: 'Services' }]} />

      <div className="max-w-[880px]">
        <Label>Services</Label>
        <h1 className="font-display text-[44px] md:text-[72px] font-medium leading-[1.02] tracking-tight mb-8">Marketing services in Amman, Jordan and the GCC</h1>
        <p className="text-[var(--text-secondary)] text-[16px] md:text-[18px] leading-relaxed max-w-[640px]">
          MAS MENA is a full-service marketing agency in Amman. One team plans, produces and reports on campaigns for brands in Jordan and the GCC, in Arabic and English. Hire us for one service, or run several together under a monthly plan.
        </p>
      </div>

      <ul className="mt-16 md:mt-24 border-t border-[var(--border-color)]">
        {SERVICES.map((s, i) => (
          <li key={s.slug} className="border-b border-[var(--border-color)]">
            <a href={`/${s.slug}`} className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-10 md:py-12 items-center">
              <span className="md:col-span-1 text-[var(--accent-color)] text-[12px] font-bold tracking-[0.2em]">({String(i + 1).padStart(2, '0')})</span>
              <div className="md:col-span-5">
                <h2 className="font-display text-[30px] md:text-[44px] font-medium tracking-tight group-hover:text-[var(--accent-color)] transition-colors">{s.name}</h2>
              </div>
              <p className="md:col-span-5 text-[var(--text-secondary)] text-[15px] leading-relaxed">{s.intro[0]}</p>
              <ArrowUpRight size={22} className="md:col-span-1 justify-self-end text-white/40 group-hover:text-white transition-colors" />
            </a>
          </li>
        ))}
      </ul>

      <section className="mt-24 md:mt-32" aria-labelledby="cases-h">
        <Label>Proof</Label>
        <h2 id="cases-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight mb-12">Case studies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {CASE_STUDIES.map((c) => (
            <a key={c.slug} href={`/${c.slug}`} className="group block">
              <div className="overflow-hidden border border-white/5 aspect-video">
                <img src={c.image.src} alt={c.image.alt} width={c.image.w} height={c.image.h} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <h3 className="text-2xl font-medium tracking-tight mt-5 group-hover:text-[var(--accent-color)] transition-colors">{c.name}</h3>
              <p className="text-[var(--text-secondary)] text-[14px] mt-2 max-w-[520px]">{c.summary}</p>
            </a>
          ))}
        </div>
      </section>

      <PageCta />
    </PageShell>
  );
};

export default ServicesHub;
