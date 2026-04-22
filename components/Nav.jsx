'use client';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, User, Heart, ShoppingBag, ChevronRight } from './Icons';
import { useCartStore, useWishlistStore, useUIStore } from '@/lib/store';

const MENU = {
  women:     { cats: ['New Arrivals','Outerwear','Knitwear','Dresses','Trousers','Shirts & Blouses','Shoes'], feat: { title: 'Winter Essentials', image: 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=800&q=80' } },
  men:       { cats: ['New Arrivals','Outerwear','Suiting','Knitwear','Shirts','Trousers','Shoes'], feat: { title: 'The Tailoring Edit', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80' } },
  children:  { cats: ['Girls','Boys','Outerwear','Knitwear','Gifts'], feat: { title: 'Little Ones', image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80' } },
  accessories: { cats: ['Bags','Small Leather Goods','Silks & Scarves','Belts','Hats','Jewellery'], feat: { title: 'Signature Bags', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80' } },
};

export default function Nav({ user }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const items = useCartStore(s => s.items);
  const wishlistItems = useWishlistStore(s => s.items);
  const openCart = useCartStore(s => s.open);
  const openSearch = useUIStore(s => s.openSearch);
  const count = items.reduce((s, i) => s + i.qty, 0);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const cat = pathname.split('/')[1];

  const mobileMenu = (
    <div className="mobile-menu">
      <div className="mobile-head">
        <span>Menu</span>
        <button className="icon-btn" onClick={() => setMobileOpen(false)}><X size={20} /></button>
      </div>
      <ul>
        {Object.keys(MENU).map(k => (
          <li key={k}>
            <Link href={`/${k}`}>
              {k.charAt(0).toUpperCase() + k.slice(1)} <ChevronRight size={16} />
            </Link>
          </li>
        ))}
        <li>
          <Link href="/journal">
            Journal <ChevronRight size={16} />
          </Link>
        </li>
        <li>
          <Link href={user ? '/account' : '/login'}>
            Account <ChevronRight size={16} />
          </Link>
        </li>
      </ul>
    </div>
  );

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`} onMouseLeave={() => setHover(null)}>
        <div className="nav-row">
          <button className="icon-btn mobile-only" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
          <nav className="nav-left desktop-only">
            {Object.keys(MENU).map(k => (
              <Link key={k} href={`/${k}`} className={`nav-link ${cat === k ? 'active' : ''}`} onMouseEnter={() => setHover(k)}>
                {k.charAt(0).toUpperCase() + k.slice(1)}
              </Link>
            ))}
          </nav>
          <Link href="/" className="wordmark">ARISTA ATTIRE</Link>
          <div className="nav-right">
            <button className="icon-btn" onClick={openSearch}><Search size={18} /></button>
            <Link href={user ? '/account' : '/login'} className="icon-btn desktop-only" title={user ? `Signed in as ${user.email}` : 'Sign in'}>
              <User size={18} />
              {user && <span className="dot-on" />}
            </Link>
            <Link href="/wishlist" className="icon-btn desktop-only">
              <Heart size={18} />
              {wishlistItems.length > 0 && <span className="badge">{wishlistItems.length}</span>}
            </Link>
            <button className="icon-btn" onClick={openCart}>
              <ShoppingBag size={18} />
              {count > 0 && <span className="badge">{count}</span>}
            </button>
          </div>
        </div>

        {hover && (
          <div className="mega" onMouseLeave={() => setHover(null)}>
            <div className="mega-inner">
              <div className="mega-cols">
                <div>
                  <div className="mega-heading">Shop {hover}</div>
                  <ul>
                    {MENU[hover].cats.map(c => (
                      <li key={c}><Link href={`/${hover}`} onClick={() => setHover(null)}>{c}</Link></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="mega-heading">Discover</div>
                  <ul>
                    <li><Link href="/journal" onClick={() => setHover(null)}>The Journal</Link></li>
                    <li><Link href="/heritage" onClick={() => setHover(null)}>Our Heritage</Link></li>
                    <li><Link href="/stores" onClick={() => setHover(null)}>Stores</Link></li>
                  </ul>
                </div>
              </div>
              <Link href={`/${hover}`} className="mega-feat" onClick={() => setHover(null)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MENU[hover].feat.image} alt="" />
                <div className="mega-feat-label">
                  <span>{MENU[hover].feat.title}</span>
                  <ChevronRight size={16} />
                </div>
              </Link>
            </div>
          </div>
        )}
      </header>

      {mounted && mobileOpen && createPortal(mobileMenu, document.body)}
    </>
  );
}
