import Link from 'next/link';

export const metadata = { title: 'Our Heritage — Arista Attire' };

export default function HeritagePage() {
  return (
    <div className="heritage">
      <div className="her-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=2000&q=80" alt="" />
        <div className="her-hero-text">
          <div className="eyebrow light">The House</div>
          <h1>Rooted in craft,<br />worn for a lifetime.</h1>
        </div>
      </div>

      <div className="her-prose">
        <p className="lede">Arista Attire was founded on a single conviction: that the best clothes are made slowly, in the right hands, from the finest materials the world produces.</p>
        <p>We source exclusively from family-run ateliers in Italy, Portugal, Scotland, and France — partners whose generations of accumulated knowledge cannot be replicated at scale. Each mill, each tannery, each atelier is chosen not for convenience but for mastery.</p>
        <p>Our design philosophy is one of subtraction. We remove everything that is not essential, and we invest whatever remains with the utmost care. The result is a wardrobe that asks nothing of you beyond wearing it well.</p>
        <p>Every piece carries a handwritten authenticity card noting the artisan house and country of origin. It is a small gesture, but one that speaks to our belief: you deserve to know where your clothes come from.</p>
      </div>

      <div className="her-grid">
        <div><div className="her-n">1962</div><div className="her-l">Year founded</div></div>
        <div><div className="her-n">14</div><div className="her-l">Atelier partners</div></div>
        <div><div className="her-n">7</div><div className="her-l">Countries sourced</div></div>
      </div>

      <section className="section" style={{ paddingTop:40 }}>
        <div className="section-head centered">
          <div className="eyebrow">Our partners</div>
          <h2>Made with intent</h2>
          <p>From the mills of Biella to the ateliers of Lisbon, every supplier is a deliberate choice.</p>
        </div>
        <div className="journal-grid">
          {[
            { title: 'Lanificio Cerruti, Italy', sub: 'Finest wool since 1881. Our primary suiting cloth supplier.', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&q=80' },
            { title: 'Todd & Duncan, Scotland', sub: 'The world\'s most respected cashmere spinners.', image: 'https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?w=1200&q=80' },
            { title: 'Hermenegildo Zegna, Italy', sub: 'Ultra-fine merino and luxury blends from Trivero.', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=80' },
          ].map((p, i) => (
            <div key={i} className="journal-card" style={{ cursor:'default' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" loading="lazy" />
              <div className="journal-meta"><h3>{p.title}</h3><p>{p.sub}</p></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
