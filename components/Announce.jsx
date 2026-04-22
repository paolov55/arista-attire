'use client';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from './Icons';

const msgs = [
  'Complimentary express shipping on orders over $300',
  'Discover the Winter 2026 collection',
  'Free returns within 30 days',
];

export default function Announce() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % msgs.length), 4200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="announce">
      <button onClick={() => setI((i - 1 + msgs.length) % msgs.length)} aria-label="prev"><ChevronLeft size={14} /></button>
      <span key={i}>{msgs[i]}</span>
      <button onClick={() => setI((i + 1) % msgs.length)} aria-label="next"><ChevronRight size={14} /></button>
    </div>
  );
}
