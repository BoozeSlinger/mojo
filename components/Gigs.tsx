'use client';

import { useEffect, useRef } from 'react';

const gigs = [
  { day: 'FRI', date: 'Weekly', vn: 'The Gilded Owl', vl: 'Downtown · 9pm–late', type: 'Residency', cta: 'Add to cal' },
  { day: 'SAT', date: 'Weekly', vn: 'Lowlife Bar', vl: 'Eastside · 10pm–2am', type: 'Residency', cta: 'Add to cal' },
  { day: 'SUN', date: 'Bi-weekly', vn: 'Marble', vl: 'Sunday Soul · 6pm', type: 'Residency', cta: 'Add to cal' },
  { day: 'JUN 14', date: 'One-off', vn: 'Warehouse 9', vl: 'Summer Sessions', type: 'Special', cta: 'Tickets' },
  { day: 'JUL 02', date: 'Private', vn: 'The Maple Room', vl: 'Wedding + set', type: 'Booked', cta: 'Enquire' },
];

export default function Gigs() {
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

  return (
    <section ref={sectionRef} id="gigs">
      <div className="gigs-section">
        <span className="section-label reveal">Where to Find Me</span>
        <h2 className="gigs-heading reveal">
          Residencies
          <br />
          &amp; Shows
        </h2>

        {gigs.map((gig, i) => (
          <div
            key={i}
            className={`gig-row reveal reveal-delay-${Math.min(i + 1, 4)}`}
          >
            <div className="gig-day">
              <span className="gig-day-name">{gig.day}</span>
              <span className="gig-date">{gig.date}</span>
            </div>
            <div className="gig-venue-wrap">
              <span className="gig-venue">{gig.vn}</span>
              <span className="gig-location">{gig.vl}</span>
            </div>
            <span className="gig-type">{gig.type}</span>
            <button className="gig-cta">{gig.cta}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
