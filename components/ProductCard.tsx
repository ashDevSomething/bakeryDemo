'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Product, useCart } from '@/context/CartContext';
import { showToast } from './Toast';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const add = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    showToast(product.name, `Added · $${product.price.toFixed(2)}`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="card">
      <div className="card-media">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:600px) 100vw, (max-width:1024px) 50vw, 25vw"
          style={{ objectFit: 'cover' }}
        />
        <div className="card-veil" />
        <span className="card-chip">{product.category}</span>
        <button className="card-add" onClick={add} aria-label={`Add ${product.name}`}>
          {added ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M20 6 9 17l-5-5" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          )}
        </button>
      </div>

      <div className="card-body">
        <div className="card-top">
          <h3 className="card-name">{product.name}</h3>
          <span className="card-price">${product.price.toFixed(2)}</span>
        </div>
        <p className="card-desc">{product.description}</p>
        <div className="card-foot">
          <button className="card-cta" onClick={add}>
            {added ? 'Added' : 'Add to bag'}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          <span className="card-rule" />
        </div>
      </div>
    </article>
  );
}
