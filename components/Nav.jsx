'use client';

import { useEffect, useState } from 'react';

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav ${solid ? 'solid' : ''}`}>
      <a href="#top" className="brandmark">
        <span className="dot" />
        KALA <span style={{ color: '#B81E38' }}>ELECTRICAL</span>
      </a>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        <a href="#about" onClick={() => setOpen(false)}>
          About
        </a>
        <a href="#featured" onClick={() => setOpen(false)}>
          Featured
        </a>
        <a href="#shop" onClick={() => setOpen(false)}>
          Shop
        </a>
        <a href="#visit" onClick={() => setOpen(false)}>
          Visit
        </a>
      </nav>
      <div className="nav-cta">
        <a href="tel:+911234567890" className="btn primary">
          Call Store
        </a>
        <button className="hamburger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
