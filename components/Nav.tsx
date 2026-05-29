'use client';

import { useState } from 'react';
import Image from 'next/image';

const links = [
  { label: 'Photography', href: '#portfolio' },
  { label: 'Vinyl', href: '#vinyl' },
  { label: 'Where to Find Me', href: '#gigs' },
  { label: 'About', href: '#about' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="nav">
        <a href="#" className="nav-brand">
          <Image src="/mojo-logo.png" alt="MOJO" width={48} height={48} className="nav-logo" priority />
          MOJO
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#booking" className="nav-cta">Book Mojo</a>
        <button
          className={`nav-burger${open ? ' open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`nav-mobile-menu${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#booking" className="nav-mobile-cta" onClick={() => setOpen(false)}>
          Book Mojo
        </a>
      </div>
    </>
  );
}
