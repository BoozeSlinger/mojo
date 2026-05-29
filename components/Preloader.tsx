'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [wordUp, setWordUp] = useState(false);
  const [barFill, setBarFill] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setWordUp(true), 100);
    const t2 = setTimeout(() => setBarFill(true), 300);
    const t3 = setTimeout(() => setHidden(true), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className={`preloader${hidden ? ' hidden' : ''}`} aria-hidden="true">
      <div className="preloader-wordmark">
        <span className={`preloader-wordmark-inner${wordUp ? ' up' : ''}`}>
          MOJO
        </span>
      </div>
      <div className="preloader-bar-wrap">
        <div className={`preloader-bar${barFill ? ' fill' : ''}`} />
      </div>
    </div>
  );
}
