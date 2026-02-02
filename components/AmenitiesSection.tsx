"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Wifi, Coffee, Waves, Dumbbell, Utensils, Sparkles, Wind, Shield } from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "Stay connected with complimentary fiber-optic internet throughout the property.",
  },
  {
    icon: Waves,
    title: "Infinity Pool",
    description: "Relax in our stunning infinity pool with panoramic views.",
  },
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "Savor gourmet cuisine prepared by our world-class chefs.",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "State-of-the-art equipment for your wellness routine.",
  },
  {
    icon: Sparkles,
    title: "Spa Services",
    description: "Indulge in rejuvenating treatments and massages.",
  },
  {
    icon: Coffee,
    title: "24/7 Concierge",
    description: "Our dedicated team is always at your service.",
  },
  {
    icon: Wind,
    title: "Climate Control",
    description: "Perfect temperature in every room, year-round.",
  },
  {
    icon: Shield,
    title: "Private & Secure",
    description: "Your safety and privacy are our top priorities.",
  },
];

export default function AmenitiesSection() {
  return (
    <AnimatedSection className="py-24 px-4 md:px-8 bg-luxury-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-luxury-gold text-sm md:text-base font-semibold tracking-widest uppercase mb-4"
          >
            World-Class Facilities
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-luxury-dark mb-6"
          >
            Luxury Amenities
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-luxury-brown text-lg md:text-xl max-w-3xl mx-auto"
          >
            Every detail designed to exceed your expectations and enhance your stay.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-lg text-center shadow-md hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-luxury-gold/10 rounded-full mb-4"
              >
                <amenity.icon className="w-8 h-8 text-luxury-gold" />
              </motion.div>
              
              <h3 className="font-playfair text-xl font-semibold text-luxury-dark mb-3">
                {amenity.title}
              </h3>
              
              <p className="text-luxury-brown leading-relaxed">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
