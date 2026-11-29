import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { ROUTES } from '../../data/pages';
import { Breadcrumb, JsonLd, Label, PageCta, PageShell, SITE, breadcrumbLd, usePageMeta } from './PageParts';

const InsightsHub: React.FC = () => {
  const { title, description } = ROUTES.insights;
  usePageMeta(title, description);

  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': `${SITE}/insights#webpage`,
              url: `${SITE}/insights`,
              name: title,
              description,
              publisher: { '@id': `${SITE}/#organization` },
              hasPart: ARTICLES.map((a) => ({ '@type': 'Article', headline: a.h1, url: `${SITE}/${a.slug}`, datePublished: a.published })),
            },
            breadcrumbLd([
              { name: 'Home', url: `${SITE}/` },
              { name: 'Insights', url: `${SITE}/insights` },
            ]),
          ],
        }}
      />

      <Breadcrumb items={[{ name: 'Home', href: '/' }, { name: 'Insights' }]} />

      <div className="max-w-[880px]">
        <Label>Insights</Label>
        <h1 className="font-display text-[44px] md:text-[72px] font-medium leading-[1.02] tracking-tight mb-8">Marketing guides for Jordan and the GCC</h1>
        <p className="text-[var(--text-secondary)] text-[16px] md:text-[18px] leading-relaxed max-w-[640px]">
          Straight answers from the MAS MENA team in Amman on costs, platforms, influencer rules, AI search, Ramadan campaigns and launching products in the region.
        </p>
      </div>

      <ul className="mt-16 md:mt-24 border-t border-[var(--border-color)]">
        {ARTICLES.map((a) => (
          <li key={a.slug} className="border-b border-[var(--border-color)]">
            <a href={`/${a.slug}`} className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-10 items-start">
              <div className="md:col-span-3 overflow-hidden border border-white/5 aspect-[4/3]">
                <img src={a.image.src} alt={a.image.alt} width={a.image.w} height={a.image.h} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="md:col-span-8">
                <span className="text-[var(--text-secondary)] text-[11px] uppercase tracking-[0.25em]">{a.readMinutes} min read</span>
                <h2 className="font-display text-[26px] md:text-[36px] font-medium tracking-tight mt-2 mb-4 group-hover:text-[var(--accent-color)] transition-colors">{a.h1}</h2>
                <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed line-clamp-3">{a.dek}</p>
              </div>
              <ArrowUpRight size={22} className="hidden md:block md:col-span-1 justify-self-end text-white/40 group-hover:text-white transition-colors" />
            </a>
          </li>
        ))}
      </ul>

      <PageCta />
    </PageShell>
  );
};

export default InsightsHub;
