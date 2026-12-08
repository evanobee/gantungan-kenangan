'use client';

import { ShoppingBag, Palette, MessageCircle, BadgeCheck } from 'lucide-react';
import Reveal from './Reveal';

const STEPS = [
  {
    icon: ShoppingBag,
    title: 'Pilih Produk',
    text: 'Jelajahi katalog dan pilih gantungan custom atau bahan DIY favoritmu.',
    bg: 'bg-blush',
  },
  {
    icon: Palette,
    title: 'Tentukan Detail',
    text: 'Tentukan nama, warna manik, warna benang, dan jumlah pesananmu.',
    bg: 'bg-butter',
  },
  {
    icon: MessageCircle,
    title: 'Kirim via WhatsApp',
    text: 'Tekan tombol pesan, dan pesananmu langsung terkirim ke WhatsApp kami.',
    bg: 'bg-mint',
  },
  {
    icon: BadgeCheck,
    title: 'Konfirmasi Penjual',
    text: 'Selesaikan konfirmasi dengan penjual, lalu pesananmu segera kami buat.',
    bg: 'bg-lavender',
  },
];

export default function HowToOrder() {
  return (
    <section id="cara-pemesanan" className="relative overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/4 top-8 h-48 w-48 rounded-full bg-blush/60 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-deep">Cara Pemesanan</span>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Pesan dalam 4 Langkah Mudah</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 100}>
              <div className="relative h-full rounded-4xl border border-lavender bg-white p-6 text-center shadow-soft transition-transform hover:-translate-y-1">
                <span className="absolute right-4 top-4 font-serif text-4xl font-bold text-lavender">
                  {i + 1}
                </span>
                <span
                  className={
                    'mx-auto flex h-14 w-14 items-center justify-center rounded-3xl ' + step.bg
                  }
                >
                  <step.icon className="h-6 w-6 text-forest" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-soft">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
