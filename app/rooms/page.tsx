"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import RoomCard from "@/components/RoomCard";
import Image from "next/image";

const rooms = [
  {
    id: 1,
    name: "Serenity Suite",
    description: "A spacious sanctuary featuring floor-to-ceiling windows, a private terrace, and luxurious king-size bedding. Perfect for couples seeking ultimate relaxation.",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    features: ["King Bed", "Private Terrace", "Ocean View", "Spa Bathroom"],
  },
  {
    id: 2,
    name: "Tranquil Garden Villa",
    description: "Immerse yourself in nature with direct garden access, an outdoor shower, and a private plunge pool surrounded by tropical greenery.",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    features: ["Queen Bed", "Private Pool", "Garden View", "Outdoor Shower"],
  },
  {
    id: 3,
    name: "Harmony Family Suite",
    description: "Generously sized suite with separate living area, two bedrooms, and panoramic views. Ideal for families or small groups.",
    maxGuests: 4,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    features: ["2 Bedrooms", "Living Area", "Mountain View", "Kitchenette"],
  },
  {
    id: 4,
    name: "Blissful Penthouse",
    description: "Our crown jewel offering 360-degree views, a private rooftop terrace with infinity pool, and unmatched luxury throughout.",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    features: ["King Bed", "Rooftop Pool", "360° Views", "Butler Service"],
  },
  {
    id: 5,
    name: "Zen Retreat",
    description: "Minimalist elegance meets comfort in this Japanese-inspired suite with tatami elements, meditation space, and private zen garden.",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    features: ["King Bed", "Zen Garden", "Meditation Space", "Soaking Tub"],
  },
  {
    id: 6,
    name: "Paradise Bungalow",
    description: "Secluded beachfront bungalow with direct beach access, hammock terrace, and the soothing sounds of waves as your soundtrack.",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    features: ["King Bed", "Beach Access", "Ocean View", "Hammock Terrace"],
  },
];

export default function RoomsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1920&q=80"
          alt="Luxury Rooms & Suites"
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
            Rooms & Suites
          </h1>
          <p className="text-xl md:text-2xl font-light">
            Your personal sanctuary awaits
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
          Each of our meticulously designed rooms and suites offers a unique experience, 
          combining sophisticated elegance with the warmth of home. Discover your perfect 
          retreat among our collection of luxury accommodations.
        </motion.p>
      </AnimatedSection>

      {/* Rooms Grid */}
      <AnimatedSection className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {rooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>
      </AnimatedSection>

      {/* Additional Info */}
      <AnimatedSection className="py-20 px-4 md:px-8 bg-luxury-cream">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-playfair text-4xl md:text-5xl font-bold text-luxury-dark text-center mb-12"
          >
            All Rooms Include
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              "Premium Linens",
              "Smart TV",
              "Mini Bar",
              "Espresso Machine",
              "High-Speed WiFi",
              "Climate Control",
              "Luxury Toiletries",
              "24/7 Concierge",
            ].map((amenity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg text-center shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <p className="text-luxury-brown font-medium">{amenity}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
