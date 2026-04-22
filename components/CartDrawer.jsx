'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X, Minus, Plus, Trash2, Lock, ShoppingBag } from './Icons';
import { useCartStore, useUserStore } from '@/lib/store';

export default function CartDrawer() {
  const router = useRouter();
  const items = useCartStore(s => s.items);
  const isOpen = useCartStore(s => s.isOpen);
  const close = useCartStore(s => s.close);
  const updateQty = useCartStore(s => s.updateQty);
  const user = useUserStore(s => s.user);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 300 ? 0 : 25;

  const handleCheckout = () => {
    close();
    if (!user) { router.push('/login?next=/checkout'); return; }
    router.push('/checkout');
  };

  return (
    <>
      <div className={`overlay ${isOpen ? 'show' : ''}`} onClick={close} />
      <aside className={`drawer ${isOpen ? 'show' : ''}`}>
        <div className="drawer-head">
          <div className="drawer-title">Shopping Bag ({items.reduce((s, i) => s + i.qty, 0)})</div>
          <button className="icon-btn" onClick={close}><X size={18} /></button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <div className="empty-icon"><ShoppingBag size={32} /></div>
            <div className="empty-h">Your bag is empty</div>
            <p>Discover our new season arrivals.</p>
            <Link href="/women" className="btn-solid" style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8, textDecoration:'none' }} onClick={close}>Shop Women</Link>
            <Link href="/men" className="btn-ghost" style={{ display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8, textDecoration:'none', marginTop:8 }} onClick={close}>Shop Men</Link>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              {items.map(item => (
                <div key={item._key} className="cart-item">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.images[0]} alt={item.name} />
                  <div className="cart-meta">
                    <div className="cart-name">{item.name}</div>
                    <div className="cart-sub">{item.color} · Size {item.size}</div>
                    <div className="cart-price">${item.price.toLocaleString()}</div>
                    <div className="qty">
                      <button onClick={() => updateQty(item._key, item.qty - 1)}><Minus size={14} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item._key, item.qty + 1)}><Plus size={14} /></button>
                      <button className="trash" onClick={() => updateQty(item._key, 0)}><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="drawer-foot">
              <div className="totals-row"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
              <div className="totals-row muted"><span>Shipping</span><span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span></div>
              <div className="totals-row total"><span>Total</span><span className="total-big">${(subtotal + shipping).toLocaleString()}</span></div>
              <button className="btn-solid full" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8 }} onClick={handleCheckout}>
                Checkout <Lock size={14} />
              </button>
              <button className="btn-ghost full" onClick={close}>Continue Shopping</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
