'use client';
import Link from 'next/link';
import { Heart } from '@/components/Icons';
import { useWishlistStore } from '@/lib/store';
import { PRODUCTS } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { useEffect, useState } from 'react';

export default function WishlistPage() {
  const [hydrated, setHydrated] = useState(false);
  const wishlistIds = useWishlistStore(s => s.items);

  useEffect(() => {
    useWishlistStore.persist.rehydrate();
    setHydrated(true);
  }, []);

  const wishlistProducts = PRODUCTS.filter(p => wishlistIds.includes(p.id));

  if (!hydrated) return null;

  return (
    <div className="wishlist" style={{ padding:'0 60px 80px' }}>
      <div className="section-head" style={{ paddingTop:60 }}>
        <div className="eyebrow">My Account</div>
        <h1 style={{ fontFamily:'var(--serif)', fontSize:'clamp(40px, 5vw, 64px)', fontWeight:400, margin:'12px 0 0' }}>Wishlist</h1>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="empty-state">
          <Heart size={40} style={{ color:'var(--muted)' }} />
          <h2>Your wishlist is empty</h2>
          <p>Save items you love and they&rsquo;ll appear here.</p>
          <Link href="/women" className="btn-solid" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8 }}>Shop Women</Link>
          <Link href="/men" className="btn-ghost" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8, marginTop:8 }}>Shop Men</Link>
        </div>
      ) : (
        <div className="product-grid four" style={{ marginTop:40 }}>
          {wishlistProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
