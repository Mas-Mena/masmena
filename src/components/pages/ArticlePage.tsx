import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTICLES, ARTICLE_ROUTES, articleBySlug, type Article, type Block } from '../../data/articles';
import { serviceBySlug } from '../../data/pages';
import { Breadcrumb, JsonLd, Label, PageCta, PageShell, SITE, breadcrumbLd, faqLd, usePageMeta, Rich } from './PageParts';

const fmt = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const BlockView: React.FC<{ b: Block }> = ({ b }) => {
  if ('p' in b) return <p className="text-[var(--text-secondary)] text-[16px] md:text-[17px] leading-[1.75] mb-6"><Rich text={b.p} /></p>;
  if ('ul' in b)
    return (
      <ul className="mb-8 space-y-3">
        {b.ul.map((li) => (
          <li key={li} className="relative pl-6 text-[var(--text-secondary)] text-[16px] leading-[1.7] before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2 before:h-[1px] before:bg-[var(--accent-color)]">{li}</li>
        ))}
      </ul>
    );
  if ('ol' in b)
    return (
      <ol className="mb-8 space-y-4 [counter-reset:item]">
        {b.ol.map((li) => (
          <li key={li} className="relative pl-10 text-[var(--text-secondary)] text-[16px] leading-[1.7] [counter-increment:item] before:content-[counter(item,decimal-leading-zero)] before:absolute before:left-0 before:top-[0.15em] before:text-[var(--accent-color)] before:text-[12px] before:font-bold before:tracking-[0.1em]">{li}</li>
        ))}
      </ol>
    );
  return (
    <div className="mb-8 overflow-x-auto border border-[var(--border-color)]">
      <table className="w-full text-left text-[14px] md:text-[15px]">
        <thead>
          <tr className="border-b border-[var(--border-color)]">
            {b.table.head.map((h) => <th key={h} scope="col" className="px-4 md:px-5 py-4 text-[11px] uppercase tracking-[0.2em] font-bold text-[var(--text-secondary)]">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {b.table.rows.map((r, i) => (
            <tr key={i} className="border-b border-[var(--border-color)] last:border-0 align-top">
              {r.map((c, j) => <td key={j} className={`px-4 md:px-5 py-4 leading-relaxed ${j === 0 ? 'font-medium text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/** A related item may be a service page or another article. */
const relatedItem = (slug: string) => {
  const s = serviceBySlug(slug);
  if (s) return { href: `/${slug}`, title: s.name, kind: 'Service' };
  const a = articleBySlug(slug);
  if (a) return { href: `/${slug}`, title: a.h1, kind: 'Guide' };
  return null;
};

const ArticlePage: React.FC<{ article: Article }> = ({ article: a }) => {
  const meta = ARTICLE_ROUTES.find((r) => r.slug === a.slug)!;
  usePageMeta(meta.title, meta.description);
  const url = `${SITE}/${a.slug}`;
  const more = ARTICLES.filter((x) => x.slug !== a.slug && !a.related.includes(x.slug)).slice(0, 3);

  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              '@id': `${url}#article`,
              headline: a.h1,
              description: meta.description,
              abstract: a.dek,
              url,
              mainEntityOfPage: url,
              image: `${SITE}/${a.image.src}`,
              datePublished: a.published,
              dateModified: a.updated,
              inLanguage: 'en',
              author: { '@id': `${SITE}/#organization` },
              publisher: { '@id': `${SITE}/#organization` },
              isPartOf: { '@id': `${SITE}/insights#webpage` },
              ...(a.sources.length ? { citation: a.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) } : {}),
            },
            breadcrumbLd([
              { name: 'Home', url: `${SITE}/` },
              { name: 'Insights', url: `${SITE}/insights` },
              { name: meta.name, url },
            ]),
            faqLd(a.faqs),
          ],
        }}
      />

      <Breadcrumb items={[{ name: 'Home', href: '/' }, { name: 'Insights', href: '/insights' }, { name: 'Guide' }]} />

      <article className="max-w-[820px]">
        <header>
          <Label>Guide · {a.readMinutes} min read</Label>
          <h1 className="font-display text-[38px] md:text-[60px] font-medium leading-[1.05] tracking-tight mb-8">{a.h1}</h1>
          <p className="text-[var(--text-primary)] text-[17px] md:text-[20px] leading-[1.65] border-l-2 border-[var(--accent-color)] pl-5 md:pl-7">{a.dek}</p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.25em] text-[var(--text-secondary)]">
            By the MAS MENA team, Amman · Updated <time dateTime={a.updated}>{fmt(a.updated)}</time>
          </p>
        </header>

        <img src={a.image.src} alt={a.image.alt} width={a.image.w} height={a.image.h} className="w-full h-auto my-12 md:my-16 border border-white/5" fetchPriority="high" />

        {a.sections.map((s) => (
          <section key={s.h2} className="mb-12">
            <h2 className="font-display text-[28px] md:text-[38px] font-medium tracking-tight mb-6">{s.h2}</h2>
            {s.blocks.map((b, i) => <BlockView key={i} b={b} />)}
          </section>
        ))}

        <section className="mt-16 border-t border-[var(--border-color)] pt-12" aria-labelledby="faq-h">
          <h2 id="faq-h" className="font-display text-[28px] md:text-[38px] font-medium tracking-tight mb-6">Frequently asked questions</h2>
          <dl>
            {a.faqs.map((f) => (
              <div key={f.q} className="py-6 border-b border-[var(--border-color)]">
                <dt className="text-[18px] md:text-[20px] font-medium tracking-tight mb-2">{f.q}</dt>
                <dd className="text-[var(--text-secondary)] text-[15px] md:text-[16px] leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {a.sources.length > 0 && (
          <section className="mt-12" aria-labelledby="sources-h">
            <h2 id="sources-h" className="!text-[11px] !font-sans uppercase tracking-[0.3em] font-bold text-[var(--text-secondary)] mb-5">Sources</h2>
            <ol className="space-y-2 text-[14px]">
              {a.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-4 decoration-[var(--border-color)] hover:text-[var(--accent-color)] transition-colors">{s.title}</a></li>
              ))}
            </ol>
          </section>
        )}
      </article>

      <section className="mt-24 md:mt-32" aria-labelledby="related-h">
        <Label>Keep reading</Label>
        <h2 id="related-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight mb-10">Related</h2>
        <ul className="border-t border-[var(--border-color)]">
          {[...a.related.map(relatedItem).filter(Boolean), ...more.map((m) => ({ href: `/${m.slug}`, title: m.h1, kind: 'Guide' }))].map((r) => (
            <li key={r!.href} className="border-b border-[var(--border-color)]">
              <a href={r!.href} className="group flex justify-between items-center gap-6 py-6 hover:pl-4 transition-all duration-300">
                <span className="text-[18px] md:text-[24px] tracking-tight">{r!.title}</span>
                <span className="hidden md:block text-[var(--text-secondary)] text-[11px] uppercase tracking-[0.25em] ml-auto">{r!.kind}</span>
                <ArrowUpRight size={20} className="text-white/40 group-hover:text-white transition-colors flex-shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <PageCta />
    </PageShell>
  );
};

export default ArticlePage;
