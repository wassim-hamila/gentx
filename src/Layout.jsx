import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Menu, Search, User, Heart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import NavbarMobile from "@/components/ui/NavbarMobile";

export default function Layout({ children }) {
  const cart = useCartStore(s => s.cart);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const count = cart.reduce((s, p) => s + (p.quantity || 1), 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className={`w-full z-40 transition-shadow ${isScrolled ? "shadow-md bg-white/90 backdrop-blur" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold animate-spin-slow">
              G
            </div>
            <span className="font-semibold text-lg">Kojji</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/shop" className="hover:text-indigo-600">Boutique</Link>
            <Link to="/admin" className="hover:text-indigo-600">Admin</Link>
            <Link to="/shop" className="px-3 py-1 border rounded">Promos</Link>
          </nav>

          <div className="flex items-center gap-3">
            <button aria-label="search" className="hidden md:inline-flex"><Search /></button>
            <Link to="/favorites" className="hidden md:inline-flex"><Heart /></Link>
            <Link to="/account" className="hidden md:inline-flex"><User /></Link>

            <Link to="/cart" className="relative inline-flex items-center px-3 py-2">
              <ShoppingCart />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(true)}><Menu /></button>
          </div>
        </div>
      </header>

      <NavbarMobile open={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">{children}</main>

      <footer className="bg-white border-t mt-8">
        <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold mb-2">Kojji</h4>
            <p className="text-sm text-slate-600">Boutique gaming & accessoires.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Aide</h4>
            <ul className="text-sm text-slate-600">
              <li>Livraison</li>
              <li>Retours</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Contact</h4>
            <p className="text-sm text-slate-600">contact@kojji.example</p>
          </div>
        </div>
        <div className="text-center py-4 text-sm text-slate-500 bg-slate-50">© {new Date().getFullYear()} Kojji — Tous droits réservés</div>
      </footer>
    </div>
  );
}
