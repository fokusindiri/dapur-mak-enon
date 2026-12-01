
import { business } from "@/config/business";
import {
  MessageCircle,
  MapPin,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";

type SocialPlatform = "instagram" | "facebook" | "tiktok";

function getSocialProfile(platform: SocialPlatform, value: string) {
  const input = value.trim();

  if (!input) return null;

  const domains: Record<SocialPlatform, string> = {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    tiktok: "https://www.tiktok.com/@",
  };

  let url = input;

  if (!/^https?:\/\//i.test(url)) {
    const username = url.replace(/^@/, "").replace(/^\/+|\/+$/g, "");
    url = domains[platform] + username;
  }

  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return null;
    }

    const segments = parsedUrl.pathname.split("/").filter(Boolean);
    let username = segments[0] || "";

    if (platform === "tiktok") {
      username = username.replace(/^@/, "");
    }

    if (!username) return null;

    return {
      url: parsedUrl.toString(),
      username: "@" + decodeURIComponent(username),
    };
  } catch {
    return null;
  }
}

function SocialLogo({ platform }: { platform: SocialPlatform }) {
  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (platform === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M24 12a12 12 0 1 0-13.875 11.85v-8.38H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.532-4.668 1.312 0 2.686.234 2.686.234v2.953h-1.512c-1.49 0-1.954.925-1.954 1.874V12h3.328l-.532 3.47h-2.796v8.38A12.002 12.002 0 0 0 24 12" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.31V2h-3.48v13.67a2.89 2.89 0 0 1-2.89 2.89 2.89 2.89 0 1 1 2.89-2.89c0-.17-.02-.34-.05-.5v-3.55a6.37 6.37 0 1 0 3.53 5.68V9.38a8.27 8.27 0 0 0 4.84 1.56V7.46a4.85 4.85 0 0 1-1.07-.77Z" />
    </svg>
  );
}

export default function ContactPage() {
  const whatsappNumber = business.whatsapp.replace(/\D/g, "");

  const whatsappMessage = encodeURIComponent(
    "Halo " + business.name + ", saya ingin bertanya mengenai produk Anda."
  );

  const whatsappUrl = whatsappNumber
    ? "https://wa.me/" + whatsappNumber + "?text=" + whatsappMessage
    : "";

  const socialProfiles = [
    {
      platform: "instagram" as const,
      label: "Instagram",
      value: business.socialMedia.instagram,
    },
    {
      platform: "facebook" as const,
      label: "Facebook",
      value: business.socialMedia.facebook,
    },
    {
      platform: "tiktok" as const,
      label: "TikTok",
      value: business.socialMedia.tiktok,
    },
  ]
    .map((item) => ({
      ...item,
      profile: getSocialProfile(item.platform, item.value),
    }))
    .filter((item) => item.profile !== null);

  return (
    <main className="min-h-screen bg-[#F4E9D8]">
      {/* Hero */}
      <section className="border-b border-[#E3D2BD] bg-[#EFE2D0] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-semibold tracking-widest text-sm uppercase text-[#8C5438]">
            Dapur Mak Enon
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-tight text-[#3C3028] md:text-6xl">
            Kami Siap Membantu
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#766456] md:text-lg">
            Punya pertanyaan mengenai aneka kue dan kudapan kami?
            Jangan ragu untuk menghubungi Dapur Mak Enon.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">

          {/* Informasi Kontak */}
          <div className="rounded-3xl border border-[#E3D2BD] bg-[#FFFCF7] p-7 md:p-10">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#C69B63]">
              Mari Terhubung
            </p>

            <h2 className="mt-3 text-2xl font-bold text-[#3C3028]">
              Informasi Kontak
            </h2>

            <p className="mt-3 leading-7 text-[#766456]">
              Kami senang bisa membantu menjawab pertanyaan dan menerima pesanan kamu.
            </p>

            <div className="mt-8 space-y-7">
              {whatsappUrl && (
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EFE2D0] text-[#8C5438]">
                    <MessageCircle size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#3C3028]">
                      WhatsApp
                    </h3>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm text-[#8C5438] hover:underline"
                    >
                      Chat Sekarang
                    </a>
                  </div>
                </div>
              )}

              {business.email && (
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EFE2D0] text-[#8C5438]">
                    <Mail size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#3C3028]">
                      Email
                    </h3>

                    <a
                      href={"mailto:" + business.email}
                      className="mt-1 inline-block text-sm text-[#8C5438] hover:underline"
                    >
                      {business.email}
                    </a>
                  </div>
                </div>
              )}

              {business.address && (
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EFE2D0] text-[#8C5438]">
                    <MapPin size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#3C3028]">
                      Alamat
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#766456]">
                      {business.address}
                    </p>

                    {business.mapsUrl && (
                      <a
                        href={business.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#8C5438]"
                      >
                        Lihat Lokasi
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {socialProfiles.length > 0 && (
              <div className="mt-10 border-t border-[#E3D2BD] pt-8">
                <h3 className="font-semibold text-[#3C3028]">
                  Ikuti Media Sosial Kami
                </h3>

                <div className="mt-5 space-y-3">
                  {socialProfiles.map((item) => (
                    <a
                      key={item.platform}
                      href={item.profile!.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-[#E3D2BD] p-4 transition hover:border-[#C69B63] hover:bg-[#F4E9D8]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFE2D0] text-[#8C5438]">
                        <SocialLogo platform={item.platform} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-[#3C3028]">
                          {item.label}
                        </span>

                        <span className="block truncate text-sm text-[#9B8068]">
                          {item.profile!.username}
                        </span>
                      </span>

                      <ExternalLink
                        size={17}
                        className="text-[#9B8068]"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Jam Operasional */}
          <div className="flex flex-col rounded-3xl border border-[#E3D2BD] bg-[#FFFCF7] p-7 md:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFE2D0] text-[#8C5438]">
              <Clock size={27} />
            </div>

            <p className="mt-8 text-sm font-semibold tracking-widest uppercase text-[#C69B63]">
              Waktu Layanan
            </p>

            <h2 className="mt-3 text-2xl font-bold text-[#3C3028]">
              Jam Operasional
            </h2>

            <p className="mt-3 leading-7 text-[#766456]">
              Silakan hubungi kami pada jam operasional berikut.
            </p>

            <div className="mt-8 divide-y divide-[#E3D2BD]">
              {business.operatingHours.map((schedule) => (
                <div
                  key={schedule.day}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                >
                  <span className="font-semibold text-[#3C3028]">
                    {schedule.day}
                  </span>

                  <span className="text-sm text-[#766456]">
                    {schedule.hours}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-8">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6B3523] px-6 py-4 font-bold text-white shadow-md transition-all duration-200 hover:bg-[#4F271B] hover:shadow-lg"
                >
                  <MessageCircle size={19} />
                  Hubungi Dapur Mak Enon
                </a>
              )}

              <p className="mt-4 text-center text-xs leading-6 text-[#9B8068]">
                Pesanan khusus di luar jam operasional dapat dilakukan dengan sistem pre-order.
              </p>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
