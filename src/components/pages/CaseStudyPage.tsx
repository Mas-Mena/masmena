import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, ROUTES, serviceBySlug, type CaseStudy } from '../../data/pages';
import { Breadcrumb, JsonLd, Label, PageCta, PageShell, Rich, SITE, breadcrumbLd, faqLd, usePageMeta } from './PageParts';

const CaseStudyPage: React.FC<{ study: CaseStudy }> = ({ study: c }) => {
  const meta = ROUTES.caseStudies.find((r) => r.slug === c.slug)!;
  usePageMeta(meta.title, meta.description);
  const url = `${SITE}/${c.slug}`;
  const others = CASE_STUDIES.filter((x) => x.slug !== c.slug);

  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              '@id': `${url}#article`,
              headline: c.h1,
              description: meta.description,
              url,
              image: `${SITE}/${c.image.src}`,
              author: { '@id': `${SITE}/#organization` },
              publisher: { '@id': `${SITE}/#organization` },
              about: { '@type': 'Organization', name: c.name },
              mainEntityOfPage: url,
            },
            breadcrumbLd([
              { name: 'Home', url: `${SITE}/` },
              { name: 'Work', url: `${SITE}/work` },
              { name: c.name, url },
            ]),
            ...(c.faqs?.length ? [faqLd(c.faqs)] : []),
          ],
        }}
      />

      <Breadcrumb items={[{ name: 'Home', href: '/' }, { name: 'Work', href: '/work' }, { name: c.name }]} />

      <div className="max-w-[900px]">
        <Label>Case study</Label>
        <h1 className="font-display text-[44px] md:text-[72px] font-medium leading-[1.02] tracking-tight mb-8">{c.h1}</h1>
        <p className="text-[var(--text-secondary)] text-[16px] md:text-[19px] leading-relaxed max-w-[680px]">{c.summary}</p>
      </div>

      <div className="mt-14 md:mt-20 border border-white/5 overflow-hidden">
        {c.video ? (
          <video src={c.video.src} poster={c.video.poster} controls playsInline preload="none" aria-label={c.video.label} className="w-full h-auto aspect-video bg-black object-cover" />
        ) : (
          <img src={c.image.src} alt={c.image.alt} width={c.image.w} height={c.image.h} className="w-full h-auto" fetchPriority="high" />
        )}
      </div>

      <div className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-4 space-y-8 text-[14px]">
          <div className="border-t border-[var(--border-color)] pt-5">
            <Label>Client</Label>
            <p className="text-[18px]">{c.name}</p>
          </div>
          <div className="border-t border-[var(--border-color)] pt-5">
            <Label>Sector</Label>
            <p className="text-[18px]">{c.sector}</p>
          </div>
          <div className="border-t border-[var(--border-color)] pt-5">
            <Label>Services</Label>
            <ul className="space-y-2">
              {c.services.map((s) => {
                const sv = serviceBySlug(s)!;
                return <li key={s}><a href={`/${s}`} className="text-[16px] hover:text-[var(--accent-color)] transition-colors">{sv.name}</a></li>;
              })}
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <section aria-labelledby="brief-h">
            <h2 id="brief-h" className="font-display text-[32px] md:text-[44px] font-medium tracking-tight mb-6">The brief</h2>
            {c.brief.map((p, i) => <p key={i} className="text-[var(--text-secondary)] text-[16px] leading-relaxed mb-4 max-w-[640px]">{p}</p>)}
          </section>

          {c.approach && (
            <section className="mt-16" aria-labelledby="approach-h">
              <h2 id="approach-h" className="font-display text-[32px] md:text-[44px] font-medium tracking-tight mb-6">How we approached it</h2>
              {c.approach.map((p, i) => (
                <p key={i} className="text-[var(--text-secondary)] text-[16px] leading-relaxed mb-4 max-w-[640px]"><Rich text={p} /></p>
              ))}
            </section>
          )}

          <section className="mt-16" aria-labelledby="work-h">
            <h2 id="work-h" className="font-display text-[32px] md:text-[44px] font-medium tracking-tight mb-8">What we did</h2>
            <ul className="border-t border-[var(--border-color)]">
              {c.work.map((w) => (
                <li key={w.title} className="py-6 border-b border-[var(--border-color)] grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 md:gap-8">
                  <h3 className="text-[20px] font-medium tracking-tight">{w.title}</h3>
                  <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed">{w.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {c.deliverables && (
            <section className="mt-16" aria-labelledby="deliv-h">
              <h2 id="deliv-h" className="font-display text-[28px] md:text-[36px] font-medium tracking-tight mb-6">What we delivered</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 border-t border-[var(--border-color)]">
                {c.deliverables.map((d) => (
                  <li key={d} className="py-4 border-b border-[var(--border-color)] text-[15px] leading-relaxed">{d}</li>
                ))}
              </ul>
            </section>
          )}

          {c.results && c.results.length > 0 && (
            <section className="mt-16" aria-labelledby="results-h">
              <h2 id="results-h" className="font-display text-[28px] md:text-[36px] font-medium tracking-tight mb-6">Results</h2>
              <dl className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {c.results.map((r) => (
                  <div key={r.label} className="border-t border-[var(--border-color)] pt-4 flex flex-col-reverse">
                    <dt className="text-[var(--text-secondary)] text-[13px] mt-2 ">{r.label}</dt>
                    <dd className="font-display text-[36px] md:text-[44px] font-medium tracking-tight">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <figure className="mt-16 border-l-2 border-[var(--accent-color)] pl-6 md:pl-10">
            <blockquote className="font-display text-[24px] md:text-[34px] leading-[1.25] tracking-tight">“{c.quote}”</blockquote>
            <figcaption className="mt-6 text-[11px] uppercase tracking-[0.3em] font-bold text-[var(--text-secondary)]">{c.name}</figcaption>
          </figure>

          {c.lessons && (
            <section className="mt-16" aria-labelledby="lessons-h">
              <h2 id="lessons-h" className="font-display text-[28px] md:text-[36px] font-medium tracking-tight mb-6">What other brands can take from this</h2>
              <ul className="border-t border-[var(--border-color)]">
                {c.lessons.map((l) => (
                  <li key={l} className="py-4 border-b border-[var(--border-color)] text-[var(--text-secondary)] text-[15px] leading-relaxed">{l}</li>
                ))}
              </ul>
            </section>
          )}

          {c.faqs && (
            <section className="mt-16" aria-labelledby="cfaq-h">
              <h2 id="cfaq-h" className="font-display text-[28px] md:text-[36px] font-medium tracking-tight mb-6">Questions about this project</h2>
              <dl className="border-t border-[var(--border-color)]">
                {c.faqs.map((f) => (
                  <div key={f.q} className="py-6 border-b border-[var(--border-color)]">
                    <dt className="text-[18px] font-medium tracking-tight mb-2">{f.q}</dt>
                    <dd className="text-[var(--text-secondary)] text-[15px] leading-relaxed max-w-[640px]">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>

      {(c.video || c.gallery.length > 0) && (
        <div className={`mt-20 md:mt-28 grid grid-cols-1 gap-8 ${(c.video ? 1 : 0) + c.gallery.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {(c.video ? [c.image, ...c.gallery] : c.gallery).map((g) => (
            <img key={g.src} src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" className="w-full h-auto border border-white/5" />
          ))}
        </div>
      )}

      <section className="mt-24 md:mt-32" aria-labelledby="more-h">
        <Label>More work</Label>
        <h2 id="more-h" className="font-display text-[32px] md:text-[48px] font-medium tracking-tight mb-10">Other case studies</h2>
        <ul className="border-t border-[var(--border-color)]">
          {others.map((o) => (
            <li key={o.slug} className="border-b border-[var(--border-color)]">
              <a href={`/${o.slug}`} className="group flex justify-between items-center gap-6 py-6 hover:pl-4 transition-all duration-300">
                <span className="text-[22px] md:text-[30px] tracking-tight">{o.name}</span>
                <span className="hidden md:block text-[var(--text-secondary)] text-[13px] ml-auto">{o.sector}</span>
                <ArrowUpRight size={20} className="text-white/40 group-hover:text-white transition-colors" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <PageCta title="Want results like this for your brand?" />
    </PageShell>
  );
};

export default CaseStudyPage;
