import React from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

export default function NavbarMobile({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40" onClick={onClose}>
      <div className="absolute right-0 top-0 w-72 h-full bg-white p-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Menu</h3>
          <button onClick={onClose}><X /></button>
        </div>
        <nav className="flex flex-col gap-3">
          <Link to="/" onClick={onClose}>Accueil</Link>
          <Link to="/shop" onClick={onClose}>Boutique</Link>
          <Link to="/cart" onClick={onClose}>Panier</Link>
          <Link to="/admin" onClick={onClose}>Admin</Link>
        </nav>
      </div>
    </div>
  );
}
