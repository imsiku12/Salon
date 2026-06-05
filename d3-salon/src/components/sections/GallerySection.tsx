"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2 } from "lucide-react";

const categories = ["All", "Hair Transformations", "Color Work", "Bridal Styling", "Everyday Beauty"];

const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=1500&auto=format&fit=crop", category: "Color Work", alt: "Blonde Balayage" },
  { id: 2, src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1500&auto=format&fit=crop", category: "Hair Transformations", alt: "Short Bob Cut" },
  { id: 3, src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1500&auto=format&fit=crop", category: "Bridal Styling", alt: "Elegant Bridal Updo" },
  { id: 4, src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1500&auto=format&fit=crop", category: "Everyday Beauty", alt: "Natural Wavy Hair" },
  { id: 5, src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1500&auto=format&fit=crop", category: "Color Work", alt: "Vibrant Red Hair Color" },
  { id: 6, src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1500&auto=format&fit=crop", category: "Hair Transformations", alt: "Long Layers Haircut" },
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-24 scroll-mt-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase mb-4 block drop-shadow-[0_0_15px_rgba(255,100,100,0.8)]">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Our Work
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our gallery of stunning transformations, exquisite color work, and flawless styling crafted by our master artists.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "bg-secondary text-secondary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredImages.map((image) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={image.id}
                className="relative group overflow-hidden rounded-2xl cursor-pointer break-inside-avoid transition-all duration-300 shadow-[0_0_40px_rgba(255,100,100,0.4)] hover:shadow-[0_0_60px_rgba(255,100,100,0.6)]"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full mb-3 text-white">
                    <Maximize2 className="h-6 w-6" />
                  </div>
                  <span className="text-white font-medium text-lg text-center font-heading">{image.alt}</span>
                  <span className="text-white/80 text-sm uppercase tracking-wider mt-1">{image.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-black/50 p-2 rounded-full"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
