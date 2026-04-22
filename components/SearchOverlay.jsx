'use client';
import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Search } from './Icons';
import { useUIStore } from '@/lib/store';
import { PRODUCTS } from '@/lib/data';

const SUGGESTED = ['Cashmere', 'Wool coat', 'Silk', 'Leather tote', 'Oxford shirt'];

export default function SearchOverlay() {
  const [q, setQ] = useState('');
  const isOpen = useUIStore(s => s.searchOpen);
  const close = useUIStore(s => s.closeSearch);

  useEffect(() => { if (!isOpen) setQ(''); }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    const handler = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, close]);

  const results = useMemo(() =>
    !q ? [] : PRODUCTS.filter(p =>
      (p.name + ' ' + p.category + ' ' + p.subcat).toLowerCase().includes(q.toLowerCase())
    ).slice(0, 6),
    [q]
  );

  return (
    <div className={`search-overlay ${isOpen ? 'show' : ''}`}>
      <div className="search-bar">
        <Search size={22} />
        <input
          autoFocus={isOpen}
          placeholder="Search"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <button onClick={close} className="search-cancel">Cancel</button>
      </div>
      <div className="search-body">
        {!q && (
          <>
            <div className="search-h">Popular searches</div>
            <div className="search-chips">
              {SUGGESTED.map(s => <button key={s} onClick={() => setQ(s)}>{s}</button>)}
            </div>
          </>
        )}
        {q && results.length === 0 && <div className="search-empty">No results for &ldquo;{q}&rdquo;</div>}
        {results.length > 0 && (
          <>
            <div className="search-h">Products</div>
            <div className="search-grid">
              {results.map(p => (
                <Link key={p.id} href={`/${p.category}/${p.slug}`} className="search-card" onClick={close}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.images[0]} alt={p.name} />
                  <div>
                    <div className="search-name">{p.name}</div>
                    <div className="search-price">${p.price.toLocaleString()}</div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
