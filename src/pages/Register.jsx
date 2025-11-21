import React, { useState } from "react";
import { base44 } from "@/api/base44Client";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  async function handle(e) {
    e.preventDefault();
    try {
      await base44.auth.signup({ email, password });
      alert("Compte créé, connecte-toi.");
      window.location.href = "/login";
    } catch {
      alert("Erreur inscription");
    }
  }
  return (
    <form onSubmit={handle} className="max-w-md mx-auto p-4">
      <h1 className="text-xl font-semibold mb-4">S'inscrire</h1>
      <input className="w-full border p-2 mb-2" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <input type="password" className="w-full border p-2 mb-2" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mot de passe" />
      <button className="w-full bg-indigo-600 text-white p-2 rounded">Créer</button>
    </form>
  );
}
