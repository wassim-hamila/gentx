import React, { useState } from "react";
import ProductCard from "@/components/shop/ProductCard";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";

export default function Shop() {
  const [category, setCategory] = useState("all");
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("-created_date");

  const { data: products = [], isLoading } = useQuery(["products", category, sort], async () => {
    try { const r = await base44.items.list("Product", { sort }); return r?.data || []; } catch { return []; }
  });

  if (isLoading) return <div>Chargement...</div>;

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Boutique</h1>
          <p className="text-sm text-slate-600">Filtre & tri</p>
        </div>
        <div className="flex gap-2 items-center">
          <select value={category} onChange={e=>setCategory(e.target.value)} className="border px-2 py-1 rounded">
            <option value="all">Toutes catégories</option>
            <option value="mice">Souris</option>
            <option value="keyboards">Claviers</option>
            <option value="headsets">Casques</option>
          </select>
          <select value={sort} onChange={e=>setSort(e.target.value)} className="border px-2 py-1 rounded">
            <option value="-created_date">Nouveautés</option>
            <option value="-rating">Meilleures notes</option>
            <option value="price">Prix croissant</option>
            <option value="-price">Prix décroissant</option>
          </select>
          <div className="flex gap-1">
            <button onClick={()=>setView("grid")} className={`px-2 py-1 border rounded ${view==="grid"?"bg-slate-100":""}`}>Grid</button>
            <button onClick={()=>setView("list")} className={`px-2 py-1 border rounded ${view==="list"?"bg-slate-100":""}`}>List</button>
          </div>
        </div>
      </header>

      <section className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" : "space-y-4"}>
        {products.map(p => <ProductCard key={p.id} product={p} viewMode={view} />)}
      </section>
    </div>
  );
}
