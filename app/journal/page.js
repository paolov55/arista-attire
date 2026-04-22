import Link from 'next/link';
import { JOURNAL } from '@/lib/data';

export const metadata = { title: 'The Journal — Arista Attire' };

const ALL_ARTICLES = [
  ...JOURNAL,
  { title: 'The Archive: Autumn 1986', sub: 'Revisiting the collection that defined the house.', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80' },
  { title: 'In Conversation: The Weaver', sub: "Forty years at the loom, one family's story.", image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80' },
  { title: 'On Restraint', sub: 'Why less is always the harder choice.', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80' },
  { title: 'The White Shirt', sub: 'Everything you need to know about the essential.', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=1200&q=80' },
];

export default function JournalPage() {
  const [hero, ...rest] = ALL_ARTICLES;
  return (
    <div className="journal-page">
      <div className="jp-head">
        <div className="eyebrow">The Journal</div>
        <h1>Stories from the house</h1>
      </div>

      {/* Hero article */}
      <div className="jp-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hero.image} alt="" />
        <div className="jp-hero-text">
          <div className="eyebrow light">Featured</div>
          <h2>{hero.title}</h2>
          <p>{hero.sub}</p>
        </div>
      </div>

      {/* Grid */}
      <section className="section">
        <div className="journal-grid">
          {rest.map((j, i) => (
            <div key={i} className="journal-card" style={{ cursor:'default' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={j.image} alt="" loading="lazy" />
              <div className="journal-meta">
                <h3>{j.title}</h3>
                <p>{j.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
