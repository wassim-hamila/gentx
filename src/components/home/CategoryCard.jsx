import React from "react";
import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <Link to={`/shop?category=${category.id}`} className="block text-center p-3 bg-white border rounded">
      <div className="w-full h-24 mb-2">
        <img src={category.image || "https://placehold.co/300x200"} className="w-full h-full object-cover rounded" alt={category.name}/>
      </div>
      <div className="font-semibold">{category.name}</div>
    </Link>
  );
}
