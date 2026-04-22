import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from '@/components/Icons';
import { getProducts } from '@/lib/queries';
import { CATEGORY_LABELS, VALID_CATEGORIES, CATEGORIES } from '@/lib/data';
import CategoryContent from '@/components/CategoryContent';

export async function generateMetadata({ params }) {
  const { category } = await params;
  const label = CATEGORY_LABELS[category];
  if (!label) return {};
  return { title: `${label} — Arista Attire`, description: `Shop the ${label} collection at Arista Attire.` };
}

export function generateStaticParams() {
  return VALID_CATEGORIES.map(c => ({ category: c }));
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  if (!VALID_CATEGORIES.includes(category)) notFound();
  const products = await getProducts(category);
  const label = CATEGORY_LABELS[category];
  const hero = CATEGORIES.find(c => c.key === category);

  return (
    <div>
      <div className="cat-hero" style={{ backgroundImage: `url(${hero.image})` }}>
        <div className="cat-hero-overlay" />
        <div className="cat-hero-text">
          <div className="eyebrow light">Arista Attire</div>
          <h1>{label}</h1>
        </div>
      </div>

      <div className="cat-bar">
        <div className="crumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>{label}</span>
        </div>
      </div>

      <CategoryContent products={products} />
    </div>
  );
}
