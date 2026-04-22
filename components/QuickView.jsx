'use client';
import { useState } from 'react';
import Link from 'next/link';
import { X } from './Icons';
import { useUIStore, useCartStore } from '@/lib/store';
import { COLOR_MAP } from '@/lib/data';

export default function QuickView() {
  const product = useUIStore(s => s.quickViewProduct);
  const close = useUIStore(s => s.closeQuickView);
  const addToCart = useCartStore(s => s.add);
  const openCart = useCartStore(s => s.open);
  const [color, setColor] = useState(null);
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const selectedColor = color ?? product.colors[0];
  const selectedSize = size ?? null;

  const handleAdd = () => {
    if (!selectedSize) return;
    addToCart(product, selectedColor, selectedSize);
    openCart();
    close();
    setAdded(false);
  };

  return (
    <>
      <div className="overlay show" onClick={close} style={{ zIndex: 119 }} />
      <div className="quick-view">
        <button className="icon-btn qv-close" onClick={close}><X size={18} /></button>
        <div className="qv-grid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.images[0]} alt={product.name} />
          <div className="qv-info">
            <div className="eyebrow">{product.category} / {product.subcat}</div>
            <h2>{product.name}</h2>
            <div className="pp-price">${product.price.toLocaleString()}</div>
            <p style={{ fontSize:14, margin:'8px 0' }}>{product.description}</p>

            <div className="pp-opt">
              <div className="opt-row">
                <span className="opt-label">Colour</span>
                <span>{selectedColor}</span>
              </div>
              <div className="opt-values">
                {product.colors.map(c => (
                  <button
                    key={c}
                    className={`color-sw lg ${selectedColor === c ? 'on' : ''}`}
                    style={{ background: COLOR_MAP[c] ?? '#ccc' }}
                    title={c}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
              <div className="opt-row" style={{ marginTop:8 }}>
                <span className="opt-label">Size</span>
              </div>
              <div className="size-grid">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    className={`size-btn ${selectedSize === s ? 'on' : ''}`}
                    onClick={() => setSize(s)}
                  >{s}</button>
                ))}
              </div>
            </div>

            <button
              className={`btn-solid full ${added ? 'added' : ''}`}
              style={{ marginTop:16 }}
              onClick={handleAdd}
              disabled={!selectedSize}
            >
              {!selectedSize ? 'Select a size' : added ? 'Added to bag' : 'Add to bag'}
            </button>
            <Link href={`/${product.category}/${product.slug}`} className="link-arrow" style={{ marginTop:12, display:'inline-flex', alignItems:'center', gap:6, textDecoration:'none' }} onClick={close}>
              View full details
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
