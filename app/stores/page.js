export const metadata = { title: 'Stores — Arista Attire' };

const STORES = [
  { city: 'New York', address: '840 Madison Avenue, New York, NY 10065', hours: 'Mon–Sat 10–7, Sun 12–6', phone: '+1 212 555 0100', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&q=80' },
  { city: 'London', address: '43 Sloane Street, London SW1X 9LP', hours: 'Mon–Sat 10–7, Sun 12–5', phone: '+44 20 7730 0000', image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1200&q=80' },
  { city: 'Milan', address: 'Via della Spiga 26, 20121 Milan', hours: 'Mon–Sat 10–7', phone: '+39 02 7600 0000', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80' },
];

export default function StoresPage() {
  return (
    <div className="stores">
      <div className="section-head" style={{ padding:'80px 60px 40px', maxWidth:640 }}>
        <div className="eyebrow">Our locations</div>
        <h1 style={{ fontFamily:'var(--serif)', fontSize:'clamp(40px,5vw,64px)', fontWeight:400, margin:'12px 0 0' }}>Find a store</h1>
        <p style={{ marginTop:12 }}>Our flagship stores offer a complete Arista Attire experience, including personal styling, made-to-measure consultations, and client events.</p>
      </div>
      <div className="store-grid">
        {STORES.map((s, i) => (
          <div key={i} className="store-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt={s.city} loading="lazy" />
            <div className="store-meta">
              <h3>{s.city}</h3>
              <p>{s.address}</p>
              <div className="store-hours">{s.hours}</div>
              <p>{s.phone}</p>
              <button className="btn-ghost" style={{ marginTop:8, display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8 }}>Get directions</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
