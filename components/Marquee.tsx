'use client';

import { useEffect, useRef } from 'react';

interface MarqueeProps {
  items: string[];
  speed?: number;
  outline?: boolean;
  separator?: string;
}

export default function Marquee({
  items,
  speed = 0.5,
  outline = false,
  separator = '✦',
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Duplicate items for seamless loop
    const singleWidth = track.scrollWidth / 2;

    const animate = () => {
      posRef.current -= speed;
      if (Math.abs(posRef.current) >= singleWidth) {
        posRef.current = 0;
      }
      track.style.transform = `translateX(${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={`marquee-section${outline ? ' outline' : ''}`}>
      <div ref={trackRef} className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="sep"> {separator} </span>
          </span>
        ))}
      </div>
    </div>
  );
}
