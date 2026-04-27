import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";
import ItemCard from "../components/ItemCard";
import Modal from "../components/Modal";

export default function Home() {
  const [selected, setSelected] = useState(null);

  const { data: items, isLoading } = useQuery({
    queryKey: ["items"],
    queryFn: async () => {
      const res = await api.get("/items");
      return res.data;
    },
  });

  const previewItems = items?.slice(0, 6) || [];

  return (
    <div className="pt-16">
      {/* ═══════ HERO ═══════ */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-600/8 rounded-full blur-[100px]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        </div>

        <div className="section-container relative z-10 py-20">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-soft" />
              Sewa Peralatan Outdoor Terpercaya
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] animate-slide-up">
              Sewa Peralatan Camping{" "}
              <span className="gradient-text">Jadi Lebih Mudah</span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Tersedia berbagai perlengkapan camping berkualitas dengan harga
              terjangkau. Booking online, ambil langsung!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Link to="/produk" className="btn btn-primary px-8 py-3.5 text-base">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Lihat Produk
              </Link>
              <Link to="/contact" className="btn btn-secondary px-8 py-3.5 text-base">
                Hubungi Kami
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto mt-16 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            {[
              { value: "100+", label: "Peralatan" },
              { value: "500+", label: "Penyewaan" },
              { value: "4.9★", label: "Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading font-bold text-2xl md:text-3xl text-emerald-400">
                  {stat.value}
                </p>
                <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ═══════ */}
      <section className="py-20 md:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/5 to-transparent pointer-events-none" />
        <div className="section-container relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
              Tentang <span className="gradient-text">Rental Camping</span>
            </h2>
            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              Rental Camping adalah platform penyewaan peralatan camping yang
              memudahkan Anda menikmati petualangan outdoor tanpa harus membeli
              peralatan mahal. Kami menyediakan tenda, sleeping bag, carrier,
              kompor portable, dan berbagai perlengkapan lainnya dengan kondisi
              terawat dan harga bersahabat.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
              {[
                {
                  icon: "🏕️",
                  title: "Peralatan Lengkap",
                  desc: "Semua kebutuhan camping tersedia",
                },
                {
                  icon: "✅",
                  title: "Terawat & Bersih",
                  desc: "Selalu dicek sebelum disewakan",
                },
                {
                  icon: "💰",
                  title: "Harga Terjangkau",
                  desc: "Sewa hemat, petualangan maksimal",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="glass-card p-6 text-center space-y-3"
                >
                  <span className="text-3xl block">{feature.icon}</span>
                  <h3 className="font-heading font-semibold text-white text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ PRODUK TERBARU ═══════ */}
      <section className="py-20 md:py-28">
        <div className="section-container">
          <div className="text-center space-y-3 mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
              Produk <span className="gradient-text">Terbaru</span>
            </h2>
            <p className="text-gray-400 text-base max-w-lg mx-auto">
              Peralatan camping yang siap menemani petualangan Anda
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card overflow-hidden">
                  <div className="skeleton aspect-[4/3]" />
                  <div className="p-5 space-y-3">
                    <div className="skeleton h-5 w-3/4" />
                    <div className="skeleton h-4 w-full" />
                    <div className="skeleton h-8 w-1/3 mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {previewItems.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  onDetail={setSelected}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/produk" className="btn btn-secondary px-8 py-3">
              Lihat Semua Produk
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="py-20 md:py-28 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/8 rounded-full blur-[150px]" />
        </div>
        <div className="section-container relative">
          <div className="glass-card p-10 md:p-16 text-center space-y-6 max-w-2xl mx-auto border-emerald-500/10">
            <span className="text-4xl">🏔️</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
              Siap untuk Petualangan?
            </h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Jangan biarkan peralatan menghalangi petualanganmu. Sewa sekarang
              dan mulai jelajahi alam!
            </p>
            <Link to="/produk" className="btn btn-primary px-10 py-3.5 text-base inline-flex">
              Sewa Sekarang
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
