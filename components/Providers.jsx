'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useCartStore, useWishlistStore, useUserStore } from '@/lib/store';
import Announce from './Announce';
import Nav from './Nav';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import SearchOverlay from './SearchOverlay';
import QuickView from './QuickView';

const NO_CHROME = ['/checkout', '/login', '/confirm'];

export default function Providers({ children, user }) {
  const pathname = usePathname();
  const showChrome = !NO_CHROME.some(p => pathname.startsWith(p));

  const setUser = useUserStore(s => s.setUser);

  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
  }, []);

  useEffect(() => { setUser(user ?? null); }, [user, setUser]);

  return (
    <>
      {showChrome && <Announce />}
      {showChrome && <Nav user={user} />}
      <main style={{ minHeight: showChrome ? 'auto' : '100vh' }}>{children}</main>
      {showChrome && <Footer />}
      <CartDrawer />
      <SearchOverlay />
      <QuickView />
    </>
  );
}
