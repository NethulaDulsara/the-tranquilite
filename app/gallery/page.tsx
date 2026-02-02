"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import GalleryGrid from "@/components/GalleryGrid";
import Image from "next/image";

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
          alt="Gallery"
          fill
          className="object-cover"
          priority
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center text-white px-4"
        >
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-4">
            Gallery
          </h1>
          <p className="text-xl md:text-2xl font-light">
            A visual journey through paradise
          </p>
        </motion.div>
      </section>

      {/* Intro Text */}
      <AnimatedSection className="py-16 px-4 md:px-8 max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-luxury-brown text-lg md:text-xl leading-relaxed"
        >
          Explore the beauty and elegance of THE TRANQUILITÉ through our curated 
          collection of images. Each photograph captures the essence of luxury, 
          tranquility, and natural beauty that defines our villa.
        </motion.p>
      </AnimatedSection>

      {/* Gallery Grid */}
      <AnimatedSection className="py-12 px-4 md:px-8">
        <GalleryGrid />
      </AnimatedSection>
    </div>
  );
}
