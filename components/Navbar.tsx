'use client';

import { useEffect, useState } from 'react';
import { KeyRound, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#produk', label: 'Produk' },
  { href: '#tentang', label: 'Tentang Kami' },
  { href: '#cara-pemesanan', label: 'Cara Pemesanan' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const orderUrl =
    'https://wa.me/' +
    SITE_CONFIG.whatsappNumber +
    '?text=' +
    encodeURIComponent('Halo Gantungan Kenangan! Saya ingin bertanya tentang produk Anda.');

  return (
    <header
      className={
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ' +
        (scrolled ? 'bg-cream/95 shadow-soft backdrop-blur' : 'bg-cream/60 backdrop-blur-sm')
      }
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 md:py-4">
        <a href="#home" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush text-forest">
            <KeyRound className="h-5 w-5" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight sm:text-xl">
            {SITE_CONFIG.brand}
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-forest-soft transition-colors hover:text-rose-deep"
            >
              {link.label}
            </a>
          ))}
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream shadow-soft transition-transform hover:scale-105"
          >
            Pesan Sekarang
          </a>
        </div>

        <button
          type="button"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-lavender text-forest md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={
          'overflow-hidden bg-cream/95 backdrop-blur transition-all duration-300 md:hidden ' +
          (open ? 'max-h-80 border-t border-lavender' : 'max-h-0')
        }
      >
        <div className="flex flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-forest transition-colors hover:bg-lavender/50"
            >
              {link.label}
            </a>
          ))}
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-forest px-5 py-3 text-center text-sm font-semibold text-cream"
          >
            Pesan Sekarang
          </a>
        </div>
      </div>
    </header>
  );
}
