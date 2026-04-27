import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";
import ItemCard from "../components/ItemCard";
import Modal from "../components/Modal";

export default function Produk() {
  const [selected, setSelected] = useState(null);

  const {
    data: items,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["items"],
    queryFn: async () => {
      const res = await api.get("/items");
      return res.data;
    },
  });

  return (
    <div className="pt-24 pb-20">
      <div className="section-container">
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-white">
            Semua <span className="gradient-text">Produk</span>
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            Pilih peralatan camping yang kamu butuhkan untuk petualangan
            selanjutnya
          </p>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="glass-card overflow-hidden">
                <div className="skeleton aspect-[4/3]" />
                <div className="p-5 space-y-3">
                  <div className="skeleton h-5 w-3/4" />
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-2/3" />
                  <div className="skeleton h-8 w-1/3 mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-2">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-red-400 font-medium">Gagal memuat data produk</p>
            <p className="text-gray-500 text-sm">{error?.message}</p>
            <button onClick={() => refetch()} className="btn btn-secondary mt-2">
              Coba Lagi
            </button>
          </div>
        )}

        {/* Items Grid */}
        {!isLoading && !isError && items && (
          <>
            {items.length === 0 ? (
              <div className="text-center py-20">
                <span className="text-5xl block mb-4">📦</span>
                <p className="text-gray-400 text-lg">
                  Belum ada produk tersedia
                </p>
              </div>
            ) : (
              <>
                <p className="text-gray-500 text-sm mb-6">
                  Menampilkan {items.length} produk
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {items.map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      onDetail={setSelected}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      <Modal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
