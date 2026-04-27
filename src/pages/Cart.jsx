import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  const fmt = (p) => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",minimumFractionDigits:0}).format(p);

  if (cart.length === 0) {
    return (
      <div className="pt-24 pb-20">
        <div className="section-container flex flex-col items-center justify-center py-20 space-y-6">
          <div className="w-24 h-24 rounded-full bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/>
            </svg>
          </div>
          <h2 className="font-heading font-bold text-2xl text-white">Keranjang Kosong</h2>
          <p className="text-gray-400">Belum ada item di keranjang</p>
          <Link to="/produk" className="btn btn-primary px-6">Jelajahi Produk</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <div className="section-container">
        <h1 className="font-heading font-bold text-3xl text-white mb-2">Keranjang <span className="gradient-text">Sewa</span></h1>
        <p className="text-gray-400 mb-8">{totalItems} item di keranjang</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="glass-card p-4 md:p-5 flex gap-4 items-center hover:transform-none">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.image||"https://placehold.co/100/0d1a10/10b981?text=⛺"} alt={item.nama} className="w-full h-full object-cover" onError={e=>{e.target.src="https://placehold.co/100/0d1a10/10b981?text=⛺"}}/>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-semibold text-white text-sm truncate">{item.nama}</h3>
                  <p className="text-emerald-400 font-semibold text-sm mt-1">{fmt(item.harga)}<span className="text-gray-500 font-normal text-xs ml-1">/hari</span></p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={()=>item.quantity===1?removeFromCart(item.id):updateQuantity(item.id,item.quantity-1)} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all">
                    <span className="text-sm font-bold">{item.quantity===1?"✕":"−"}</span>
                  </button>
                  <span className="w-8 text-center font-semibold text-white text-sm">{item.quantity}</span>
                  <button onClick={()=>updateQuantity(item.id,item.quantity+1)} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all">
                    <span className="text-sm font-bold">+</span>
                  </button>
                </div>
                <p className="hidden sm:block text-white font-semibold text-sm w-28 text-right">{fmt(item.harga*item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-1">
            <div className="glass-card p-6 space-y-5 sticky top-24 hover:transform-none">
              <h3 className="font-heading font-semibold text-white text-lg">Ringkasan</h3>
              <div className="divider"/>
              <div className="flex justify-between text-sm"><span className="text-gray-400">Total Item</span><span className="text-white">{totalItems}</span></div>
              <div className="flex justify-between"><span className="text-gray-400 text-sm">Estimasi Total</span><span className="text-emerald-400 font-bold text-lg">{fmt(totalPrice)}</span></div>
              <p className="text-gray-500 text-xs">* Harga per hari sewa</p>
              <div className="divider"/>
              <Link to="/checkout" className="btn btn-primary w-full py-3">Checkout →</Link>
              <Link to="/produk" className="btn btn-secondary w-full text-xs">Lanjut Belanja</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
