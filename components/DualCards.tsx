'use client';

import { useEffect, useRef } from 'react';

export default function DualCards() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((r) => {
              r.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef}>
      <div className="dual-cards">
        <h2 className="dual-cards-heading reveal">Two crafts, one feeling.</h2>
        <div className="dual-cards-grid">
          <div className="dual-card reveal reveal-delay-1" data-cursor="Explore">
            <div className="dual-card-bg warm" />
            <div className="dual-card-overlay" />
            <div className="dual-card-content">
              <span className="dual-card-label">01 — Photography</span>
              <h3 className="dual-card-title">The Lens</h3>
              <p className="dual-card-desc">
                Weddings, events, and intimate portraits. Every frame tells the
                story of a moment that deserved to last forever.
              </p>
              <a href="#portfolio" className="dual-card-link">
                Explore <span>→</span>
              </a>
            </div>
          </div>

          <div className="dual-card reveal reveal-delay-2" data-cursor="Explore">
            <div className="dual-card-bg cool" />
            <div className="dual-card-overlay" />
            <div className="dual-card-content">
              <span className="dual-card-label">02 — Vinyl</span>
              <h3 className="dual-card-title">The Needle</h3>
              <p className="dual-card-desc">
                Soul, jazz, disco, funk — played the way music was meant to be
                heard. Warm, tactile, and completely analog from crate to
                dancefloor.
              </p>
              <a href="#vinyl" className="dual-card-link">
                Explore <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
