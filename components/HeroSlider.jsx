'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HeroSlider({ slides }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(i => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section className="hero">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide ${i === active ? 'active' : ''}`}
          style={{ backgroundImage: `url(${s.image})` }}
        />
      ))}
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-tag">{slides[active].tag}</div>
        <h1 key={active}>{slides[active].title}</h1>
        <p>{slides[active].sub}</p>
        <Link
          href={`/${slides[active].target}`}
          className="btn-solid light"
          style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8 }}
        >
          {slides[active].cta}
        </Link>
      </div>
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button key={i} className={i === active ? 'active' : ''} onClick={() => setActive(i)} />
        ))}
      </div>
    </section>
  );
}
