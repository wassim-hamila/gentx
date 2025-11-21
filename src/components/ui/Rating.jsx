import React from "react";

export default function Rating({ value = 0, max = 5 }) {
  const full = Math.round(value);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < full ? "currentColor" : "none"} stroke="currentColor" className={`text-yellow-400 ${i<full?"":"text-slate-300"}`}>
          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.402 8.176L12 18.897l-7.336 3.875 1.402-8.176L.132 9.21l8.2-1.192z"/>
        </svg>
      ))}
    </div>
  );
}

