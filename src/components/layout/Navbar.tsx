
"use client";

import Link from "next/link";
import {
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

import { business } from "@/config/business";
import { useCart } from "@/components/cart/CartProvider";

const navigation = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/products" },
  { label: "Tentang Kami", href: "/about" },
  { label: "Kontak", href: "/contact" },
];

export default function Navbar() {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3D2BD] bg-[#FFFCF7]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-[#E3D2BD] bg-[#F4E9D8] text-lg font-bold text-[#8C5438]">
            {business.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={business.logo}
                alt={business.name}
                className="h-full w-full object-contain"
              />
            ) : (
              business.name.charAt(0)
            )}
          </div>

          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-[#3C3028] sm:text-lg">
              {business.name}
            </span>
            <span className="hidden text-[10px] tracking-wider text-[#8C5438] sm:block">
              KUE & KUDAPAN KHAS MELAYU
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#665548] transition-colors duration-200 hover:text-[#8C5438]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3D2BD] bg-[#FFFCF7] text-[#8C5438] transition hover:border-[#8C5438] hover:bg-[#F4E9D8]"
            aria-label={`Keranjang, ${totalItems} item`}
          >
            <ShoppingCart size={21} />

            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8C5438] px-1 text-xs font-bold text-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3D2BD] text-[#8C5438] transition hover:bg-[#F4E9D8] md:hidden"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="border-t border-[#E3D2BD] bg-[#FFFCF7] px-6 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#665548] transition hover:bg-[#F4E9D8] hover:text-[#8C5438]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
