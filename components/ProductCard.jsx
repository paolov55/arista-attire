'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart } from './Icons';
import { useCartStore, useWishlistStore, useUIStore, useUserStore } from '@/lib/store';
import { COLOR_MAP } from '@/lib/data';

export default function ProductCard({ product }) {
  const router = useRouter();
  const addToCart = useCartStore(s => s.add);
  const openCart = useCartStore(s => s.open);
  const toggleWishlist = useWishlistStore(s => s.toggle);
  const isWishlisted = useWishlistStore(s => s.items.includes(product.id));
  const openQuickView = useUIStore(s => s.openQuickView);
  const user = useUserStore(s => s.user);

  const handleAddToCart = e => {
    e.preventDefault();
    addToCart(product, product.colors[0], product.sizes[0]);
    openCart();
  };

  const handleWishlist = e => {
    e.preventDefault();
    if (!user) { router.push('/login'); return; }
    toggleWishlist(product.id);
  };

  return (
    <div className="product-card">
      <Link href={`/${product.category}/${product.slug}`} className="pc-image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        <div className="pc-actions">
          <button className={`pc-fav ${isWishlisted ? 'on' : ''}`} onClick={handleWishlist} aria-label="Wishlist">
            <Heart size={16} />
          </button>
        </div>
        <button className="pc-quick" onClick={e => { e.preventDefault(); openQuickView(product); }}>
          Quick view
        </button>
      </Link>
      <div className="pc-meta">
        <button className="pc-name" onClick={() => window.location.href = `/${product.category}/${product.slug}`}>
          {product.name}
        </button>
        <div className="pc-price">${product.price.toLocaleString()}</div>
        <div className="pc-colors">
          {product.colors.slice(0, 4).map(c => (
            <span
              key={c}
              className="dot"
              style={{ background: COLOR_MAP[c] ?? '#ccc' }}
              title={c}
            />
          ))}
          {product.colors.length > 4 && <span className="more">+{product.colors.length - 4}</span>}
        </div>
      </div>
    </div>
  );
}
