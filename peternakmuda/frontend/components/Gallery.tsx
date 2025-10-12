"use client";
import { motion } from "framer-motion";
import React from "react";

const images = [
  "/gallery/peternak-ayam.jpg",
  "/gallery/peternak-kambing.jpg",
  "/gallery/peternak-sapi.jpg",
];

export default function Gallery() {
  return (
    <section className="py-12 px-4">
      <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
        Galeri Peternak Muda
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((src, idx) => (
          <motion.img
            key={idx}
            src={src}
            alt={`Galeri ${idx + 1}`}
            className="w-full h-56 object-cover rounded-lg shadow"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
          />
        ))}
      </div>
    </section>
  );
}