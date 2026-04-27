import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-white/5 mt-auto">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⛺</span>
              <span className="font-heading font-bold text-xl text-white">
                Rental Camping
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Menyediakan peralatan camping berkualitas untuk petualangan outdoor
              Anda. Sewa mudah, harga terjangkau, perlengkapan terawat.
            </p>
          </div>

          {/* Navigasi */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider">
              Navigasi
            </h4>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/"
                className="text-gray-400 hover:text-emerald-400 text-sm transition-colors w-fit"
              >
                Beranda
              </Link>
              <Link
                to="/produk"
                className="text-gray-400 hover:text-emerald-400 text-sm transition-colors w-fit"
              >
                Produk
              </Link>
              <Link
                to="/contact"
                className="text-gray-400 hover:text-emerald-400 text-sm transition-colors w-fit"
              >
                Kontak
              </Link>
              <div className="h-px bg-white/5 my-1" />
              <Link
                to="/admin"
                className="text-gray-600 hover:text-gray-400 text-xs transition-colors w-fit"
              >
                Admin Panel
              </Link>
            </div>
          </div>

          {/* Kontak */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider">
              Hubungi Kami
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-gray-400 hover:text-emerald-400 text-sm transition-colors"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                +62 812-3456-7890
              </a>
              <a
                href="mailto:rentalcamping@gmail.com"
                className="flex items-center gap-2.5 text-gray-400 hover:text-emerald-400 text-sm transition-colors"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                rentalcamping@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="divider mt-10 mb-6" />
        <p className="text-center text-gray-500 text-xs">
          © {new Date().getFullYear()} Rental Camping. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
