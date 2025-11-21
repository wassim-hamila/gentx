import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export default function Admin() {
  const qc = useQueryClient();
  const { data: settings } = useQuery(["siteSettings"], async () => {
    try { return await base44.items.get("SiteSettings"); } catch { return {}; }
  });

  const [uploading, setUploading] = useState(false);

  async function uploadImage(e, field) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await base44.storage.upload(file);
      await base44.items.update("SiteSettings", settings.id, { [field]: res.url });
      qc.invalidateQueries(["siteSettings"]);
      alert("Image uploadée");
    } catch (err) {
      console.error(err);
      alert("Erreur upload");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Admin - Gestion du site</h1>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 border rounded">
          <h3 className="font-semibold mb-2">Hero slide</h3>
          <img src={settings?.hero_slide_1_image || "https://placehold.co/400x180"} alt="" className="w-full rounded mb-2" />
          <input type="file" onChange={(e)=>uploadImage(e, "hero_slide_1_image")} />
        </div>

        <div className="p-4 border rounded">
          <h3 className="font-semibold mb-2">Catégorie souris</h3>
          <img src={settings?.category_mice_image || "https://placehold.co/200x120"} alt="" className="w-full rounded mb-2" />
          <input type="file" onChange={(e)=>uploadImage(e, "category_mice_image")} />
        </div>
      </div>

      {uploading && <div className="mt-4">Upload en cours...</div>}
    </div>
  );
}
