'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BEAD_PALETTES } from '@/data/products';

const MAX_NAME_LENGTH = 12;

interface CustomPreviewProps {
  name?: string;
  onNameChange?: (value: string) => void;
  paletteId?: string;
  onPaletteChange?: (id: string) => void;
  className?: string;
}

export function sanitizeName(value: string): string {
  return value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, MAX_NAME_LENGTH);
}

export default function CustomPreview({
  name,
  onNameChange,
  paletteId,
  onPaletteChange,
  className = '',
}: CustomPreviewProps) {
  const [internalName, setInternalName] = useState('AULIA');
  const [internalPalette, setInternalPalette] = useState(BEAD_PALETTES[0].id);

  const controlled = name !== undefined && onNameChange !== undefined;
  const rawName = controlled ? (name as string) : internalName;
  const activePaletteId = paletteId ?? internalPalette;

  const handleName = (value: string) => {
    if (controlled) onNameChange!(value);
    else setInternalName(value);
  };
  const handlePalette = (id: string) => {
    if (onPaletteChange) onPaletteChange(id);
    else setInternalPalette(id);
  };

  const letters = sanitizeName(rawName).split('');
  const palette = BEAD_PALETTES.find((p) => p.id === activePaletteId) ?? BEAD_PALETTES[0];

  return (
    <div className={'rounded-4xl border border-lavender bg-white p-5 shadow-soft sm:p-7 ' + className}>
      <div className="mb-5 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-rose-deep" />
        <h3 className="font-serif text-xl font-semibold sm:text-2xl">Lihat NamaMu Jadi</h3>
      </div>

      <label htmlFor="preview-name" className="mb-2 block text-sm font-medium text-forest-soft">
        Tulis nama (maksimal {MAX_NAME_LENGTH} huruf)
      </label>
      <input
        id="preview-name"
        type="text"
        value={rawName}
        onChange={(e) => handleName(e.target.value)}
        placeholder="Contoh: AULIA"
        className="w-full rounded-2xl border border-lavender bg-cream px-4 py-3 text-lg font-semibold tracking-wide outline-none transition-colors focus:border-rose-deep focus:ring-2 focus:ring-rose-soft/40"
      />

      <div className="mt-5">
        <p className="mb-2 text-sm font-medium text-forest-soft">Kombinasi warna manik</p>
        <div className="flex flex-wrap gap-2">
          {BEAD_PALETTES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handlePalette(p.id)}
              className={
                'flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ' +
                (p.id === activePaletteId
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

      <div className="mt-6 rounded-3xl bg-gradient-to-br from-blush/60 via-cream to-mint/60 p-5 sm:p-7">
        {letters.length === 0 ? (
          <p className="py-8 text-center text-sm text-forest-muted">
            Ketik namamu di atas untuk melihat simulasi gantungan kunci.
          </p>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {letters.map((letter, i) => {
              const color = palette.colors[i % palette.colors.length];
              return (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  <div
                    className="bead-shadow flex h-11 w-11 items-center justify-center rounded-xl text-lg font-extrabold text-forest sm:h-14 sm:w-14 sm:text-2xl"
                    style={{ backgroundColor: color }}
                  >
                    {letter}
                  </div>
                  {i < letters.length - 1 && <span className="h-1.5 w-1.5 rounded-full bg-forest/30" />}
                </div>
              );
            })}
          </div>
        )}
        {letters.length > 0 && (
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-forest-muted">
            <span className="h-px w-8 bg-forest/20" />
            <span>Simulasi {letters.length} manik huruf</span>
            <span className="h-px w-8 bg-forest/20" />
          </div>
        )}
      </div>
    </div>
  );
}
