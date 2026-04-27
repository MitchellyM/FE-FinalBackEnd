import { useCart } from "../context/CartContext";

export default function ItemCard({ item, onDetail }) {
  const { addToCart } = useCart();
  const isOutOfStock = item.slot === 0;

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  const truncate = (text, maxLen = 70) => {
    if (!text) return "";
    return text.length > maxLen ? text.slice(0, maxLen) + "..." : text;
  };

  return (
    <div className="glass-card overflow-hidden group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image || "https://placehold.co/400x300/0d1a10/10b981?text=⛺"}
          alt={item.nama}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.src = "https://placehold.co/400x300/0d1a10/10b981?text=⛺";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />

        {/* Badge */}
        <div className="absolute top-3 right-3">
          {isOutOfStock ? (
            <span className="badge badge-sold-out">Habis</span>
          ) : (
            <span className="badge badge-available">Sisa {item.slot}</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading font-semibold text-white text-base mb-1.5 leading-snug">
          {item.nama}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {truncate(item.deskripsi)}
        </p>

        {/* Price */}
        <p className="text-emerald-400 font-bold text-lg mb-4">
          {formatPrice(item.harga)}
          <span className="text-gray-500 text-xs font-normal ml-1">/hari</span>
        </p>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => onDetail(item)}
            className="btn btn-secondary flex-1 text-xs"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Detail
          </button>
          <button
            onClick={() => !isOutOfStock && addToCart(item)}
            disabled={isOutOfStock}
            className={`btn flex-1 text-xs ${
              isOutOfStock ? "btn-disabled" : "btn-primary"
            }`}
          >
            {isOutOfStock ? (
              "Habis"
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Booking
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}