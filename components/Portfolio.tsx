'use client';

import { useEffect, useRef, useState } from 'react';

interface PortfolioItem {
  t: string;
  m: string;
  cat: string;
  cls: string;
  ph: string;
}

const items: PortfolioItem[] = [
  { t: 'The First Look', m: 'Wedding · The Greenhouse', cat: 'wedding', cls: 'big', ph: 'warm' },
  { t: 'Last Call', m: 'Bar Session · Lowlife', cat: 'bar', cls: '', ph: 'cool' },
  { t: 'Confetti', m: 'Wedding · Riverside', cat: 'wedding', cls: '', ph: 'warm' },
  { t: 'The Toast', m: 'Event · The Maple Room', cat: 'event', cls: 'tall', ph: 'warm' },
  { t: 'Neon & Smoke', m: 'Bar · The Gilded Owl', cat: 'bar', cls: 'wide', ph: 'cool' },
  { t: 'Her Side', m: 'Portrait · Studio', cat: 'portrait', cls: '', ph: 'warm' },
  { t: 'The Dancefloor', m: 'Wedding · Old Town Hall', cat: 'wedding', cls: '', ph: 'cool' },
  { t: 'Golden Hour', m: 'Event · Rooftop', cat: 'event', cls: 'tall', ph: 'warm' },
  { t: 'Two of Them', m: 'Portrait · On location', cat: 'portrait', cls: '', ph: 'warm' },
  { t: 'After Hours', m: 'Bar · Marble', cat: 'bar', cls: 'wide', ph: 'cool' },
  { t: 'The Vows', m: 'Wedding · The Chapel', cat: 'wedding', cls: '', ph: 'warm' },
  { t: 'Crowd Work', m: 'Event · Warehouse 9', cat: 'event', cls: '', ph: 'cool' },
];

const filters = ['all', 'wedding', 'event', 'bar', 'portrait'];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((r) =>
              r.classList.add('visible')
            );
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Prevent body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightboxItem ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxItem]);

  const visible = (item: PortfolioItem) =>
    activeFilter === 'all' || item.cat === activeFilter;

  return (
    <section ref={sectionRef} id="portfolio">
      <div className="portfolio">
        <span className="section-label reveal">The Work</span>
        <h2 className="portfolio-heading reveal">The Lens</h2>

        <div className="portfolio-filters reveal reveal-delay-1">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn${activeFilter === f ? ' active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {items.map((item, i) => {
            const isHidden = !visible(item);
            const classes = [
              'portfolio-item',
              item.cls,
              isHidden ? 'hidden' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div
                key={i}
                className={classes}
                data-cursor="View"
                onClick={() => setLightboxItem(item)}
                role="button"
                tabIndex={0}
                aria-label={`View ${item.t}`}
                onKeyDown={(e) => e.key === 'Enter' && setLightboxItem(item)}
              >
                <div className={`portfolio-item-bg ${item.ph}`} />
                <div className="portfolio-item-overlay" />
                <div className="portfolio-item-info">
                  <div className="portfolio-item-title">{item.t}</div>
                  <div className="portfolio-item-meta">{item.m}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <div
        className={`lightbox${lightboxItem ? ' open' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) setLightboxItem(null);
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Photo lightbox"
      >
        {lightboxItem && (
          <div className="lightbox-inner">
            <div className={`lightbox-img-placeholder ${lightboxItem.ph}`}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  color: 'rgba(243,236,224,0.3)',
                  textTransform: 'uppercase',
                }}
              >
                {lightboxItem.t}
              </span>
            </div>
            <div className="lightbox-info">
              <div>
                <div className="lightbox-title">{lightboxItem.t}</div>
                <div className="lightbox-meta">{lightboxItem.m}</div>
              </div>
              <button
                className="lightbox-close"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
