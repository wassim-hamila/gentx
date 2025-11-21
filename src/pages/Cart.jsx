import React from "react";
import { useCartStore } from "@/store/cartStore";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCartStore();

  const subtotal = cart.reduce((s,p) => s + (p.sale_price || p.price || 0) * (p.quantity||1), 0);
  const discount = subtotal * 0.05;
  const total = subtotal - discount;

  if (!cart.length) return <div className="text-center py-12"><p>Ton panier est vide.</p><Link to="/shop" className="text-indigo-600 mt-3 inline-block">Aller à la boutique</Link></div>;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        {cart.map(item => (
          <div key={item.id} className="flex items-center gap-4 border-b py-4">
            <img src={item.image_url || "https://placehold.co/120x80"} className="w-24 h-16 object-cover rounded" alt=""/>
            <div className="flex-1">
              <div className="font-semibold">{item.name}</div>
              <div className="text-sm text-slate-600">{(item.sale_price || item.price) + "€"}</div>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" min={1} value={item.quantity} onChange={(e)=>updateQuantity(item.id, Math.max(1, +e.target.value||1))} className="w-20 border px-2 py-1 rounded"/>
              <button onClick={()=>removeFromCart(item.id)} className="text-sm text-red-500">Supprimer</button>
            </div>
          </div>
        ))}
      </div>

      <aside className="border p-4 rounded">
        <h3 className="font-semibold mb-2">Récapitulatif</h3>
        <div className="flex justify-between"><span>Sous-total</span><span>{subtotal.toFixed(2)}€</span></div>
        <div className="flex justify-between"><span>Réduction (5%)</span><span>-{discount.toFixed(2)}€</span></div>
        <div className="flex justify-between font-bold mt-3"><span>Total</span><span>{total.toFixed(2)}€</span></div>
        <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded">Passer la commande</button>
        <button onClick={clearCart} className="mt-2 w-full border py-2 rounded">Vider le panier</button>
      </aside>
    </div>
  );
}
