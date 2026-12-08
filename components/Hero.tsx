'use client';

import Image from 'next/image';
import { KeyRound, ShoppingBag, Sparkles, Heart } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { CUSTOM_PRODUCT } from '@/data/products';

const ORDER_URL =
  'https://wa.me/' +
  SITE_CONFIG.whatsappNumber +
  '?text=' +
  encodeURIComponent('Halo Gantungan Kenangan! Saya ingin memesan Gantungan Kunci Custom Nama.');

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-24 sm:pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-16 top-16 h-52 w-52 rounded-full bg-blush/70 blur-2xl" />
        <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-lavender/70 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-40 w-40 rounded-full bg-mint/70 blur-2xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 sm:px-6 sm:pb-20 md:grid-cols-2 md:gap-14">
        <div className="animate-[fade-in-up_0.8s_ease-out] text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-butter px-4 py-1.5 text-xs font-semibold text-forest sm:text-sm">
            <Sparkles className="h-4 w-4" />
            Handmade dengan cinta, khusus untukmu
          </span>
          <h1 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Nama Kecil,
            <br />
            <span className="text-rose-deep">Kenangan Besar.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-forest-soft md:mx-0">
            Abadikan namamu dalam rangkaian warna yang indah. Gantungan kunci custom yang dibuat
            khusus untukmu, cocok sebagai hadiah maupun kenang-kenangan.
          </p>
          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#produk"
              className="w-full rounded-full bg-forest px-7 py-3.5 text-center text-sm font-semibold text-cream shadow-soft transition-transform hover:scale-105 sm:w-auto"
            >
              Jelajahi Produk
            </a>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border-2 border-forest bg-white px-7 py-3 text-center text-sm font-semibold text-forest transition-colors hover:bg-lavender sm:w-auto sm:py-3.5"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="absolute -right-3 -top-3 z-10 rotate-6 rounded-full bg-butter px-4 py-2 text-xs font-bold text-forest shadow-soft sm:-right-5 sm:text-sm">
            Mulai {Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(CUSTOM_PRODUCT.unitPrice)}/pcs
          </div>
          <div className="overflow-hidden rounded-5xl border-4 border-white shadow-lift">
            <Image
              src={CUSTOM_PRODUCT.image}
              alt="Gantungan kunci custom nama dari manik-manik warna-warni"
              width={940}
              height={650}
              className="h-64 w-full object-cover sm:h-80 md:h-[26rem]"
              priority
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-3xl bg-white/95 px-4 py-3 shadow-soft sm:left-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint">
              <Heart className="h-4 w-4 text-forest" />
            </span>
            <div>
              <p className="text-xs font-bold">100% Dibuat Manual</p>
              <p className="text-[11px] text-forest-muted">Satu per satu, dengan hati</p>
            </div>
          </div>
          <span className="absolute -left-4 top-8 hidden animate-float rounded-2xl bg-lavender px-3 py-2 text-xs font-bold md:block">
            Custom Nama
          </span>
          <span className="absolute -right-2 bottom-14 hidden animate-float-slow rounded-2xl bg-mint px-3 py-2 text-xs font-bold md:block">
            Warna Ceria
          </span>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="flex items-center justify-center gap-2 text-xs text-forest-muted">
          <KeyRound className="h-3.5 w-3.5" />
          <span>Gulir untuk melihat koleksi kami</span>
        </div>
      </div>
    </section>
  );
}
