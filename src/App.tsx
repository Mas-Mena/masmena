import { Suspense, lazy, useState, useEffect } from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import EditorialNavbar from './components/layout/EditorialNavbar';
import EditorialHero from './components/sections/EditorialHero';
import CustomCursor from './components/ui/CustomCursor';
import GlobalGridLines from './components/ui/GlobalGridLines';
import { SiteFooter } from './components/pages/PageParts';
import { serviceBySlug, caseBySlug, ROUTES } from './data/pages';
import { articleBySlug } from './data/articles';

// Lazy-load below-fold sections — each becomes its own JS chunk
const EditorialClients     = lazy(() => import('./components/sections/EditorialClients'));
const EditorialWhyUs        = lazy(() => import('./components/sections/EditorialWhyUs'));
const EditorialWorkflow     = lazy(() => import('./components/sections/EditorialWorkflow'));
const EditorialAbout        = lazy(() => import('./components/sections/EditorialAbout'));
const EditorialTestimonials = lazy(() => import('./components/sections/EditorialTestimonials'));
const EditorialAwards       = lazy(() => import('./components/sections/EditorialAwards'));
const EditorialTools        = lazy(() => import('./components/sections/EditorialTools'));
const EditorialPricing      = lazy(() => import('./components/sections/EditorialPricing'));
const EditorialFAQ          = lazy(() => import('./components/sections/EditorialFAQ'));
const EditorialContact      = lazy(() => import('./components/sections/EditorialContact'));
const EditorialWorkPage     = lazy(() => import('./components/sections/EditorialWorkPage'));
const ServicePage           = lazy(() => import('./components/pages/ServicePage'));
const CaseStudyPage         = lazy(() => import('./components/pages/CaseStudyPage'));
const ServicesHub           = lazy(() => import('./components/pages/ServicesHub'));
const ArticlePage           = lazy(() => import('./components/pages/ArticlePage'));
const InsightsHub           = lazy(() => import('./components/pages/InsightsHub'));
const ArabicRoute           = lazy(() => import('./components/pages/ArabicRoute'));

// Minimal invisible placeholder while lazy chunks load
const SectionFallback = () => (
  <div className="w-full border-t border-[var(--border-color)]" style={{ minHeight: '1px' }} />
);

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      setCurrentHash(window.location.hash);
      
      // Scroll to top when switching view
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const slug = currentPath.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
  const isWorkPage = slug === 'work' || currentHash === '#work';
  const service = serviceBySlug(slug);
  const study = caseBySlug(slug);
  const isServicesHub = slug === 'services';
  const article = articleBySlug(slug);
  const isInsights = slug === 'insights';
  const isArabic = ROUTES.ar.some((r) => r.slug === slug);

  return (
    <SmoothScroll>
      <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[var(--text-primary)] selection:text-[var(--bg-primary)] min-h-screen relative transition-colors duration-700">
        <CustomCursor />
        <GlobalGridLines />
        
        {isArabic ? (
          <Suspense fallback={<SectionFallback />}>
            <ArabicRoute slug={slug} />
          </Suspense>
        ) : service ? (
          <Suspense fallback={<SectionFallback />}>
            <ServicePage service={service} />
          </Suspense>
        ) : study ? (
          <Suspense fallback={<SectionFallback />}>
            <CaseStudyPage study={study} />
          </Suspense>
        ) : article ? (
          <Suspense fallback={<SectionFallback />}>
            <ArticlePage article={article} />
          </Suspense>
        ) : isInsights ? (
          <Suspense fallback={<SectionFallback />}>
            <InsightsHub />
          </Suspense>
        ) : isServicesHub ? (
          <Suspense fallback={<SectionFallback />}>
            <ServicesHub />
          </Suspense>
        ) : isWorkPage ? (
          <Suspense fallback={<SectionFallback />}>
            <EditorialWorkPage />
          </Suspense>
        ) : (
          <>
            <EditorialNavbar />
            <main>
              {/* 1. HERO SECTION — eager, visible immediately */}
              <EditorialHero />

              {/* 1.5 PARTNERS MARQUEE SLIDER */}
              <Suspense fallback={<SectionFallback />}>
                <EditorialClients />
              </Suspense>

              {/* Below-fold sections — lazy loaded on first render */}
              <Suspense fallback={<SectionFallback />}>
                <EditorialWhyUs />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <EditorialWorkflow />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <EditorialAbout />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <EditorialTestimonials />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <EditorialAwards />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <EditorialTools />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <EditorialPricing />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <EditorialFAQ />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <EditorialContact />
              </Suspense>
            </main>

            <SiteFooter />
          </>
        )}
      </div>
    </SmoothScroll>
  );
}

export default App;
