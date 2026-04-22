'use client';
import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check } from '@/components/Icons';

function ConfirmContent() {
  const params = useSearchParams();
  const orderNumber = params.get('order') || 'AA-XXXXXX';

  return (
    <div className="confirm">
      <div className="confirm-inner">
        <div className="confirm-icon"><Check size={32} /></div>
        <div className="eyebrow">Order confirmed</div>
        <h1 style={{ fontFamily:'var(--serif)', fontSize:'clamp(36px,5vw,56px)', fontWeight:400, margin:0 }}>Thank you.</h1>
        <p style={{ color:'var(--muted)', textAlign:'center', maxWidth:420 }}>
          Your order has been received. You will receive a confirmation email shortly with your tracking details.
        </p>
        <div className="confirm-detail">
          <div><span>Order number</span><strong>{orderNumber}</strong></div>
          <div><span>Estimated delivery</span><strong>5–7 days</strong></div>
          <div><span>Shipping</span><strong>Standard</strong></div>
        </div>
        <Link href="/account" className="btn-solid" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8 }}>View order</Link>
        <Link href="/" className="btn-ghost" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8, marginTop:8 }}>Continue shopping</Link>
      </div>
    </div>
  );
}

export default function ConfirmPage() {
  return (
    <Suspense>
      <ConfirmContent />
    </Suspense>
  );
}
