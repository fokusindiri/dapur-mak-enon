
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Utensils,
} from "lucide-react";

import { useCart } from "./CartProvider";
import { products } from "@/data/products";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    totalItems,
  } = useCart();

  const cartProducts = items
    .map((item) => {
      const product = products.find(
        (product) => product.id === item.productId
      );

      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity,
      };
    })
    .filter((item) => item !== null);

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  return (
    <main className="min-h-screen bg-[#F4E9D8] px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#8C5438] transition hover:text-[#70432E]"
        >
          <ArrowLeft size={18} />
          Kembali Belanja
        </Link>

        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#C69B63]">
            Dapur Mak Enon
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#3C3028] md:text-4xl">
            Keranjang Belanja
          </h1>

          <p className="mt-3 text-[#766456]">
            {totalItems} produk dalam keranjangmu
          </p>
        </div>

        {cartProducts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#E3D2BD] bg-[#FFFCF7] px-6 py-20 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EFE2D0] text-[#8C5438]">
              <ShoppingBag size={38} />
            </div>

            <h2 className="mt-6 text-xl font-bold text-[#3C3028]">
              Keranjang Masih Kosong
            </h2>

            <p className="mt-2 text-sm text-[#9B8068]">
              Yuk, temukan kue dan kudapan favoritmu.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex rounded-xl bg-[#8C5438] px-7 py-3 font-semibold text-white transition hover:bg-[#70432E]"
            >
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-3">

            {/* Daftar Produk */}
            <div className="space-y-4 lg:col-span-2">
              {cartProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-4 rounded-3xl border border-[#E3D2BD] bg-[#FFFCF7] p-5 sm:flex-row sm:items-center"
                >
                  {/* Placeholder Foto */}
                  <div className="flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#EFE2D0] text-[#8C5438] sm:w-28">
                    <Utensils size={38} strokeWidth={1.2} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#9B8068]">
                      {product.category}
                    </p>

                    <h3 className="mt-1 font-bold text-[#3C3028]">
                      {product.name}
                    </h3>

                    <p className="mt-2 font-bold text-[#8C5438]">
                      {formatPrice(product.price)}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      {/* Kontrol Jumlah */}
                      <div className="flex items-center rounded-xl border border-[#E3D2BD] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              product.id,
                              product.quantity - 1
                            )
                          }
                          className="p-2 text-[#8C5438] transition hover:bg-[#EFE2D0]"
                          aria-label="Kurangi jumlah"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="min-w-10 text-center text-sm font-semibold text-[#3C3028]">
                          {product.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              product.id,
                              product.quantity + 1
                            )
                          }
                          className="p-2 text-[#8C5438] transition hover:bg-[#EFE2D0]"
                          aria-label="Tambah jumlah"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="inline-flex items-center gap-1 text-sm text-red-600 transition hover:text-red-800"
                      >
                        <Trash2 size={16} />
                        Hapus
                      </button>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-[#9B8068]">
                      Subtotal
                    </p>

                    <p className="mt-1 font-bold text-[#3C3028]">
                      {formatPrice(product.subtotal)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Ringkasan Pesanan */}
            <aside className="h-fit rounded-3xl border border-[#E3D2BD] bg-[#FFFCF7] p-6 md:p-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#C69B63]">
                Pesanan Kamu
              </p>

              <h2 className="mt-2 text-xl font-bold text-[#3C3028]">
                Ringkasan Pesanan
              </h2>

              <div className="mt-7 flex justify-between text-sm text-[#766456]">
                <span>Total produk</span>
                <span>{totalItems} item</span>
              </div>

              <div className="mt-5 flex justify-between border-t border-[#E3D2BD] pt-5">
                <span className="font-semibold text-[#3C3028]">
                  Total Belanja
                </span>

                <span className="text-lg font-bold text-[#8C5438]">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-7 flex w-full items-center justify-center rounded-xl bg-[#8C5438] px-5 py-4 font-semibold text-white transition hover:bg-[#70432E]"
              >
                Lanjut Checkout
              </Link>

              <p className="mt-5 text-center text-xs leading-6 text-[#9B8068]">
                Ongkos kirim dan detail pesanan akan dikonfirmasi melalui WhatsApp.
              </p>
            </aside>

          </div>
        )}
      </div>
    </main>
  );
}
