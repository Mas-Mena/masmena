import React, { useEffect, useRef } from 'react';

const BookingForm: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Calendly only when the booking section is close to the screen,
    // so its scripts don't slow down the first load of the page.
    const el = containerRef.current;
    if (!el) return;
    let started = false;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) start();
    }, { rootMargin: '800px 0px' });
    function start() {
      if (started) return;
      started = true;
      observer.disconnect();
      loadCalendly();
    }
    observer.observe(el);
    // A link to #contact jumps straight there; start right away in that case.
    if (window.location.hash === '#contact') start();
    return () => observer.disconnect();
  }, []);

  const loadCalendly = () => {
    if (!document.getElementById('calendly-widget-css')) {
      const link = document.createElement('link');
      link.id = 'calendly-widget-css';
      link.rel = 'stylesheet';
      link.href = 'https://assets.calendly.com/assets/external/widget.css';
      document.head.appendChild(link);
    }
    const initWidget = () => {
      const calendly = (window as any).Calendly;
      if (calendly && containerRef.current) {
        containerRef.current.innerHTML = '';
        calendly.initInlineWidget({
          url: 'https://calendly.com/masmena-info/30min?background_color=000000&text_color=ffffff',
          parentElement: containerRef.current,
        });
      }
    };

    let script = document.getElementById('calendly-widget-script') as HTMLScriptElement | null;
    
    if (!script) {
      script = document.createElement('script');
      script.id = 'calendly-widget-script';
      script.type = 'text/javascript';
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
      
      script.onload = () => {
        initWidget();
      };
    } else {
      if ((window as any).Calendly) {
        initWidget();
      } else {
        const oldOnload = script.onload;
        script.onload = (e) => {
          if (oldOnload) (oldOnload as any)(e);
          initWidget();
        };
      }
    }
  };

  return (
    <div className="w-full max-w-[1060px] bg-[var(--bg-primary)] border border-[var(--border-color)] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] flex flex-col transition-colors duration-700">
      {/* Container where Calendly will dynamically render the iframe */}
      <div 
        ref={containerRef}
        className="w-full" 
        style={{ minWidth: '320px', height: '700px' }}
      />
    </div>
  );
};

export default BookingForm;
