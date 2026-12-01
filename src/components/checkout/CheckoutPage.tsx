
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MessageCircle,
  ShoppingBag,
  Utensils,
  MapPin,
  Store,
} from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import { products } from "@/data/products";
import { createWhatsAppOrder } from "@/lib/whatsapp";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function CheckoutPage() {
  const { items } = useCart();

  const [deliveryMethod, setDeliveryMethod] =
    useState("Diantar ke alamat");

  const [error, setError] = useState("");

  const cartProducts = items.flatMap((item) => {
    const product = products.find(
      (product) => product.id === item.productId
    );

    if (!product) return [];

    return [{
      ...product,
      quantity: item.quantity,
      subtotal: product.price * item.quantity,
    }];
  });

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);

    const customer = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      address: String(formData.get("address") || "").trim(),
      deliveryMethod,
      notes: String(formData.get("notes") || "").trim(),
    };

    if (cartProducts.length === 0) {
      setError("Keranjang belanja masih kosong.");
      return;
    }

    if (!customer.name || !customer.phone) {
      setError("Mohon lengkapi nama dan nomor WhatsApp.");
      return;
    }

    if (
      deliveryMethod === "Diantar ke alamat" &&
      !customer.address
    ) {
      setError("Mohon masukkan alamat pengiriman.");
      return;
    }

    try {
      const whatsappUrl = createWhatsAppOrder(
        customer,
        items
      );

      window.location.href = whatsappUrl;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat membuat pesanan."
      );
    }
  };

  if (cartProducts.length === 0) {
    return (
      <main className="min-h-screen bg-[#F4E9D8] px-6 py-20">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#E3D2BD] bg-[#FFFCF7] p-10 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EFE2D0] text-[#8C5438]">
            <ShoppingBag size={38} />
          </div>

          <h1 className="mt-6 text-2xl font-bold text-[#3C3028]">
            Keranjang Masih Kosong
          </h1>

          <p className="mt-3 text-[#766456]">
            Tambahkan produk favoritmu terlebih dahulu sebelum checkout.
          </p>

          <Link
            href="/products"
            className="mt-7 inline-flex rounded-xl bg-[#8C5438] px-6 py-3 font-semibold text-white transition hover:bg-[#70432E]"
          >
            Mulai Belanja
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4E9D8] px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <Link
          href="/cart"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#8C5438] transition hover:text-[#70432E]"
        >
          <ArrowLeft size={18} />
          Kembali ke Keranjang
        </Link>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#C69B63]">
            Dapur Mak Enon
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#3C3028] md:text-4xl">
            Checkout Pesanan
          </h1>

          <p className="mt-3 text-[#766456]">
            Lengkapi informasi berikut untuk melanjutkan pesananmu.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-3">

          {/* Form Pelanggan */}
          <form
            onSubmit={handleSubmit}
            className="space-y-7 rounded-3xl border border-[#E3D2BD] bg-[#FFFCF7] p-6 md:p-8 lg:col-span-2"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#C69B63]">
                Data Pemesan
              </p>

              <h2 className="mt-2 text-xl font-bold text-[#3C3028]">
                Informasi Pelanggan
              </h2>

              <p className="mt-2 text-sm text-[#766456]">
                Masukkan informasi kontak yang bisa dihubungi.
              </p>
            </div>

            {/* Nama */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#3C3028]">
                Nama Lengkap *
              </label>

              <input
                type="text"
                name="name"
                required
                placeholder="Masukkan nama lengkap"
                className="w-full rounded-xl border border-[#E3D2BD] bg-white px-4 py-3 text-[#3C3028] outline-none transition placeholder:text-[#B4A18E] focus:border-[#8C5438] focus:ring-2 focus:ring-[#8C5438]/10"
              />
            </div>

            {/* WhatsApp */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#3C3028]">
                Nomor WhatsApp *
              </label>

              <input
                type="tel"
                name="phone"
                required
                placeholder="Contoh: 081234567890"
                className="w-full rounded-xl border border-[#E3D2BD] bg-white px-4 py-3 text-[#3C3028] outline-none transition placeholder:text-[#B4A18E] focus:border-[#8C5438] focus:ring-2 focus:ring-[#8C5438]/10"
              />

              <p className="mt-2 text-xs text-[#9B8068]">
                Pastikan nomor WhatsApp aktif agar mudah dihubungi.
              </p>
            </div>

            {/* Metode Pengambilan */}
            <div className="border-t border-[#E3D2BD] pt-7">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#C69B63]">
                Pengambilan Pesanan
              </p>

              <h2 className="mt-2 text-xl font-bold text-[#3C3028]">
                Metode Pengambilan
              </h2>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                    deliveryMethod === "Diantar ke alamat"
                      ? "border-[#8C5438] bg-[#EFE2D0]"
                      : "border-[#E3D2BD] bg-white hover:border-[#C69B63]"
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === "Diantar ke alamat"}
                    onChange={() =>
                      setDeliveryMethod("Diantar ke alamat")
                    }
                    className="mt-1 accent-[#8C5438]"
                  />

                  <span>
                    <MapPin size={22} className="mb-2 text-[#8C5438]" />

                    <span className="block text-sm font-semibold text-[#3C3028]">
                      Diantar ke alamat
                    </span>

                    <span className="mt-1 block text-xs text-[#766456]">
                      Pesanan dikirim ke lokasi kamu.
                    </span>
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                    deliveryMethod === "Ambil di toko"
                      ? "border-[#8C5438] bg-[#EFE2D0]"
                      : "border-[#E3D2BD] bg-white hover:border-[#C69B63]"
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={deliveryMethod === "Ambil di toko"}
                    onChange={() =>
                      setDeliveryMethod("Ambil di toko")
                    }
                    className="mt-1 accent-[#8C5438]"
                  />

                  <span>
                    <Store size={22} className="mb-2 text-[#8C5438]" />

                    <span className="block text-sm font-semibold text-[#3C3028]">
                      Ambil sendiri
                    </span>

                    <span className="mt-1 block text-xs text-[#766456]">
                      Ambil pesanan secara langsung.
                    </span>
                  </span>
                </label>

              </div>
            </div>

            {/* Alamat */}
            {deliveryMethod === "Diantar ke alamat" && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#3C3028]">
                  Alamat Pengiriman *
                </label>

                <textarea
                  name="address"
                  required
                  rows={4}
                  placeholder="Masukkan alamat lengkap, kecamatan, kota, dan kode pos."
                  className="w-full rounded-xl border border-[#E3D2BD] bg-white px-4 py-3 text-[#3C3028] outline-none transition placeholder:text-[#B4A18E] focus:border-[#8C5438] focus:ring-2 focus:ring-[#8C5438]/10"
                />
              </div>
            )}

            {/* Catatan */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#3C3028]">
                Catatan Pesanan
              </label>

              <textarea
                name="notes"
                rows={3}
                placeholder="Contoh: Pesanan untuk acara keluarga (opsional)"
                className="w-full rounded-xl border border-[#E3D2BD] bg-white px-4 py-3 text-[#3C3028] outline-none transition placeholder:text-[#B4A18E] focus:border-[#8C5438] focus:ring-2 focus:ring-[#8C5438]/10"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#8C5438] px-6 py-4 font-semibold text-white transition hover:bg-[#70432E]"
            >
              <MessageCircle size={20} />
              Lanjutkan ke WhatsApp
            </button>

            <p className="text-center text-xs leading-6 text-[#9B8068]">
              Pesanan belum dikonfirmasi sampai penjual menerima dan menyetujui detailnya melalui WhatsApp.
            </p>
          </form>

          {/* Ringkasan Pesanan */}
          <aside className="h-fit rounded-3xl border border-[#E3D2BD] bg-[#FFFCF7] p-6 md:p-7">

            <p className="text-sm font-semibold uppercase tracking-widest text-[#C69B63]">
              Pesanan Kamu
            </p>

            <h2 className="mt-2 text-xl font-bold text-[#3C3028]">
              Ringkasan Pesanan
            </h2>

            <div className="mt-7 space-y-5">
              {cartProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-3 border-b border-[#E3D2BD] pb-4"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#3C3028]">
                      {item.name}
                    </p>

                    <p className="mt-1 text-sm text-[#9B8068]">
                      {item.quantity} x {formatPrice(item.price)}
                    </p>
                  </div>

                  <p className="shrink-0 font-semibold text-[#3C3028]">
                    {formatPrice(item.subtotal)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[#E3D2BD] pt-5">
              <div className="flex justify-between gap-3">
                <span className="font-semibold text-[#3C3028]">
                  Total Belanja
                </span>

                <span className="text-lg font-bold text-[#8C5438]">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <p className="mt-4 text-xs leading-6 text-[#9B8068]">
                Ongkos kirim, jika ada, akan dikonfirmasi oleh penjual.
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3 rounded-2xl bg-[#EFE2D0] p-4">
              <Utensils size={25} className="shrink-0 text-[#8C5438]" />

              <p className="text-xs leading-5 text-[#766456]">
                Terima kasih telah memilih produk Dapur Mak Enon.
              </p>
            </div>

          </aside>

        </div>
      </div>
    </main>
  );
}
