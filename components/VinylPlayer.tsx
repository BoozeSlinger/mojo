'use client';

import { useEffect, useRef, useState } from 'react';

const genres = ['Soul', 'Jazz', 'Disco', 'Funk', 'Latin', 'Gospel', 'Rare Groove'];

export default function VinylPlayer() {
  const [playing, setPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const toggle = () => setPlaying((v) => !v);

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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="vinyl-section" id="vinyl">
      <div className="vinyl-inner">
        {/* Left: Text + Player */}
        <div>
          <span className="section-label reveal">The Decks</span>
          <h2 className="vinyl-text-headline reveal">
            All wax.
            <br />
            No laptop.
          </h2>
          <p className="vinyl-text-body reveal reveal-delay-1">
            Every set is played live off 12-inch wax. No USB sticks, no sync
            buttons, no shortcuts. Just warm analogue grooves, carefully curated
            from years of crate digging — played the way they were meant to be
            heard.
          </p>

          {/* Player bar */}
          <div className="vinyl-player reveal reveal-delay-2">
            <button
              className="vinyl-play-btn"
              onClick={toggle}
              aria-label={playing ? 'Pause' : 'Play'}
              data-cursor={playing ? 'Pause' : 'Play'}
            >
              {playing ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <rect x="3" y="2" width="4" height="12" rx="1" />
                  <rect x="9" y="2" width="4" height="12" rx="1" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M4 2.5L13 8L4 13.5V2.5Z" />
                </svg>
              )}
            </button>

            <div className="vinyl-track-info">
              <div className="vinyl-track-title">Move On Up — Curtis Mayfield</div>
              <div className="vinyl-track-meta">Vinyl · 1970 · Curtom Records</div>
            </div>

            <div className="vinyl-eq">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  className={`vinyl-eq-bar${playing ? ' animating' : ''}`}
                />
              ))}
            </div>
          </div>

          {/* Genre tags */}
          <div className="vinyl-genres reveal reveal-delay-3">
            {genres.map((g) => (
              <span key={g} className="vinyl-genre-tag">
                {g}
              </span>
            ))}
          </div>
        </div>

        {/* Right: CSS Turntable */}
        <div className="turntable-wrap">
          <div
            className="turntable"
            onClick={toggle}
            data-cursor={playing ? 'Stop' : 'Play'}
            role="button"
            tabIndex={0}
            aria-label={playing ? 'Stop turntable' : 'Start turntable'}
            onKeyDown={(e) => e.key === 'Enter' && toggle()}
          >
            <div className="turntable-platter" />
            <div className={`turntable-record${playing ? ' spinning' : ''}`}>
              <div className="turntable-label">MOJO</div>
              <div className="turntable-center-hole" />
            </div>
            <div className={`turntable-tonearm${playing ? ' playing' : ''}`}>
              <div className="turntable-tonearm-pivot" />
              <div className="turntable-tonearm-arm" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
