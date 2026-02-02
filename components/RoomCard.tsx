"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Users, Check } from "lucide-react";

interface Room {
  id: number;
  name: string;
  description: string;
  maxGuests: number;
  image: string;
  features: string[];
}

interface RoomCardProps {
  room: Room;
  index: number;
}

export default function RoomCard({ room, index }: RoomCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-80 overflow-hidden">
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Guest Count Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center space-x-2">
          <Users className="w-4 h-4 text-luxury-gold" />
          <span className="text-luxury-dark font-semibold">
            {room.maxGuests} {room.maxGuests === 1 ? "Guest" : "Guests"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-playfair text-2xl md:text-3xl font-bold text-luxury-dark mb-3">
          {room.name}
        </h3>
        
        <p className="text-luxury-brown text-lg leading-relaxed mb-6">
          {room.description}
        </p>

        {/* Features */}
        <div className="space-y-2">
          <p className="font-semibold text-luxury-dark mb-3">Features:</p>
          <div className="grid grid-cols-2 gap-2">
            {room.features.map((feature, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                <span className="text-luxury-brown text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
