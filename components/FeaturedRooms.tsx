"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Link from "next/link";
import Image from "next/image";
import { Users, ArrowRight } from "lucide-react";

const featuredRooms = [
  {
    id: 1,
    name: "Serenity Suite",
    description: "Experience ultimate luxury with panoramic views and private terrace.",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
  },
  {
    id: 2,
    name: "Tranquil Garden Villa",
    description: "Your private oasis with direct garden access and plunge pool.",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  },
  {
    id: 3,
    name: "Blissful Penthouse",
    description: "The crown jewel with 360° views and rooftop infinity pool.",
    maxGuests: 2,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
  },
];

export default function FeaturedRooms() {
  return (
    <AnimatedSection className="py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-luxury-gold text-sm md:text-base font-semibold tracking-widest uppercase mb-4"
          >
            Luxury Accommodations
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-luxury-dark mb-6"
          >
            Featured Rooms & Suites
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-luxury-brown text-lg md:text-xl max-w-3xl mx-auto"
          >
            Each room is a masterpiece of design, offering unparalleled comfort and stunning vistas.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {featuredRooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                    {room.name}
                  </h3>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-luxury-brown mb-4 leading-relaxed">
                  {room.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-luxury-gold">
                    <Users className="w-5 h-5" />
                    <span className="font-semibold">{room.maxGuests} Guests</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/rooms">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-luxury-gold text-white px-8 py-4 rounded-full font-semibold hover:bg-luxury-brown transition-colors duration-300 shadow-lg"
            >
              <span>View All Rooms</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
