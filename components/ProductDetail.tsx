'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Minus, Plus, MessageCircle, X } from 'lucide-react';
import { formatCurrency } from '@/lib/formatCurrency';
import { BEAD_PALETTES, THREAD_COLORS } from '@/data/products';
import type { Product } from '@/data/products';
import { sanitizeName } from './CustomPreview';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

function buildWhatsAppUrl({
  productName,
  customName,
  beadColor,
  threadColor,
  quantityLabel,
  unitPrice,
  total,
}: {
  productName: string;
  customName?: string;
  beadColor?: string;
  threadColor?: string;
  quantityLabel: string;
  unitPrice: number;
  total: number;
}) {
  const message = [
    `Halo, saya ingin memesan ${productName}.`,
    customName ? `Nama custom: ${customName}` : undefined,
    beadColor ? `Warna manik-manik: ${beadColor}` : undefined,
    threadColor ? `Warna benang: ${threadColor}` : undefined,
    `Jumlah: ${quantityLabel}`,
    `Harga satuan: ${formatCurrency(unitPrice)}`,
    `Estimasi total: ${formatCurrency(total)}`,
  ].filter(Boolean).join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const isCustom = product.type === 'custom-keychain';
  const [customName, setCustomName] = useState('');
  const [paletteId, setPaletteId] = useState(BEAD_PALETTES[0].id);
  const [threadId, setThreadId] = useState(THREAD_COLORS[0].id);
  const [quantity, setQuantity] = useState(1);

  const palette = BEAD_PALETTES.find((p) => p.id === paletteId) ?? BEAD_PALETTES[0];
  const thread = THREAD_COLORS.find((t) => t.id === threadId) ?? THREAD_COLORS[0];

  const quantityLabel = useMemo(() => {
    if (product.type === 'letter-beads') return quantity + ' huruf';
    if (product.type === 'rings') return quantity + ' ring';
    if (product.type === 'nylon-thread') return quantity + ' gantungan';
    return quantity + ' pcs';
  }, [product.type, quantity]);

  const total = product.unitPrice * quantity;

  const orderUrl = buildWhatsAppUrl({
    productName: product.name,
    customName: isCustom && customName ? customName : undefined,
    beadColor: isCustom ? palette.name : undefined,
    threadColor: isCustom ? thread.name : undefined,
    quantityLabel,
    unitPrice: product.unitPrice,
    total,
  });

  const changeQuantity = (delta: number) => {
    setQuantity((q) => Math.max(1, Math.min(99, q + delta)));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-forest/50 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-4xl bg-white shadow-lift sm:max-w-3xl sm:rounded-4xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-lavender bg-white/95 px-5 py-4 backdrop-blur">
          <h2 className="font-serif text-lg font-semibold sm:text-xl">Detail Produk</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-lavender text-forest transition-colors hover:bg-blush"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-7">
          <div>
            <div className="overflow-hidden rounded-3xl border-2 border-lavender">
              <Image
                src={product.image}
                alt={product.name}
                width={940}
                height={650}
                className="h-52 w-full object-cover sm:h-64"
              />
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold sm:text-2xl">{product.name}</h3>
            <p className="mt-1 text-lg font-bold text-rose-deep">
              {formatCurrency(product.unitPrice)}
              <span className="text-xs font-medium text-forest-muted"> {product.unitLabel}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-forest-soft">{product.description}</p>
          </div>

          <div className="flex flex-col gap-5">
            {isCustom && (
              <>
                <div>
                  <label htmlFor="detail-name" className="mb-2 block text-sm font-semibold">
                    Nama Custom
                  </label>
                  <input
                    id="detail-name"
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(sanitizeName(e.target.value))}
                    placeholder="Tulis nama, contoh: AULIA"
                    className="w-full rounded-2xl border border-lavender bg-cream px-4 py-3 font-semibold tracking-wide outline-none transition-colors focus:border-rose-deep focus:ring-2 focus:ring-rose-soft/40"
                  />
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold">Warna Manik-Manik</p>
                  <div className="flex flex-wrap gap-2">
                    {BEAD_PALETTES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPaletteId(p.id)}
                        className={
                          'flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ' +
                          (p.id === paletteId
                            ? 'border-forest bg-forest text-cream'
                            : 'border-lavender bg-white text-forest hover:bg-lavender/40')
                        }
                      >
                        <span className="flex -space-x-1">
                          {p.colors.slice(0, 3).map((c, i) => (
                            <span
                              key={i}
                              className="h-3.5 w-3.5 rounded-full border border-white"
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </span>
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold">Warna Benang</p>
                  <div className="flex flex-wrap gap-2">
                    {THREAD_COLORS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setThreadId(t.id)}
                        aria-label={'Warna benang ' + t.name}
                        className={
                          'flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ' +
                          (t.id === threadId
                            ? 'border-forest bg-forest text-cream'
                            : 'border-lavender bg-white text-forest hover:bg-lavender/40')
                        }
                      >
                        <span className="h-3.5 w-3.5 rounded-full border border-white" style={{ backgroundColor: t.hex }} />
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div>
              <p className="mb-2 text-sm font-semibold">Jumlah ({product.unitWord})</p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => changeQuantity(-1)}
                  aria-label="Kurangi jumlah"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-lavender text-forest transition-colors hover:bg-blush disabled:opacity-40"
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-lg font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => changeQuantity(1)}
                  aria-label="Tambah jumlah"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-lavender text-forest transition-colors hover:bg-blush"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-mint/50 p-4">
              <div className="flex items-center justify-between text-sm text-forest-soft">
                <span>Harga satuan</span>
                <span className="font-medium">{formatCurrency(product.unitPrice)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-sm text-forest-soft">
                <span>Jumlah</span>
                <span className="font-medium">{quantityLabel}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-forest/10 pt-2">
                <span className="text-sm font-semibold">Estimasi Total</span>
                <span className="font-serif text-xl font-bold text-forest">{formatCurrency(total)}</span>
              </div>
            </div>

            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-sm font-semibold text-cream shadow-soft transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="h-5 w-5" />
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
