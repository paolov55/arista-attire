'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, Star, Truck, Package, RotateCcw, ChevronRight } from './Icons';
import { useCartStore, useWishlistStore, useUserStore } from '@/lib/store';
import { COLOR_MAP } from '@/lib/data';

export default function ProductDetailClient({ product }) {
  const [activeImg, setActiveImg] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [openAcc, setOpenAcc] = useState(null);

  const router = useRouter();
  const addToCart = useCartStore(s => s.add);
  const openCart = useCartStore(s => s.open);
  const toggleWishlist = useWishlistStore(s => s.toggle);
  const isWishlisted = useWishlistStore(s => s.items.includes(product.id));
  const user = useUserStore(s => s.user);

  const handleAdd = () => {
    if (!size) return;
    addToCart(product, color, size);
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2000);
  };

  const accordions = [
    { label: 'Product details', content: <ul>{(product.details || []).map((d, i) => <li key={i}>{d}</li>)}</ul> },
    { label: 'Delivery & returns', content: <p>Complimentary standard shipping on orders over $300. Express delivery available. Free returns within 30 days.</p> },
    { label: 'Care', content: <p>Please refer to the care label on your garment. When in doubt, professional dry cleaning is always recommended.</p> },
  ];

  return (
    <div className="pp-grid">
      {/* Gallery */}
      <div className="pp-gallery">
        <div className="pp-thumbs">
          {product.images.map((img, i) => (
            <button key={i} className={`${i === activeImg ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" />
            </button>
          ))}
        </div>
        <div className="pp-main">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.images[activeImg]} alt={product.name} />
        </div>
      </div>

      {/* Info */}
      <div className="pp-info">
        <div>
          <div className="eyebrow">{product.category} / {product.subcat}</div>
          <h1>{product.name}</h1>
        </div>
        <div className="pp-price">${product.price.toLocaleString()}</div>
        <div className="pp-rating">
          <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
          <span>4.9 (48 reviews)</span>
        </div>
        <p className="pp-desc">{product.description}</p>

        <div className="pp-opt">
          {/* Color */}
          <div className="opt-row">
            <span className="opt-label">Colour</span>
            <span>{color}</span>
          </div>
          <div className="opt-values">
            {product.colors.map(c => (
              <button
                key={c}
                className={`color-sw lg ${color === c ? 'on' : ''}`}
                style={{ background: COLOR_MAP[c] ?? '#ccc' }}
                title={c}
                onClick={() => setColor(c)}
              />
            ))}
          </div>

          {/* Size */}
          <div className="opt-row" style={{ marginTop: 8 }}>
            <span className="opt-label">Size</span>
            <button className="size-guide">Size guide</button>
          </div>
          <div className="size-grid">
            {product.sizes.map(s => (
              <button
                key={s}
                className={`size-btn ${size === s ? 'on' : ''}`}
                onClick={() => setSize(s)}
              >{s}</button>
            ))}
          </div>
          {!size && <div className="size-hint">Please select a size</div>}
        </div>

        {/* Actions */}
        <div className="pp-actions">
          <button
            className={`btn-solid ${added ? 'added' : ''}`}
            style={{ flex: 1 }}
            onClick={handleAdd}
            disabled={!size}
          >
            {!size ? 'Select a size' : added ? 'Added to bag ✓' : 'Add to bag'}
          </button>
          <button
            className={`icon-btn-lg ${isWishlisted ? 'on' : ''}`}
            onClick={() => { if (!user) { router.push('/login'); return; } toggleWishlist(product.id); }}
            aria-label="Add to wishlist"
          >
            <Heart size={20} />
          </button>
        </div>

        {/* Perks */}
        <div className="pp-perks">
          <div><Truck size={16} /><span>Complimentary shipping on orders over $300</span></div>
          <div><Package size={16} /><span>In stock — dispatches within 2 business days</span></div>
          <div><RotateCcw size={16} /><span>Free returns within 30 days</span></div>
        </div>

        {/* Accordion */}
        <div className="accordion">
          {accordions.map((a, i) => (
            <div key={i} className="acc-item">
              <button className="acc-head" onClick={() => setOpenAcc(openAcc === i ? null : i)}>
                {a.label}
                <ChevronRight size={16} style={{ transform: openAcc === i ? 'rotate(90deg)' : 'none', transition:'transform .2s' }} />
              </button>
              {openAcc === i && <div className="acc-body">{a.content}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
