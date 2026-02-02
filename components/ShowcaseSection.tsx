"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Image from "next/image";

const showcaseImages = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    alt: "Luxury villa exterior",
  },
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    alt: "Peaceful garden view",
  },
];

export default function ShowcaseSection() {
  return (
    <AnimatedSection className="py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Images */}
          <div className="space-y-6">
            {showcaseImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative h-80 rounded-lg overflow-hidden shadow-2xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-luxury-gold text-sm md:text-base font-semibold tracking-widest uppercase">
              Experience Excellence
            </p>
            
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-dark">
              Where Every Moment Becomes a Memory
            </h2>
            
            <p className="text-luxury-brown text-lg leading-relaxed">
              At THE TRANQUILITÉ, we believe that true luxury is found in the details. 
              From the moment you arrive, you&apos;ll be enveloped in an atmosphere of 
              refined elegance and warm hospitality.
            </p>
            
            <p className="text-luxury-brown text-lg leading-relaxed">
              Our commitment to excellence extends beyond beautiful spaces. We create 
              experiences that touch the soul, moments that linger long after you&apos;ve 
              returned home, and memories that become treasured stories.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="border-l-4 border-luxury-gold pl-4">
                <p className="font-playfair text-4xl font-bold text-luxury-dark mb-2">
                  100+
                </p>
                <p className="text-luxury-brown">Five-Star Reviews</p>
              </div>
              <div className="border-l-4 border-luxury-gold pl-4">
                <p className="font-playfair text-4xl font-bold text-luxury-dark mb-2">
                  24/7
                </p>
                <p className="text-luxury-brown">Concierge Service</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
