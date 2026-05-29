'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function About() {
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

  return (
    <section ref={sectionRef} id="about">
      <div className="about-section">
        {/* Portrait */}
        <div className="about-portrait reveal">
          <Image
            src="/mojo-logo.png"
            alt="Mojo"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
            sizes="(max-width: 920px) 100vw, 50vw"
          />
        </div>

        {/* Text */}
        <div>
          <span className="section-label reveal">About Mojo</span>
          <blockquote className="about-quote reveal reveal-delay-1">
            &ldquo;I shoot the way I DJ — chasing the feeling before the
            frame, always listening for what the room wants to say.&rdquo;
          </blockquote>
          <p className="about-body reveal reveal-delay-2">
            Based somewhere between the darkroom and the dancefloor, Mojo has
            spent the past decade behind lenses and behind decks. A photographer
            first — drawn to the unguarded moment, the caught light, the real
            laugh — and a vinyl selector second, though the two have always felt
            like the same conversation.
          </p>
          <p className="about-body reveal reveal-delay-3">
            Weddings, events, bar nights and one-off specials. Every booking is
            personal. Every set is played live. Nothing is pre-planned except the
            love put into every crate and every camera bag.
          </p>
          <p className="about-signature reveal reveal-delay-4">— Mojo</p>
        </div>
      </div>
    </section>
  );
}
