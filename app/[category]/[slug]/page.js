import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProduct, getProducts } from '@/lib/queries';
import { CATEGORY_LABELS, VALID_CATEGORIES, PRODUCTS, makeSlug } from '@/lib/data';
import ProductDetailClient from '@/components/ProductDetailClient';
import ProductCard from '@/components/ProductCard';

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return { title: `${product.name} — Arista Attire`, description: product.description };
}

export async function generateStaticParams() {
  return PRODUCTS.map(p => ({ category: p.category, slug: p.slug }));
}

export default async function ProductPage({ params }) {
  const { category, slug } = await params;
  if (!VALID_CATEGORIES.includes(category)) notFound();
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = (await getProducts(category)).filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="product-page">
      <div className="pp-crumbs">
        <div className="crumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href={`/${category}`}>{CATEGORY_LABELS[category]}</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>
      </div>
      <ProductDetailClient product={product} />
      {related.length > 0 && (
        <div className="pp-related">
          <div className="section-head">
            <div className="eyebrow">You may also like</div>
            <h2>Complete the look</h2>
          </div>
          <div className="product-grid four">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
