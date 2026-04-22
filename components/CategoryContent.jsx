'use client';
import { useState, useMemo, useEffect } from 'react';
import ProductCard from './ProductCard';
import { COLOR_MAP } from '@/lib/data';
import { SlidersHorizontal, X } from './Icons';

const SIZE_ORDER = ['XS','S','M','L','XL','XXL','One size','24','25','26','27','28','29','30','32','34','36','38','2Y','4Y','6Y','8Y','10Y'];

function sortSizes(sizes) {
  return [...sizes].sort((a, b) => {
    const ai = SIZE_ORDER.indexOf(a), bi = SIZE_ORDER.indexOf(b);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.localeCompare(b);
  });
}

export default function CategoryContent({ products }) {
  const maxPriceDefault = useMemo(() => Math.max(...products.map(p => p.price)), [products]);
  const [selectedSubcats, setSelectedSubcats] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceMax, setPriceMax] = useState(maxPriceDefault);
  const [sort, setSort] = useState('featured');
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);

  const subcats = useMemo(() => [...new Set(products.map(p => p.subcat))].sort(), [products]);
  const colors = useMemo(() => [...new Set(products.flatMap(p => p.colors))].sort(), [products]);
  const sizes = useMemo(() => sortSizes([...new Set(products.flatMap(p => p.sizes))]), [products]);

  const toggle = (arr, setArr, val) =>
    setArr(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);

  const filtered = useMemo(() => {
    let r = products;
    if (selectedSubcats.length) r = r.filter(p => selectedSubcats.includes(p.subcat));
    if (selectedColors.length) r = r.filter(p => p.colors.some(c => selectedColors.includes(c)));
    if (selectedSizes.length) r = r.filter(p => p.sizes.some(s => selectedSizes.includes(s)));
    r = r.filter(p => p.price <= priceMax);
    if (sort === 'price-asc') return [...r].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [products, selectedSubcats, selectedColors, selectedSizes, priceMax, sort]);

  const hasFilters = selectedSubcats.length || selectedColors.length || selectedSizes.length || priceMax < maxPriceDefault;
  const activeCount = selectedSubcats.length + selectedColors.length + selectedSizes.length + (priceMax < maxPriceDefault ? 1 : 0);

  const clearAll = () => {
    setSelectedSubcats([]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setPriceMax(maxPriceDefault);
    setSort('featured');
  };

  useEffect(() => {
    document.body.style.overflow = filterPanelOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [filterPanelOpen]);

  const filterBody = (
    <>
      <div className="filter-group">
        <div className="filter-label">Sort by</div>
        <select className="filter-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {subcats.length > 1 && (
        <div className="filter-group">
          <div className="filter-label">Category</div>
          {subcats.map(s => (
            <label key={s} className="filter-check">
              <input type="checkbox" checked={selectedSubcats.includes(s)} onChange={() => toggle(selectedSubcats, setSelectedSubcats, s)} />
              <span>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
            </label>
          ))}
        </div>
      )}

      <div className="filter-group">
        <div className="filter-label">Colour</div>
        <div className="filter-colors">
          {colors.map(c => (
            <button
              key={c}
              className={`color-sw ${selectedColors.includes(c) ? 'on' : ''}`}
              style={{ background: COLOR_MAP[c] ?? '#ccc' }}
              title={c}
              onClick={() => toggle(selectedColors, setSelectedColors, c)}
            />
          ))}
        </div>
      </div>

      {sizes.length > 1 && (
        <div className="filter-group">
          <div className="filter-label">Size</div>
          <div className="filter-sizes">
            {sizes.map(s => (
              <button key={s} className={`size-pill ${selectedSizes.includes(s) ? 'on' : ''}`} onClick={() => toggle(selectedSizes, setSelectedSizes, s)}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <div className="filter-group">
        <div className="filter-label">Max price: <strong>${priceMax.toLocaleString()}</strong></div>
        <input type="range" min={0} max={maxPriceDefault} step={10} value={priceMax} onChange={e => setPriceMax(Number(e.target.value))} className="filter-range" />
        <div className="filter-range-labels"><span>$0</span><span>${maxPriceDefault.toLocaleString()}</span></div>
      </div>
    </>
  );

  return (
    <div className="cat-layout with-sidebar">
      {/* Desktop sidebar */}
      <aside className="cat-sidebar">
        <div className="filter-head">
          <span>Filters</span>
          {hasFilters && <button className="filter-clear" onClick={clearAll}>Clear all</button>}
        </div>
        {filterBody}
      </aside>

      {/* Mobile filter panel */}
      <div className={`mobile-filter-panel${filterPanelOpen ? ' open' : ''}`}>
        <div className="mobile-filter-head">
          <span>Filters</span>
          <button className="icon-btn" onClick={() => setFilterPanelOpen(false)}><X size={20} /></button>
        </div>
        <div className="filter-head" style={{ marginTop: 8 }}>
          <span>Filters</span>
          {hasFilters && <button className="filter-clear" onClick={clearAll}>Clear all</button>}
        </div>
        {filterBody}
        <div style={{ padding: '24px 0 8px' }}>
          <button className="btn-solid full" onClick={() => setFilterPanelOpen(false)}>
            Show {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="cat-main">
        <div className="cat-result-bar">
          <span className="result-count" style={{ margin: 0 }}>{filtered.length} {filtered.length === 1 ? 'item' : 'items'}</span>
          <button className="filter-btn-mobile" onClick={() => setFilterPanelOpen(true)}>
            <SlidersHorizontal size={14} />
            Filters{activeCount > 0 ? ` (${activeCount})` : ''}
          </button>
        </div>
        {filtered.length === 0 ? (
          <div className="no-results">
            <p>No products match your filters.</p>
            <button className="btn-ghost" onClick={clearAll}>Clear filters</button>
          </div>
        ) : (
          <div className="product-grid three">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
