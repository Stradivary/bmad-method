"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type GalleryItem = {
  id: number;
  title: string;
  image: string;
  description: string;
};

export default function Gallery() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchGallery() {
      try {
        const res = await fetch("/api/gallery");
        if (!res.ok) throw new Error("Gagal mengambil data gallery");
        const data = await res.json();
        setGallery(data);
      } catch (err: any) {
        setError(err.message || "Terjadi kesalahan");
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  if (loading) return <div className="text-center py-8">Memuat galeri...</div>;
  if (error) return <div className="text-center text-red-600 py-8">{error}</div>;

  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-green-700 mb-8 text-center">
        Galeri Peternak Muda
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow p-4 flex flex-col items-center"
          >
            <motion.img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover rounded mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            />
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-gray-600 text-center">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}