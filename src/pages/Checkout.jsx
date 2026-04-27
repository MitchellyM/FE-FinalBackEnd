import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { api } from "../api";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nama: "", no_hp: "", tanggal_sewa: "", durasi: 1, metode_pembayaran: "offline" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const fmt = (p) => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",minimumFractionDigits:0}).format(p);

  if (cart.length === 0 && !result) {
    return (
      <div className="pt-24 pb-20">
        <div className="section-container flex flex-col items-center justify-center py-20 space-y-4">
          <span className="text-5xl">🛒</span>
          <h2 className="font-heading font-bold text-2xl text-white">Keranjang Kosong</h2>
          <p className="text-gray-400">Tambah item dulu sebelum checkout</p>
          <button onClick={() => navigate("/produk")} className="btn btn-primary px-6">Lihat Produk</button>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="pt-24 pb-20">
        <div className="section-container flex flex-col items-center justify-center py-20">
          <div className="glass-card p-8 md:p-12 max-w-md w-full text-center space-y-6 hover:transform-none">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <h2 className="font-heading font-bold text-2xl text-white">Booking Berhasil! 🎉</h2>
            <div className="space-y-3">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                <p className="text-gray-400 text-xs mb-1">Kode Booking Anda</p>
                <p className="text-emerald-400 font-bold text-2xl font-mono tracking-wider">{result.kode_booking}</p>
              </div>
            </div>

            <div className="bg-white/3 border border-white/6 rounded-xl p-4 text-left space-y-3">
              <p className="text-white text-sm font-semibold">Langkah selanjutnya:</p>
              <ol className="text-gray-400 text-sm space-y-2 list-decimal list-inside">
                <li>Simpan / screenshot kode booking di atas</li>
                <li>Datang ke toko kami pada tanggal sewa</li>
                <li>Tunjukkan kode booking kepada petugas</li>
                <li>Lakukan pembayaran & ambil barang</li>
              </ol>
            </div>

            <p className="text-gray-500 text-xs">Butuh bantuan? Hubungi kami via WhatsApp di halaman Kontak.</p>
            <button onClick={() => navigate("/")} className="btn btn-primary w-full py-3">Kembali ke Beranda</button>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.nama || !form.no_hp || !form.tanggal_sewa || !form.durasi) {
      setError("Semua field harus diisi");
      return;
    }
    setLoading(true);
    try {
      // Submit each item in cart
      let lastResult = null;
      for (const item of cart) {
        const res = await api.post("/rent", {
          nama: form.nama,
          no_hp: form.no_hp,
          item_id: item.id,
          tanggal_sewa: form.tanggal_sewa,
          durasi: parseInt(form.durasi),
          metode_pembayaran: form.metode_pembayaran,
        });
        lastResult = res.data;
      }
      setResult(lastResult);
      clearCart();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal melakukan booking. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-20">
      <div className="section-container">
        <h1 className="font-heading font-bold text-3xl text-white mb-8">
          <span className="gradient-text">Checkout</span>
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-5 hover:transform-none">
              <h3 className="font-heading font-semibold text-white text-lg">Data Penyewa</h3>
              {error && <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-red-400 text-sm">{error}</div>}
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-1.5">Nama Lengkap</label>
                  <input name="nama" value={form.nama} onChange={handleChange} placeholder="Masukkan nama lengkap" className="input-field" required/>
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1.5">No. HP / WhatsApp</label>
                  <input name="no_hp" value={form.no_hp} onChange={handleChange} placeholder="08xxxxxxxxxx" className="input-field" required/>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1.5">Tanggal Sewa</label>
                    <input type="date" name="tanggal_sewa" value={form.tanggal_sewa} onChange={handleChange} className="input-field" required/>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1.5">Durasi (hari)</label>
                    <input type="number" name="durasi" value={form.durasi} onChange={handleChange} min="1" className="input-field" required/>
                  </div>
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1.5">Metode Pembayaran</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => setForm({...form, metode_pembayaran: "offline"})} className={`p-3 rounded-xl border text-sm font-medium transition-all ${form.metode_pembayaran === "offline" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" : "border-white/8 bg-white/3 text-gray-400 hover:bg-white/5"}`}>
                      💵 Offline
                    </button>
                    <button type="button" disabled className="p-3 rounded-xl border border-white/5 bg-white/2 text-gray-600 text-sm cursor-not-allowed relative">
                      💳 Online
                      <span className="absolute -top-2 -right-2 text-[10px] bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full border border-yellow-500/20">Coming Soon</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="divider"/>
              <button type="submit" disabled={loading} className={`btn w-full py-3 ${loading ? "btn-disabled" : "btn-primary"}`}>
                {loading ? (
                  <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Memproses...</>
                ) : "Konfirmasi Booking"}
              </button>
            </form>
          </div>
          {/* Summary */}
          <div>
            <div className="glass-card p-6 space-y-4 sticky top-24 hover:transform-none">
              <h3 className="font-heading font-semibold text-white text-lg">Pesanan</h3>
              <div className="divider"/>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.image||"https://placehold.co/40/0d1a10/10b981?text=⛺"} alt={item.nama} className="w-full h-full object-cover"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm truncate">{item.nama}</p>
                      <p className="text-gray-500 text-xs">x{item.quantity}</p>
                    </div>
                    <p className="text-emerald-400 text-sm font-semibold">{fmt(item.harga * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="divider"/>
              <div className="flex justify-between">
                <span className="text-gray-400">Total/hari</span>
                <span className="text-emerald-400 font-bold text-lg">{fmt(totalPrice)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
