'use client';

import Image from 'next/image';
import { Eye, MessageCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/formatCurrency';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  onViewDetail: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetail }: ProductCardProps) {
  const orderUrl = buildWhatsAppUrl({
    productName: product.name,
    quantityLabel: '1 ' + product.unitWord,
    unitPrice: product.unitPrice,
    total: product.unitPrice,
  });

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-4xl border border-lavender bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={940}
          height={650}
          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-52"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-forest">
          {product.category === 'custom' ? 'Gantungan Custom' : 'Bahan DIY'}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold leading-snug">{product.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-forest-soft">
          {product.shortDescription}
        </p>
        <p className="mt-3 text-lg font-bold text-rose-deep">
          {formatCurrency(product.unitPrice)}
          <span className="text-xs font-medium text-forest-muted"> {product.unitLabel}</span>
        </p>
        <div className="mt-4 flex flex-1 items-end gap-2">
          <button
            type="button"
            onClick={() => onViewDetail(product)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-forest px-4 py-2.5 text-xs font-semibold text-forest transition-colors hover:bg-lavender sm:text-sm"
          >
            <Eye className="h-4 w-4" />
            Lihat Detail
          </button>
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest px-4 py-2.5 text-xs font-semibold text-cream transition-transform hover:scale-105 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            Pesan
          </a>
        </div>
      </div>
    </div>
  );
}
