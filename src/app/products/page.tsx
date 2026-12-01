
import AddToCartButton from "@/components/cart/AddToCartButton";
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { products } from "@/data/products";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function ProductsPage() {
  const visibleProducts = products.filter(
    (product) => product.status !== "inactive"
  );

  const categories = [
    ...new Set(visibleProducts.map((product) => product.category)),
  ];

  return (
    <main className="min-h-screen bg-[#F4E9D8]">
      {/* Header Katalog */}
      <section className="border-b border-[#E3D2BD] bg-[#EFE2D0] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <span className="inline-block rounded-full border border-[#C69B63]/50 bg-[#F4E9D8] px-4 py-2 text-sm font-semibold text-[#8C5438]">
            Dapur Mak Enon
          </span>

          <h1 className="mt-5 text-4xl font-bold text-[#3C3028] md:text-5xl">
            Aneka Kue & Kudapan
          </h1>

          <p className="mt-4 max-w-xl leading-7 text-[#766456]">
            Jelajahi aneka kue dan kudapan khas Melayu Belakang Padang
            untuk menemani waktu santai dan momen istimewamu.
          </p>
        </div>
      </section>

      {/* Daftar Produk */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-[#8C5438]">
              Pilihan dari Dapur Kami
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#3C3028]">
              Katalog Produk
            </h2>

            <p className="mt-1 text-sm text-[#9B8068]">
              {visibleProducts.length} produk tersedia
            </p>
          </div>

          <Link
            href="/"
            className="text-sm font-semibold text-[#8C5438] hover:underline"
          >
            Kembali ke Beranda
          </Link>
        </div>

        {/* Kategori */}
        {categories.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-[#C69B63]/50 bg-[#EFE2D0] px-4 py-2 text-sm font-medium text-[#8C5438]"
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {/* Produk */}
        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-[#E3D2BD] bg-[#FFFCF7] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Link href={`/products/${product.slug}`}>
                  <div className="relative flex aspect-square items-center justify-center bg-[#EFE2D0]">
                    <div className="px-3 text-center text-[#8C5438]">
                      <ShoppingBag
                        className="mx-auto"
                        size={42}
                        strokeWidth={1.2}
                      />

                      <p className="mt-3 text-xs font-medium">
                        {product.name}
                      </p>
                    </div>

                    {product.status === "out_of_stock" && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#3C3028]/90 px-3 py-1 text-xs font-semibold text-white">
                        Stok Habis
                      </span>
                    )}
                  </div>

                  <div className="p-4 sm:p-5">
                    <p className="text-xs text-[#9B8068]">
                      {product.category}
                    </p>

                    <h3 className="mt-2 line-clamp-2 font-semibold text-[#3C3028]">
                      {product.name}
                    </h3>

                    <p className="mt-3 font-bold text-[#8C5438]">
                      {formatPrice(product.price)}
                    </p>

                    <span className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#EFE2D0] py-3 text-sm font-semibold text-[#8C5438] transition hover:bg-[#E3D2BD]">
                      Lihat Detail
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>

                {product.status === "available" && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                    <AddToCartButton productId={product.id} />
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#C69B63] bg-[#FFFCF7] py-20 text-center">
            <ShoppingBag
              className="mx-auto text-[#C69B63]"
              size={48}
            />

            <h3 className="mt-4 font-semibold text-[#3C3028]">
              Belum Ada Produk
            </h3>

            <p className="mt-2 text-sm text-[#766456]">
              Produk akan segera tersedia.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
