
import Link from "next/link";
import { business } from "@/config/business";
import {
  MapPin,
  Mail,
  Clock,
} from "lucide-react";

const navigation = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/products" },
  { label: "Tentang Kami", href: "/about" },
  { label: "Kontak", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#E3D2BD] bg-[#3C3028] text-[#F4E9D8]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight text-[#F4E9D8]">
              {business.name}
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-[#D8C5AE]">
              {business.tagline}
            </p>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#D8C5AE]">
              {business.description}
            </p>

            {business.socialMedia.instagram && (
              <div className="mt-6">
                <h3 className="mb-4 text-sm font-semibold text-[#C69B63]">
                  Ikuti Sosial Media Kami
                </h3>

                <a
                  href={business.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Dapur Mak Enon"
                  title="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#806B57] text-[#F4E9D8] transition hover:border-[#C69B63] hover:bg-[#8C5438]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1" fill="currentColor" />
                  </svg>
                </a>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C69B63]">
              Navigasi
            </h3>

            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#D8C5AE] transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C69B63]">
              Informasi
            </h3>

            <div className="mt-5 space-y-4">
              {business.address && (
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[#C69B63]" />
                  <p className="text-sm leading-6 text-[#D8C5AE]">
                    {business.address}
                  </p>
                </div>
              )}

              {business.email && (
                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 shrink-0 text-[#C69B63]" />
                  <a
                    href={`mailto:${business.email}`}
                    className="break-all text-sm text-[#D8C5AE] transition hover:text-white"
                  >
                    {business.email}
                  </a>
                </div>
              )}

              {business.operatingHours?.length > 0 && (
                <div className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-[#C69B63]" />
                  <div className="space-y-2">
                    {business.operatingHours.map((item, index) => (
                      <p
                        key={index}
                        className="text-sm leading-6 text-[#D8C5AE]"
                      >
                        <span className="font-medium text-[#F4E9D8]">
                          {item.day}
                        </span>
                        <br />
                        {item.hours}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#665548] pt-6 text-center">
          <p className="text-xs leading-6 text-[#BCA995]">
            © 2026 {business.name}. Semua hak dilindungi.
          </p>
          <p className="mt-1 text-xs text-[#BCA995]">
            Dibuat dengan sepenuh hati.
          </p>
        </div>
      </div>
    </footer>
  );
}
