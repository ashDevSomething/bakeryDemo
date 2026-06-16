'use client';

import { useState } from 'react';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function ShopPage() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = products.filter((p) => {
    const okCat = active === 'All' || p.category === active;
    const okQ = p.name.toLowerCase().includes(query.toLowerCase());
    return okCat && okQ;
  });

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <header className="dark" style={{ paddingTop: 'clamp(140px,16vw,200px)', paddingBottom: 'clamp(48px,7vw,96px)' }}>
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: '24px' }}>Today at the counter</p>
          <h1 className="t-display" style={{ color: 'var(--on-dark)' }}>The Bakehouse</h1>
          <p className="body-text" style={{ color: 'var(--on-dark-mut)', marginTop: '26px', maxWidth: '46ch' }}>
            Everything below is baked fresh this morning. When it&apos;s gone, it&apos;s gone —
            come early for the croissants.
          </p>
        </div>
      </header>

      {/* Filter bar */}
      <div style={{ position: 'sticky', top: '76px', zIndex: 40, background: 'rgba(231,222,204,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--line-soft)' }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', paddingBlock: '18px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => {
              const on = active === cat;
              return (
                <button key={cat} onClick={() => setActive(cat)}
                  style={{
                    fontFamily: 'var(--sans)', fontWeight: 600, fontSize: '12px',
                    letterSpacing: '0.06em', padding: '9px 18px', borderRadius: '100px',
                    border: `1px solid ${on ? 'var(--espresso)' : 'var(--line)'}`,
                    background: on ? 'var(--espresso)' : 'transparent',
                    color: on ? 'var(--bone)' : 'var(--muted)',
                    transition: 'all .35s var(--ease)', cursor: 'none',
                  }}>
                  {cat}
                </button>
              );
            })}
          </div>
          <div style={{ position: 'relative', minWidth: '200px' }}>
            <svg style={{ position: 'absolute', left: '2px', top: '50%', transform: 'translateY(-50%)' }} width="15" height="15" fill="none" stroke="var(--muted)" strokeWidth="1.6" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.7" y2="16.7" /></svg>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the counter"
              style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--line)', padding: '8px 8px 8px 26px', fontFamily: 'var(--sans)', fontSize: '14px', color: 'var(--ink)', outline: 'none', width: '100%' }} />
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="section-sm wrap">
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'clamp(60px,10vw,120px) 0' }}>
            <div style={{ width: '1px', height: '46px', background: 'var(--honey)', margin: '0 auto 28px' }} />
            <h3 className="t-h2 italic">Nothing matches that</h3>
            <p className="body-text" style={{ marginTop: '12px' }}>Try another craft, or clear your search.</p>
          </div>
        ) : (
          <>
            <p className="eyebrow no-rule" style={{ marginBottom: '36px' }}>
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'}{active !== 'All' ? ` · ${active}` : ''}
            </p>
            <div className="grid-4">
              {filtered.map((p, i) => (
                <div key={p.id} className={`reveal reveal-d${(i % 4) + 1}`}><ProductCard product={p} /></div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
