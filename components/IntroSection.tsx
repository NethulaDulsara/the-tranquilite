"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function IntroSection() {
  return (
    <AnimatedSection className="py-24 px-4 md:px-8 bg-luxury-cream">
      <div className="max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-luxury-gold text-sm md:text-base font-semibold tracking-widest uppercase mb-4"
        >
          Escape to Tranquility
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-luxury-dark mb-8"
        >
          A Sanctuary of Refined Elegance
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-luxury-brown text-lg md:text-xl leading-relaxed mb-6"
        >
          Nestled in a pristine paradise, THE TRANQUILITÉ offers an unparalleled 
          escape where every detail has been meticulously crafted to provide the 
          ultimate luxury experience. Here, time slows down, and serenity becomes 
          your constant companion.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
          className="text-luxury-brown text-lg md:text-xl leading-relaxed"
        >
          Immerse yourself in breathtaking views, world-class amenities, and 
          personalized service that anticipates your every need. This is more than 
          a destination—it&apos;s a transformative journey into peace and luxury.
        </motion.p>
      </div>
    </AnimatedSection>
  );
}
