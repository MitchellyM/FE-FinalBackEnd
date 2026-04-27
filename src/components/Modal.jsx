import { useCart } from "../context/CartContext";

export default function Modal({ item, onClose }) {
  if (!item) return null;

  const { addToCart } = useCart();
  const isOutOfStock = item.slot === 0;

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  const handleBooking = () => {
    if (!isOutOfStock) {
      addToCart(item);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg bg-dark-700 border border-white/8 rounded-2xl overflow-hidden animate-scale-in shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 text-gray-300 hover:text-white hover:bg-black/60 transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={item.image || "https://placehold.co/600x400/0d1a10/10b981?text=⛺"}
            alt={item.nama}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "https://placehold.co/600x400/0d1a10/10b981?text=⛺";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-700 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-heading font-bold text-xl text-white">
              {item.nama}
            </h2>
            {isOutOfStock ? (
              <span className="badge badge-sold-out flex-shrink-0">Habis</span>
            ) : (
              <span className="badge badge-available flex-shrink-0">
                Sisa {item.slot}
              </span>
            )}
          </div>

          <p className="text-emerald-400 font-bold text-2xl">
            {formatPrice(item.harga)}
            <span className="text-gray-500 text-sm font-normal ml-1">/hari</span>
          </p>

          <div className="divider" />

          <p className="text-gray-300 text-sm leading-relaxed">
            {item.deskripsi || "Tidak ada deskripsi untuk item ini."}
          </p>

          {/* Action */}
          <button
            onClick={handleBooking}
            disabled={isOutOfStock}
            className={`btn w-full mt-2 ${
              isOutOfStock ? "btn-disabled" : "btn-primary"
            }`}
          >
            {isOutOfStock ? (
              "Stok Habis"
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                Tambah ke Keranjang
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}