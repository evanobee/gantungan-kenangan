'use client';

import Image from 'next/image';
import { Gift, Palette, HeartHandshake } from 'lucide-react';
import Reveal from './Reveal';

const VALUES = [
  {
    icon: Gift,
    title: 'Hadiah Personal',
    text: 'Setiap nama membawa cerita. Jadikan gantungan ini kado yang tak terlupakan untuk orang tersayang.',
  },
  {
    icon: Palette,
    title: 'Bebas Berkreasi',
    text: 'Pilih nama, warna manik, dan warna benang sesuai selera. Hasilnya benar-benar milikmu.',
  },
  {
    icon: HeartHandshake,
    title: 'Dibuat dengan Hati',
    text: 'Dirangkai satu per satu secara manual, dengan perhatian pada setiap detail kecilnya.',
  },
];

export default function About() {
  return (
    <section id="tentang" className="relative overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-20 top-10 h-56 w-56 rounded-full bg-butter/70 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal className="order-2 md:order-1">
            <div className="overflow-hidden rounded-5xl border-4 border-white shadow-lift">
              <Image
                src="https://images.pexels.com/photos/18609428/pexels-photo-18609428.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Aneka manik-manik dan hiasan warna-warni dalam mangkuk"
                width={940}
                height={650}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          </Reveal>
          <Reveal className="order-1 md:order-2" delay={100}>
            <span className="text-xs font-bold uppercase tracking-widest text-rose-deep">Tentang Kami</span>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Lebih dari Sekadar Gantungan Kunci
            </h2>
            <p className="mt-4 leading-relaxed text-forest-soft">
              Gantungan Kenangan menyediakan gantungan kunci custom nama yang dapat dipersonalisasi
              sepenuhnya sesuai keinginan pelanggan. Dari nama anak, nama pasangan, hingga kata
              favoritmu — semua bisa kita abadikan dalam rangkaian manik-manik yang ceria.
            </p>
            <p className="mt-3 leading-relaxed text-forest-soft">
              Bagi kami, produk ini bukan sekadar gantungan kunci. Ia adalah hadiah personal dan
              kenang-kenangan yang membawa senyum setiap kali digenggam. Selain produk jadi, kami
              juga menyediakan bahan-bahan mentah bagi kamu yang ingin merangkai sendiri di rumah.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <div className="h-full rounded-4xl border border-lavender bg-white p-6 shadow-soft transition-transform hover:-translate-y-1">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blush">
                  <v.icon className="h-5 w-5 text-forest" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-soft">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
