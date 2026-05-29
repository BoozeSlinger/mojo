'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const bgWordRef = useRef<HTMLDivElement>(null);
  const chip1Ref = useRef<HTMLDivElement>(null);
  const chip2Ref = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Headline reveal after short delay
    const t = setTimeout(() => {
      line1Ref.current?.classList.add('revealed');
      line2Ref.current?.classList.add('revealed');
    }, 400);

    // Parallax
    const onScroll = () => {
      const y = window.scrollY;
      if (bgWordRef.current) {
        bgWordRef.current.style.transform = `translateY(${y * 0.18}px)`;
      }
      if (chip1Ref.current) {
        chip1Ref.current.style.transform = `translateY(${y * 0.1}px)`;
      }
      if (chip2Ref.current) {
        chip2Ref.current.style.transform = `translateY(${y * -0.08}px)`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div ref={bgWordRef} className="hero-bg-word">MOJO</div>

      <div ref={chip1Ref} className="hero-chip hero-chip-1">
        📷 Shot on film &amp; digital
      </div>
      <div ref={chip2Ref} className="hero-chip hero-chip-2">
        🎵 100% analog vinyl sets
      </div>

      <div className="hero-content">
        <h1 className="hero-headline">
          <span className="hero-headline-line">
            <span ref={line1Ref} className="hero-headline-line-inner">
              Shot on light.
            </span>
          </span>
          <span className="hero-headline-line">
            <span
              ref={line2Ref}
              className="hero-headline-line-inner"
              style={{ transitionDelay: '0.15s' }}
            >
              Played on vinyl.
            </span>
          </span>
        </h1>

        <p className="hero-sub">
          Two crafts. One photographer and vinyl selector bringing warmth, story,
          and soul to weddings, events, and intimate venues.
        </p>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-number">120+</span>
            <span className="hero-stat-label">Events</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">4</span>
            <span className="hero-stat-label">Residencies</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">100%</span>
            <span className="hero-stat-label">Analog</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
