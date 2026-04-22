'use client';
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useWishlistStore } from '@/lib/store';
import { updateProfile, resetPassword, saveAddresses, signOut } from '@/lib/actions';

const TABS = ['Overview', 'Orders', 'Addresses', 'Wishlist', 'Settings'];

export default function AccountTabs({ user, profile, orders, products }) {
  const [tab, setTab] = useState('Overview');
  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState(null);
  const [addressForm, setAddressForm] = useState(false);
  const wishlistIds = useWishlistStore(s => s.items);
  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));

  const name = profile?.name || user.user_metadata?.name || user.email.split('@')[0];

  async function handleProfileSave(formData) {
    startTransition(async () => {
      const res = await updateProfile(formData);
      setMsg(res.error ? { type: 'error', text: res.error } : { type: 'ok', text: 'Profile updated.' });
      setTimeout(() => setMsg(null), 3000);
    });
  }

  async function handlePasswordReset(formData) {
    startTransition(async () => {
      const res = await resetPassword(formData);
      setMsg(res.error ? { type: 'error', text: res.error } : { type: 'ok', text: 'Password updated.' });
      setTimeout(() => setMsg(null), 3000);
    });
  }

  async function handleAddressSave(formData) {
    const addr = {
      id: Date.now(),
      label: String(formData.get('label') || 'Home'),
      name: String(formData.get('name') || ''),
      line1: String(formData.get('line1') || ''),
      line2: String(formData.get('line2') || ''),
      city: String(formData.get('city') || ''),
      state: String(formData.get('state') || ''),
      zip: String(formData.get('zip') || ''),
      country: String(formData.get('country') || ''),
    };
    const existing = profile?.addresses ?? [];
    startTransition(async () => {
      const res = await saveAddresses([...existing, addr]);
      if (res.error) { setMsg({ type: 'error', text: res.error }); return; }
      setAddressForm(false);
      setMsg({ type: 'ok', text: 'Address saved.' });
      setTimeout(() => setMsg(null), 3000);
    });
  }

  async function handleAddressDelete(id) {
    const existing = (profile?.addresses ?? []).filter(a => a.id !== id);
    startTransition(async () => { await saveAddresses(existing); });
  }

  return (
    <>
      <div className="acc-layout">
        <nav className="acc-nav">
          {TABS.map(t => (
            <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
        </nav>

        <div className="acc-main">
          {msg && (
            <div className={`acc-msg ${msg.type}`}>{msg.text}</div>
          )}

          {/* Overview */}
          {tab === 'Overview' && (
            <>
              <div className="acc-cards">
                <div className="acc-card"><div className="ac-k">Orders</div><div className="ac-v">{orders.length}</div></div>
                <div className="acc-card"><div className="ac-k">Total spent</div><div className="ac-v">${orders.reduce((s, o) => s + o.total, 0).toLocaleString()}</div></div>
                <div className="acc-card"><div className="ac-k">Wishlist</div><div className="ac-v">{wishlistIds.length}</div></div>
              </div>
              <h2>Recent orders</h2>
              {orders.length === 0 ? (
                <div style={{ padding: '40px 0', color: 'var(--muted)' }}>
                  <p>No orders yet.</p>
                  <Link href="/women" className="btn-ghost" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 }}>Start shopping</Link>
                </div>
              ) : (
                <OrderList orders={orders.slice(0, 3)} />
              )}
              <h2>Client services</h2>
              <div className="acc-services">
                <div><strong>Personal styling</strong><p>Book a complimentary session with our in-store consultants.</p></div>
                <div><strong>Alterations</strong><p>Complimentary alterations for all full-price purchases.</p></div>
                <div><strong>Private events</strong><p>Members-only previews and collection launches.</p></div>
              </div>
            </>
          )}

          {/* Orders */}
          {tab === 'Orders' && (
            <>
              <h2>Order history</h2>
              {orders.length === 0 ? (
                <div style={{ padding: '40px 0', color: 'var(--muted)' }}>
                  <p>No orders yet.</p>
                  <Link href="/women" className="btn-ghost" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 }}>Start shopping</Link>
                </div>
              ) : (
                <OrderList orders={orders} />
              )}
            </>
          )}

          {/* Addresses */}
          {tab === 'Addresses' && (
            <>
              <h2>Saved addresses</h2>
              <div className="acc-addresses">
                {(profile?.addresses ?? []).length === 0 && !addressForm && (
                  <p style={{ color: 'var(--muted)', paddingBottom: 24 }}>No addresses saved yet.</p>
                )}
                {(profile?.addresses ?? []).map(addr => (
                  <div key={addr.id} className="addr-card">
                    <div className="addr-label">{addr.label}</div>
                    <div>{addr.name}</div>
                    <div>{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}</div>
                    <div>{addr.city}{addr.state ? `, ${addr.state}` : ''} {addr.zip}</div>
                    <div>{addr.country}</div>
                    <button className="addr-remove" onClick={() => handleAddressDelete(addr.id)}>Remove</button>
                  </div>
                ))}
                {addressForm ? (
                  <form action={handleAddressSave} className="acc-form" style={{ marginTop: 24 }}>
                    <h3 style={{ fontSize: 14, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 16 }}>New address</h3>
                    <div className="form-row">
                      <label>Label<input name="label" placeholder="Home / Office" /></label>
                      <label>Full name<input name="name" required /></label>
                    </div>
                    <label>Address line 1<input name="line1" required /></label>
                    <label>Address line 2<input name="line2" /></label>
                    <div className="form-row">
                      <label>City<input name="city" required /></label>
                      <label>State / Province<input name="state" /></label>
                    </div>
                    <div className="form-row">
                      <label>Postal code<input name="zip" required /></label>
                      <label>Country<input name="country" required /></label>
                    </div>
                    <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                      <button type="submit" className="btn-solid" disabled={isPending}>Save address</button>
                      <button type="button" className="btn-ghost" onClick={() => setAddressForm(false)}>Cancel</button>
                    </div>
                  </form>
                ) : (
                  <button className="btn-ghost" style={{ marginTop: 16 }} onClick={() => setAddressForm(true)}>Add new address</button>
                )}
              </div>
            </>
          )}

          {/* Wishlist */}
          {tab === 'Wishlist' && (
            <>
              <h2>Wishlist</h2>
              {wishlistProducts.length === 0 ? (
                <div style={{ padding: '40px 0', color: 'var(--muted)' }}>
                  <p>Your wishlist is empty.</p>
                  <Link href="/women" className="btn-ghost" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 }}>Discover products</Link>
                </div>
              ) : (
                <div className="product-grid three" style={{ marginTop: 0 }}>
                  {wishlistProducts.map(p => (
                    <Link key={p.id} href={`/${p.category}/${p.slug}`} className="wl-item" style={{ textDecoration: 'none', color: 'inherit' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.images[0]} alt={p.name} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
                      <div style={{ padding: '12px 0 4px', fontFamily: 'var(--serif)', fontSize: 16 }}>{p.name}</div>
                      <div style={{ fontSize: 13, color: 'var(--muted)' }}>${p.price.toLocaleString()}</div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Settings */}
          {tab === 'Settings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
              <div>
                <h2>Personal information</h2>
                <form action={handleProfileSave} className="acc-form">
                  <label>Full name<input name="name" defaultValue={name} required /></label>
                  <label>Email address<input value={user.email} disabled style={{ opacity: .5, cursor: 'not-allowed' }} /></label>
                  <label>Phone number<input name="phone" type="tel" defaultValue={profile?.phone ?? ''} placeholder="+1 (212) 555 0100" /></label>
                  <button type="submit" className="btn-solid" style={{ marginTop: 8 }} disabled={isPending}>Save changes</button>
                </form>
              </div>
              <div>
                <h2>Reset password</h2>
                <form action={handlePasswordReset} className="acc-form">
                  <label>New password<input name="password" type="password" required minLength={6} placeholder="At least 6 characters" /></label>
                  <label>Confirm password<input name="confirm" type="password" required minLength={6} placeholder="Repeat new password" /></label>
                  <button type="submit" className="btn-solid" style={{ marginTop: 8 }} disabled={isPending}>Update password</button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="acc-signout-bar">
        <form action={signOut}>
          <button type="submit" className="acc-logout">Sign out</button>
        </form>
      </div>
    </>
  );
}

function OrderList({ orders }) {
  return (
    <div className="acc-orders">
      <div className="acc-order" style={{ fontWeight: 500, fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>
        <span>Order</span><span>Date</span><span>Items</span><span>Total</span><span>Status</span>
      </div>
      {orders.map(order => (
        <div key={order.id} className="acc-order">
          <div><strong>{order.order_number}</strong></div>
          <div><span>{new Date(order.created_at).toLocaleDateString()}</span></div>
          <div><span>{order.order_items?.length ?? '—'} items</span></div>
          <div><span>${order.total.toLocaleString()}</span></div>
          <div className="o-status">{order.status}</div>
        </div>
      ))}
    </div>
  );
}
