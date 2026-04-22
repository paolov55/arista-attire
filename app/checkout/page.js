'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, ChevronRight, ShoppingBag } from '@/components/Icons';
import { useCartStore } from '@/lib/store';
import { placeOrder } from '@/lib/actions';

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore(s => s.items);
  const clear = useCartStore(s => s.clear);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'United States',
    method: 'standard',
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const shippingCost = shipping.method === 'express' ? 40 : subtotal >= 300 ? 0 : 25;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shippingCost + tax;

  const update = (k, v) => setShipping(s => ({ ...s, [k]: v }));

  const handlePlaceOrder = async () => {
    setLoading(true);
    setErr('');
    try {
      const [result] = await Promise.all([
        placeOrder(items, shipping, { last4: '4242' }),
        new Promise(r => setTimeout(r, 3500)),
      ]);
      if (result?.error) {
        if (result.error === 'Not signed in') {
          clear();
          router.push('/confirm?guest=1&order=' + ('AA-' + Math.floor(100000 + Math.random() * 900000)));
        } else {
          setErr(result.error);
          setLoading(false);
        }
      } else {
        clear();
        router.push('/confirm?order=' + result.order.order_number);
      }
    } catch {
      setErr('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="processing-screen">
      <div className="wordmark" style={{ marginBottom: 48, letterSpacing: '0.22em' }}>ARISTA ATTIRE</div>
      <div className="processing-spinner" />
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 32, marginBottom: 8 }}>Processing your order</div>
        <p style={{ color: 'var(--muted)', margin: 0 }}>Please wait while we confirm your payment.</p>
      </div>
    </div>
  );

  if (items.length === 0) return (
    <div className="checkout-empty">
      <ShoppingBag size={48} style={{ color:'var(--muted)', marginBottom:16 }} />
      <h1>Your bag is empty</h1>
      <p>Add some items before checking out.</p>
      <Link href="/women" className="btn-solid" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8 }}>Shop Now</Link>
    </div>
  );

  return (
    <div className="checkout">
      <div className="ck-head">
        <Link href="/" className="wordmark sm" style={{ textDecoration:'none' }}>ARISTA ATTIRE</Link>
        <div className="ck-steps">
          {['Information', 'Shipping', 'Payment'].map((s, i) => (
            <div key={s} className={`step-badge ${step > i + 1 ? 'done' : step === i + 1 ? 'active' : ''}`}>
              <span className="sb-n">{step > i + 1 ? '✓' : i + 1}</span>
              {s}
            </div>
          ))}
        </div>
        <div className="ck-secure"><Lock size={14} /> Secure checkout</div>
      </div>

      <div className="ck-grid">
        <div>
          {step === 1 && (
            <div className="ck-sec">
              <h2>Contact information</h2>
              <div className="row-2">
                <label className="field"><span className="field-label">First name</span><input value={shipping.firstName} onChange={e => update('firstName', e.target.value)} placeholder=" " /></label>
                <label className="field"><span className="field-label">Last name</span><input value={shipping.lastName} onChange={e => update('lastName', e.target.value)} placeholder=" " /></label>
              </div>
              <label className="field"><span className="field-label">Email</span><input type="email" value={shipping.email} onChange={e => update('email', e.target.value)} placeholder=" " /></label>
              <label className="field"><span className="field-label">Phone</span><input type="tel" value={shipping.phone} onChange={e => update('phone', e.target.value)} placeholder=" " /></label>

              <h2 style={{ marginTop:16 }}>Shipping address</h2>
              <label className="field"><span className="field-label">Address</span><input value={shipping.address} onChange={e => update('address', e.target.value)} placeholder=" " /></label>
              <label className="field"><span className="field-label">City</span><input value={shipping.city} onChange={e => update('city', e.target.value)} placeholder=" " /></label>
              <div className="row-2">
                <label className="field"><span className="field-label">State</span><input value={shipping.state} onChange={e => update('state', e.target.value)} placeholder=" " /></label>
                <label className="field"><span className="field-label">ZIP</span><input value={shipping.zip} onChange={e => update('zip', e.target.value)} placeholder=" " /></label>
              </div>

              <h2 style={{ marginTop:16 }}>Shipping method</h2>
              <div className="ship-options">
                {[
                  { id:'standard', name:'Standard Delivery', sub:'5–7 business days', price: subtotal >= 300 ? 'Complimentary' : '$25' },
                  { id:'express', name:'Express Delivery', sub:'1–2 business days', price:'$40' },
                ].map(opt => (
                  <label key={opt.id} className={`ship-opt ${shipping.method === opt.id ? 'on' : ''}`}>
                    <input type="radio" name="ship" value={opt.id} checked={shipping.method === opt.id} onChange={() => update('method', opt.id)} />
                    <div>
                      <div className="ship-name">{opt.name}</div>
                      <div className="ship-sub">{opt.sub}</div>
                    </div>
                    <div className="ship-price">{opt.price}</div>
                  </label>
                ))}
              </div>

              <button className="btn-solid" style={{ marginTop:8 }} onClick={() => setStep(2)}>
                Continue to payment <ChevronRight size={16} />
              </button>
              <Link href="/" className="link-back" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6 }}>← Return to shopping</Link>
            </div>
          )}

          {step === 2 && (
            <div className="ck-sec">
              <h2>Payment</h2>
              <div className="pay-methods">
                {['Credit card', 'PayPal', 'Apple Pay'].map(m => (
                  <button key={m} className="pay-method on">{m}</button>
                ))}
              </div>
              <div className="row-2" style={{ marginTop:8 }}>
                <label className="field" style={{ gridColumn:'1/-1' }}><span className="field-label">Card number</span><input defaultValue="4242 4242 4242 4242" placeholder=" " /></label>
                <label className="field"><span className="field-label">Expiry</span><input defaultValue="12/26" placeholder=" " /></label>
                <label className="field"><span className="field-label">CVV</span><input defaultValue="123" placeholder=" " /></label>
              </div>
              <label className="field" style={{ marginTop:4 }}><span className="field-label">Name on card</span><input defaultValue={`${shipping.firstName} ${shipping.lastName}`.trim()} placeholder=" " /></label>
              <label className="check-row"><input type="checkbox" defaultChecked /> <span>Save card for future purchases</span></label>

              {err && <p style={{ color:'#a44', fontSize:13 }}>{err}</p>}

              <button className="btn-solid" onClick={handlePlaceOrder} disabled={loading}>
                {loading ? 'Placing order…' : <>Place order · ${total.toLocaleString()} <Lock size={14} /></>}
              </button>
              <button className="link-back" onClick={() => setStep(1)}>← Back to information</button>
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="ck-summary">
          <h3>Order summary</h3>
          <div className="ck-items">
            {items.map(item => (
              <div key={item._key} className="ck-item">
                <div className="ck-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.images[0]} alt={item.name} />
                  <span className="ck-qty">{item.qty}</span>
                </div>
                <div>
                  <div className="ck-name">{item.name}</div>
                  <div className="ck-sub">{item.color} · {item.size}</div>
                </div>
                <div className="ck-price">${(item.price * item.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div className="promo">
            <input placeholder="Promo code" />
            <button>Apply</button>
          </div>
          <div className="totals-row muted"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
          <div className="totals-row muted"><span>Shipping</span><span>{shippingCost === 0 ? 'Complimentary' : `$${shippingCost}`}</span></div>
          <div className="totals-row muted"><span>Tax (est.)</span><span>${tax.toLocaleString()}</span></div>
          <div className="totals-row total"><span>Total</span><span>${total.toLocaleString()}</span></div>
        </aside>
      </div>
    </div>
  );
}
