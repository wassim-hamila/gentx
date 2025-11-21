import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useCartStore } from "@/store/cartStore";
import Rating from "@/components/ui/Rating";

export default function Product() {
  const { id } = useParams();
  const prodId = id?.split("-")[0] || id;
  const { data: product, isLoading } = useQuery(["product", prodId], async () => {
    try { return await base44.items.get("Product", prodId); } catch { return null; }
  });

  const addToCart = useCartStore(s => s.addToCart);
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);

  if (isLoading) return <div>Chargement produit...</div>;
  if (!product) return <div>Produit introuvable</div>;

  const colors = product.colors || [];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <img src={product.image_url || "https://placehold.co/600x400"} alt={product.name} className="w-full rounded" />
        <div className="mt-2 flex gap-2">
          {(product.gallery || []).map((g, i) => (
            <img key={i} src={g} alt="" className="w-20 h-20 object-cover rounded"/>
          ))}
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <div className="flex items-center gap-3 mt-2">
          <Rating value={product.rating || 0} />
          <div className="text-sm text-slate-600">({product.reviews_count || 0})</div>
        </div>

        <p className="mt-4 text-xl font-bold">{product.sale_price ? `${product.sale_price}€` : `${product.price}€`}</p>
        <p className="mt-4 text-slate-700">{product.description}</p>

        <div className="mt-4">
          <label className="block text-sm mb-1">Couleur</label>
          <div className="flex gap-2">
            {colors.length ? colors.map(c => (
              <button key={c} onClick={()=>setSelectedColor(c)} className={`w-8 h-8 rounded-full border ${selectedColor===c ? "ring-2 ring-offset-2" : ""}`} style={{backgroundColor: c}} />
            )) : <div className="text-sm text-slate-500">Aucune couleur</div>}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <input type="number" min={1} value={qty} onChange={(e)=>setQty(Math.max(1, +e.target.value || 1))} className="w-20 border px-2 py-1 rounded"/>
          <button onClick={()=>addToCart({...product, id: product.id}, qty)} className="px-4 py-2 bg-indigo-600 text-white rounded">Ajouter au panier</button>
        </div>

      </div>
    </div>
  );
}
