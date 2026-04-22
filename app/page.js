import Link from 'next/link';
import { ChevronRight } from '@/components/Icons';
import { getFeatured } from '@/lib/queries';
import { HERO_SLIDES, CATEGORIES, JOURNAL } from '@/lib/data';
import HeroSlider from '@/components/HeroSlider';
import ProductCard from '@/components/ProductCard';

export const metadata = {
  title: 'Arista Attire — Quiet Luxury',
  description: 'A high-value clothing brand. Timeless silhouettes and considered fabrications.',
};

export default async function HomePage() {
  const featured = await getFeatured(4);

  return (
    <div className="home">
      <HeroSlider slides={HERO_SLIDES} />

      {/* Categories */}
      <section className="section">
        <div className="section-head">
          <div className="eyebrow">The Collection</div>
          <h2>Winter 2026</h2>
          <p>A study in restraint. Four stories, each grounded in craft.</p>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map(c => (
            <Link key={c.key} href={`/${c.key}`} className="cat-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt={c.label} loading="lazy" />
              <div className="cat-label">
                <span>{c.label}</span>
                <ChevronRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial */}
      <section className="editorial">
        <div className="ed-image" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&q=80)' }} />
        <div className="ed-text">
          <div className="eyebrow">The Atelier</div>
          <h2>Craft, considered.</h2>
          <p>From the mills of Biella to the tanneries of Tuscany, each garment is the sum of a hundred quiet decisions. We work with family-run houses whose standards predate ours.</p>
          <Link href="/heritage" className="link-arrow" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6 }}>
            Our Heritage <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* Featured products */}
      <section className="section">
        <div className="section-head centered">
          <div className="eyebrow">Selected For You</div>
          <h2>The Essentials</h2>
        </div>
        <div className="product-grid four">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="section-foot">
          <Link href="/women" className="btn-ghost" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8 }}>View All</Link>
        </div>
      </section>

      {/* Campaign */}
      <section className="campaign">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=2400&q=80" alt="" />
        <div className="campaign-text">
          <div className="eyebrow light">Campaign</div>
          <h2>In quiet places.</h2>
          <p>Photographed on the Amalfi coast, our Resort pre-collection arrives in January.</p>
          <Link href="/journal" className="btn-ghost light" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8 }}>View Lookbook</Link>
        </div>
      </section>

      {/* Journal */}
      <section className="section">
        <div className="section-head">
          <div className="eyebrow">The Journal</div>
          <h2>Stories from the house</h2>
        </div>
        <div className="journal-grid">
          {JOURNAL.map((j, i) => (
            <Link key={i} href="/journal" className="journal-card" style={{ textDecoration:'none' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={j.image} alt="" loading="lazy" />
              <div className="journal-meta">
                <h3>{j.title}</h3>
                <p>{j.sub}</p>
                <span className="link-arrow" style={{ display:'inline-flex', alignItems:'center', gap:6 }}>Read <ChevronRight size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Services bar */}
      <div className="services">
        <div><span style={{ fontSize:22 }}>✦</span><div><strong>Complimentary Shipping</strong><span>On orders over $300</span></div></div>
        <div><span style={{ fontSize:22 }}>↩</span><div><strong>Free Returns</strong><span>Within 30 days</span></div></div>
        <div><span style={{ fontSize:22 }}>◇</span><div><strong>Authenticity Guaranteed</strong><span>Genuine craftsmanship</span></div></div>
        <div><span style={{ fontSize:22 }}>☎</span><div><strong>Client Services</strong><span>Monday–Friday, 9–6 EST</span></div></div>
      </div>
    </div>
  );
}
