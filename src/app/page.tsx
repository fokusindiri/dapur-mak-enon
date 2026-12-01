
import TestimonialSlider from "@/components/home/TestimonialSlider";
import { cacheLife } from "next/cache";
import { business } from "@/config/business";
import { products } from "@/data/products";
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Headphones,
  Utensils,
} from "lucide-react";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");

  return new Date().getFullYear();
}

const benefits = [
  {
    icon: ShieldCheck,
    title: "Dibuat dengan Teliti",
    description:
      "Setiap kudapan dipersiapkan dengan perhatian pada kualitas dan rasa.",
  },
  {
    icon: Truck,
    title: "Pemesanan Mudah",
    description:
      "Hubungi kami melalui WhatsApp untuk melakukan pemesanan.",
  },
  {
    icon: Headphones,
    title: "Pelayanan Ramah",
    description:
      "Kami siap membantu kebutuhan pesananmu dengan sepenuh hati.",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default async function Home() {
  const currentYear = await getCurrentYear();

  const featuredProducts = products.filter(
    (product) =>
      product.featured && product.status !== "inactive"
  );

  return (
    <main className="min-h-screen bg-[#F4E9D8] text-[#3C3028]">
      {/* Hero */}
      <section className="overflow-hidden bg-[#F4E9D8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="mb-6 inline-block rounded-full border border-[#C69B63]/50 bg-[#EFE2D0] px-4 py-2 text-sm font-semibold text-[#8C5438]">
              Kudapan Khas Melayu
            </span>

            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#3C3028] md:text-6xl">
              Cita Rasa Melayu, Hangat di Setiap Sajian.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-[#766456]">
              {business.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="flex items-center gap-2 rounded-full bg-[#8C5438] px-7 py-4 font-semibold text-white transition hover:bg-[#70432E]"
              >
                Lihat Menu
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-[#C69B63] bg-transparent px-7 py-4 font-semibold text-[#8C5438] transition hover:bg-[#EFE2D0]"
              >
                Tentang Kami
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-[#766456]">
              <Utensils size={19} className="text-[#8C5438]" />
              <span>Aneka kue dan kudapan khas Melayu Belakang Padang</span>
            </div>
          </div>

          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#8C5438] p-8 md:min-h-[480px]">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#E8C99F]/30" />
            <div className="absolute -bottom-20 -left-12 h-72 w-72 rounded-full border border-[#E8C99F]/30" />

            <div className="relative max-w-sm text-center text-[#F4E9D8]">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#E8C99F]/60">
                <Utensils size={42} strokeWidth={1.2} />
              </div>

              <p className="mt-7 text-sm font-medium uppercase tracking-[0.25em] text-[#E8C99F]">
                Dapur Mak Enon
              </p>

              <h2 className="mt-3 text-3xl font-semibold leading-snug">
                Sajian Tradisi, Rasa Istimewa
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#F4E9D8]/80">
                Menghadirkan aneka kue dan kudapan untuk menemani
                momen istimewa bersama keluarga.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-[#E3D2BD] bg-[#EFE2D0]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div key={benefit.title} className="flex gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#8C5438] text-[#F4E9D8]">
                  <Icon size={26} />
                </div>

                <div>
                  <h3 className="font-bold text-[#3C3028]">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#766456]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#F4E9D8] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-semibold text-[#8C5438]">
                Dari Dapur Kami
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#3C3028] md:text-4xl">
                Kudapan Pilihan
              </h2>

              <p className="mt-3 text-[#766456]">
                Temukan aneka kue dan kudapan favoritmu.
              </p>
            </div>

            <Link
              href="/products"
              className="hidden items-center gap-2 font-semibold text-[#8C5438] sm:flex"
            >
              Lihat Semua
              <ArrowRight size={18} />
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.slice(0, 6).map((product) => (
                <div
                  key={product.id}
                  className="overflow-hidden rounded-2xl border border-[#E3D2BD] bg-[#FFFCF7] transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="block"
                  >
                    <div className="flex aspect-square items-center justify-center bg-[#EFE2D0]">
                      <div className="text-center text-[#8C5438]">
                        <ShoppingBag
                          className="mx-auto"
                          size={52}
                          strokeWidth={1.2}
                        />
                        <p className="mt-3 text-sm font-medium">
                          {product.name}
                        </p>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-sm text-[#9B8068]">
                        {product.category}
                      </p>

                      <h3 className="mt-2 font-bold text-[#3C3028]">
                        {product.name}
                      </h3>

                      <p className="mt-3 text-lg font-bold text-[#8C5438]">
                        {formatPrice(product.price)}
                      </p>

                      <span className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#8C5438] py-3 font-semibold text-white transition hover:bg-[#70432E]">
                        Lihat Produk
                        <ArrowRight size={17} />
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FFFCF7] px-6 py-16 text-center">
              <ShoppingBag
                className="mx-auto text-[#C69B63]"
                size={48}
              />

              <p className="mt-4 font-semibold text-[#3C3028]">
                Produk unggulan belum tersedia.
              </p>
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 font-semibold text-[#8C5438]"
            >
              Lihat Semua Produk
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[2rem] bg-[#8C5438] px-8 py-16 text-center text-[#F4E9D8] md:px-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#E8C99F]">
            Dapur Mak Enon
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Ada Kudapan Favorit yang Kamu Inginkan?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#F4E9D8]/80">
            Jelajahi pilihan menu kami dan pesan dengan mudah
            melalui WhatsApp.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F4E9D8] px-7 py-4 font-semibold text-[#8C5438] transition hover:bg-white"
          >
            Jelajahi Menu
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <TestimonialSlider />

      {/* Footer */}
      <footer className="border-t border-[#E3D2BD] bg-[#EFE2D0]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-10 sm:flex-row">
          <div>
            <p className="text-xl font-bold text-[#8C5438]">
              {business.name}
            </p>

            <p className="mt-2 text-sm text-[#766456]">
              {business.tagline}
            </p>
          </div>

          <p className="text-sm text-[#766456]">
            © {currentYear} {business.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
