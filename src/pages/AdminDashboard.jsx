import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../api";

export default function AdminDashboard() {
  const queryClient = useQueryClient();
  const [actionLoading, setActionLoading] = useState(null);

  const { data: rentals, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin-rentals"],
    queryFn: async () => {
      const res = await api.get("/admin/rentals");
      return res.data;
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }) => {
      const res = await api.put(`/admin/rentals/${id}`, { status });
      return res.data;
    },
    onMutate: ({ id }) => setActionLoading(id),
    onSettled: () => {
      setActionLoading(null);
      queryClient.invalidateQueries({ queryKey: ["admin-rentals"] });
    },
  });

  const getStatusBadge = (status) => {
    const s = status?.toLowerCase();
    if (s === "approved") return <span className="badge bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">Selesai</span>;
    if (s === "rejected") return <span className="badge bg-red-500/10 text-red-400 border border-red-500/20">Dibatalkan</span>;
    return <span className="badge bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">Dipesan</span>;
  };

  return (
    <div className="pt-24 pb-20">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-heading font-bold text-3xl text-white">
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">Daftar booking & tracking penyewaan</p>
          </div>
          <button onClick={() => refetch()} className="btn btn-secondary text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
            Refresh
          </button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="glass-card p-8 hover:transform-none">
            <div className="space-y-4">
              {[1,2,3,4].map(i => <div key={i} className="skeleton h-14 w-full"/>)}
            </div>
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="glass-card p-8 text-center space-y-4 hover:transform-none">
            <p className="text-red-400">Gagal memuat data rental</p>
            <p className="text-gray-500 text-sm">{error?.message}</p>
            <button onClick={() => refetch()} className="btn btn-secondary">Coba Lagi</button>
          </div>
        )}

        {/* Table */}
        {!isLoading && !isError && rentals && (
          <>
            {rentals.length === 0 ? (
              <div className="glass-card p-12 text-center hover:transform-none">
                <span className="text-4xl block mb-3">📋</span>
                <p className="text-gray-400">Belum ada data penyewaan</p>
              </div>
            ) : (
              <div className="glass-card overflow-hidden hover:transform-none">
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/5">
                        <th className="text-left px-5 py-4 text-gray-500 text-xs uppercase tracking-wider font-medium">Kode Booking</th>
                        <th className="text-left px-5 py-4 text-gray-500 text-xs uppercase tracking-wider font-medium">Nama</th>
                        <th className="text-left px-5 py-4 text-gray-500 text-xs uppercase tracking-wider font-medium">No HP</th>
                        <th className="text-left px-5 py-4 text-gray-500 text-xs uppercase tracking-wider font-medium">Barang</th>
                        <th className="text-left px-5 py-4 text-gray-500 text-xs uppercase tracking-wider font-medium">Status</th>
                        <th className="text-right px-5 py-4 text-gray-500 text-xs uppercase tracking-wider font-medium">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rentals.map((r) => {
                        const isFinal = r.status === "approved" || r.status === "rejected";
                        return (
                        <tr key={r.id} className="border-b border-white/3 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-4 font-mono text-emerald-400 text-sm">{r.kode_booking}</td>
                          <td className="px-5 py-4 text-white text-sm">{r.nama}</td>
                          <td className="px-5 py-4 text-gray-400 text-sm">{r.no_hp}</td>
                          <td className="px-5 py-4 text-gray-300 text-sm">{r.item}</td>
                          <td className="px-5 py-4">{getStatusBadge(r.status)}</td>
                          <td className="px-5 py-4 text-right">
                            {isFinal ? (
                              <span className="text-gray-600 text-xs">Sudah diproses</span>
                            ) : (
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => updateStatus.mutate({ id: r.id, status: "approved" })}
                                disabled={actionLoading === r.id}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20"
                              >
                                ✓ Selesai
                              </button>
                              <button
                                onClick={() => updateStatus.mutate({ id: r.id, status: "rejected" })}
                                disabled={actionLoading === r.id}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20"
                              >
                                ✕ Batalkan
                              </button>
                            </div>
                            )}
                          </td>
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden p-4 space-y-3">
                  {rentals.map((r) => {
                    const isFinal = r.status === "approved" || r.status === "rejected";
                    return (
                    <div key={r.id} className="bg-white/3 rounded-xl p-4 space-y-3 border border-white/5">
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-emerald-400 text-sm">{r.kode_booking}</span>
                        {getStatusBadge(r.status)}
                      </div>
                      <div className="space-y-1 text-sm">
                        <p><span className="text-gray-500">Nama:</span> <span className="text-white">{r.nama}</span></p>
                        <p><span className="text-gray-500">HP:</span> <span className="text-gray-300">{r.no_hp}</span></p>
                        <p><span className="text-gray-500">Barang:</span> <span className="text-gray-300">{r.item}</span></p>
                      </div>
                      {isFinal ? (
                        <p className="text-gray-600 text-xs text-center pt-1">Sudah diproses</p>
                      ) : (
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => updateStatus.mutate({ id: r.id, status: "approved" })}
                          disabled={actionLoading === r.id}
                          className="flex-1 py-2 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        >
                          ✓ Selesai
                        </button>
                        <button
                          onClick={() => updateStatus.mutate({ id: r.id, status: "rejected" })}
                          disabled={actionLoading === r.id}
                          className="flex-1 py-2 rounded-lg text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20"
                        >
                          ✕ Batalkan
                        </button>
                      </div>
                      )}
                    </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
