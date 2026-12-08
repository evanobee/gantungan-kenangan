'use client';

import Reveal from './Reveal';
import CustomPreview from './CustomPreview';

export default function CustomPreviewShowcase() {
  return (
    <section id="coba-nama" className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-1/4 top-0 h-52 w-52 rounded-full bg-butter/60 blur-3xl" />
        <div className="absolute left-8 bottom-0 h-44 w-44 rounded-full bg-blush/60 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-widest text-rose-deep">
              Fitur Simulasi
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Lihat Namamu Hidup Sebelum Dipesan
            </h2>
            <p className="mt-4 leading-relaxed text-forest-soft">
              Tidak perlu menebak lagi. Tuliskan namamu, pilih kombinasi warna manik favorit, dan
              lihat langsung bagaimana gantungan kunci custom-mu nantinya terlihat — semuanya
              secara real-time, sebelum kamu memesan.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-forest-soft">
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-deep" />
                Preview nama berubah seketika saat mengetik
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-deep" />
                Lima pilihan kombinasi warna manik-manik
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-deep" />
                Tampilan menyerupai manik asli, bukan sekadar teks
              </li>
            </ul>
            <a
              href="#produk"
              className="mt-6 inline-block rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream shadow-soft transition-transform hover:scale-105"
            >
              Pesan Milikmu Sekarang
            </a>
          </Reveal>
          <Reveal delay={120}>
            <CustomPreview />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
