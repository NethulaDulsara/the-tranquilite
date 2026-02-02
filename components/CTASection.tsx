"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { MessageCircle, Phone } from "lucide-react";
import Image from "next/image";

export default function CTASection() {
  return (
    <AnimatedSection className="relative py-32 px-4 md:px-8 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80"
          alt="Contact us"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-luxury-dark/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-luxury-gold text-sm md:text-base font-semibold tracking-widest uppercase mb-4"
        >
          Begin Your Journey
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
        >
          Ready to Experience Tranquility?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-xl md:text-2xl mb-12 font-light"
        >
          Contact us today and let us craft your perfect escape.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center space-x-3 bg-luxury-gold text-white px-8 py-4 rounded-full font-semibold hover:bg-luxury-brown transition-colors duration-300 shadow-2xl"
          >
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp Us</span>
          </motion.a>

          <motion.a
            href="tel:+1234567890"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center space-x-3 bg-white text-luxury-dark px-8 py-4 rounded-full font-semibold hover:bg-luxury-cream transition-colors duration-300 shadow-2xl"
          >
            <Phone className="w-5 h-5" />
            <span>Call Us</span>
          </motion.a>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
