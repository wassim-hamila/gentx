import React from "react";
import { Link } from "react-router-dom";
import createPageUrl from "@/utils/createPageUrl";
import { useCartStore } from "@/store/cartStore";

export default function ProductCard({ product, viewMode = "grid" }) {
  const addToCart = useCartStore(s => s.addToCart);
  return (
    <div className={`border rounded p-3 ${viewMode==="list"?"flex items-center gap-4":""}`}>
      <Link to={createPageUrl(product.name, product.id)} className={`${viewMode==="list"?"w-32":"block"}`}>
        <img src={product.image_url || "https://placehold.co/400x300"} alt={product.name} className="w-full h-40 object-cover rounded"/>
      </Link>
      <div className={`${viewMode==="list"?"flex-1":""} mt-3`}>
        <Link to={createPageUrl(product.name, product.id)} className="font-semibold block">{product.name}</Link>
        <div className="text-sm text-slate-600">{product.brand}</div>
        <div className="mt-2 flex items-center justify-between">
          <div className="font-bold">{product.sale_price ? `${product.sale_price}€` : `${product.price}€`}</div>
          <button onClick={()=>addToCart({...product, id: product.id}, 1)} className="px-3 py-1 border rounded">Ajouter</button>
        </div>
      </div>
    </div>
  );
}
