import { KeyRound, MessageCircle, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import CustomPreview from './CustomPreview';

export default function Footer() {
  const waUrl =
    'https://wa.me/' +
    SITE_CONFIG.whatsappNumber +
    '?text=' +
    encodeURIComponent('Halo Gantungan Kenangan! Saya ingin bertanya tentang produk Anda.');

  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-blush blur-3xl" />
        <div className="absolute right-10 bottom-0 h-64 w-64 rounded-full bg-lavender blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush text-forest">
                <KeyRound className="h-5 w-5" />
              </span>
              <span className="font-serif text-xl font-semibold">{SITE_CONFIG.brand}</span>
            </div>
            <p className="mt-3 font-serif text-lg italic text-blush">{SITE_CONFIG.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/80">
              Kami membuat gantungan kunci custom nama dan menyediakan bahan-bahan DIY agar kamu
              bisa merangkai kenangan kecilmu sendiri. Setiap pesanan dikerjakan dengan tangan dan
              hati.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-forest transition-transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
                Chat WhatsApp
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/40 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                <Instagram className="h-4 w-4" />
                @{SITE_CONFIG.instagramUsername}
              </a>
            </div>
          </div>

          <div className="[&_input]:bg-white [&_input:focus]:border-blush [&_.rounded-3xl]:bg-white/10">
            <h3 className="font-serif text-xl font-semibold">Coba Dulu, Baru Pesan</h3>
            <p className="mb-4 mt-1 text-sm text-cream/80">
              Simulasikan nama dan warna manik favoritmu di sini.
            </p>
            <CustomPreview className="bg-white/95" />
          </div>
        </div>

        <div className="mt-12 border-t border-cream/20 pt-6 text-center text-xs text-cream/70">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.brand}. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}
