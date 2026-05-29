'use client';

import { useEffect, useRef } from 'react';

export default function Booking() {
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Rotating text circle
  const circleText = 'Book Mojo · Photography & Vinyl · Book Mojo · Photography & Vinyl · ';
  const chars = circleText.split('');
  const radius = 190;
  const totalChars = chars.length;

  return (
    <section ref={sectionRef} className="booking-section" id="booking">
      {/* Rotating circle SVG */}
      <svg
        className="booking-circle-svg"
        viewBox="0 0 500 500"
        aria-hidden="true"
      >
        <defs>
          <path
            id="circle-path"
            d={`M 250,250 m -${radius},0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        <text
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            fill: 'var(--bone)',
            letterSpacing: '2px',
          }}
        >
          <textPath href="#circle-path">{circleText}</textPath>
        </text>
      </svg>

      <h2 className="booking-headline reveal">
        Got a date?
        <br />
        Let&apos;s talk.
      </h2>

      <div className="booking-btns reveal reveal-delay-1">
        <button className="booking-btn-primary" data-cursor="Let's go">
          Book a session
        </button>
        <button className="booking-btn-secondary" data-cursor="Chat">
          Send a message
        </button>
      </div>
    </section>
  );
}
