import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const Gallery = () => {
  const STORAGE_KEY = "annadanaam-admin-data-v1";
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const load = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed?.gallery)) setImages(parsed.gallery);
      } catch {}
    };
    load();
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) load();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-gradient-primary py-16 text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Gallery</h1>
          <p className="text-white/90 mt-3">Moments of service, community, and joy.</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {images.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                className="mb-6 break-inside-avoid rounded-2xl overflow-hidden shadow-soft hover:shadow-deep transition-shadow"
              >
                <img
                  src={src}
                  alt="Gallery"
                  className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;


