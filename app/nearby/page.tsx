"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";

type NearbyPlace = {
  name: string;
  distance: string;
  type: string;
  description: string;
  image: string;
  highlight: string;
};

const nearbyPlaces: NearbyPlace[] = [
  {
    name: "Sunrise Beach Promenade",
    distance: "5 minutes walk",
    type: "Beach & Relaxation",
    description:
      "A serene stretch of white sand perfect for morning walks, sunrise views, and quiet reflection by the ocean.",
    image:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=900&q=80",
    highlight: "Best for sunrise walks and golden-hour photography.",
  },
  {
    name: "Cliffside Viewpoint",
    distance: "15 minutes drive",
    type: "Scenic Viewpoint",
    description:
      "A panoramic viewpoint overlooking the coastline, offering breathtaking sunsets and unobstructed ocean vistas.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900&q=80",
    highlight: "Perfect for sunset picnics and romantic evenings.",
  },
  {
    name: "Old Town Market Street",
    distance: "20 minutes drive",
    type: "Culture & Shopping",
    description:
      "A charming heritage street lined with local boutiques, cafés, and artisanal craft stores.",
    image:
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=900&q=80",
    highlight: "Discover local flavors, souvenirs, and hidden cafés.",
  },
  {
    name: "Lagoon Cruise & Mangroves",
    distance: "25 minutes drive",
    type: "Nature Experience",
    description:
      "A tranquil boat cruise through crystal-clear lagoons and lush mangrove forests rich with birdlife.",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900&q=80",
    highlight: "Ideal for nature lovers and photographers.",
  },
  {
    name: "Lighthouse Point Trail",
    distance: "30 minutes drive",
    type: "Light Hiking",
    description:
      "A gentle coastal trail leading to a historic lighthouse with sweeping 360° views of the bay.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80",
    highlight: "Light hike with rewarding vistas.",
  },
  {
    name: "Seafood Marina Boardwalk",
    distance: "18 minutes drive",
    type: "Dining & Leisure",
    description:
      "A stylish marina with waterfront restaurants, wine bars, and sunset cocktail lounges.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900&q=80",
    highlight: "Elegant waterfront dining and evening strolls.",
  },
];

export default function NearbyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1920&q=80"
          alt="Surroundings near THE TRANQUILITÉ"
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
            Explore Nearby
          </h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto">
            Discover handpicked experiences and destinations just moments away
            from THE TRANQUILITÉ.
          </p>
        </motion.div>
      </section>

      {/* Intro */}
      <AnimatedSection className="py-16 px-4 md:px-8 max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-luxury-brown text-lg md:text-xl leading-relaxed"
        >
          Whether you are drawn to quiet beaches, panoramic viewpoints, or
          vibrant local culture, the surroundings of THE TRANQUILITÉ offer a
          curated selection of memorable escapes within easy reach.
        </motion.p>
      </AnimatedSection>

      {/* Places Grid */}
      <AnimatedSection className="py-8 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {nearbyPlaces.map((place, index) => (
            <motion.article
              key={place.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={place.image}
                  alt={place.name}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end text-white">
                  <div>
                    <h2 className="font-playfair text-xl font-semibold">
                      {place.name}
                    </h2>
                    <p className="text-sm opacity-90">{place.type}</p>
                  </div>
                  <span className="text-xs bg-black/60 px-3 py-1 rounded-full border border-white/20">
                    {place.distance}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col gap-4 flex-1">
                <p className="text-luxury-brown leading-relaxed text-sm md:text-base">
                  {place.description}
                </p>
                <p className="text-xs md:text-sm font-semibold text-luxury-gold">
                  {place.highlight}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}

