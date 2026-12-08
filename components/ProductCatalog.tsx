'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';
import ProductDetail from './ProductDetail';
import Reveal from './Reveal';
import { PRODUCTS, type Product } from '@/data/products';

const CATEGORIES = [
  { id: 'all', label: 'Semua Produk' },
  { id: 'custom', label: 'Gantungan Custom' },
  { id: 'diy', label: 'Bahan DIY' },
] as const;

type CategoryId = (typeof CATEGORIES)[number]['id'];

export default function ProductCatalog() {
  const [category, setCategory] = useState<CategoryId>('all');
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = PRODUCTS.filter((p) => category === 'all' || p.category === category);

  return (
    <section id="produk" className="relative overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 top-32 h-56 w-56 rounded-full bg-lavender/60 blur-3xl" />
        <div className="absolute -right-16 bottom-16 h-48 w-48 rounded-full bg-mint/60 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-deep">Katalog Produk</span>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Temukan Favoritmu</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-forest-soft sm:text-base">
            Dari gantungan kunci custom siap pakai hingga bahan-bahan untuk membuatnya sendiri —
            semuanya ada di sini.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 flex justify-center">
            <div className="inline-flex rounded-full border border-lavender bg-white p-1.5 shadow-soft">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={
                    'rounded-full px-4 py-2 text-xs font-semibold transition-all sm:px-6 sm:text-sm ' +
                    (category === c.id ? 'bg-forest text-cream shadow-soft' : 'text-forest hover:bg-lavender/50')
                  }
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-7">
          {filtered.map((product, i) => (
            <Reveal key={product.id} delay={i * 80}>
              <ProductCard product={product} onViewDetail={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProductDetail product={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
