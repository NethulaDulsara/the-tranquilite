"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const reviews = [
  {
    name: "Isabella M.",
    country: "United Kingdom",
    text: "From the moment we arrived, we felt completely at peace. The views, the service, and the attention to detail were beyond anything we have experienced before.",
    stayType: "Couple’s Retreat",
  },
  {
    name: "Arjun & Family",
    country: "India",
    text: "Every space feels thoughtfully designed and incredibly calming. Our children loved the pool, and we loved the quiet moments watching the sunset together.",
    stayType: "Family Escape",
  },
  {
    name: "Sofia R.",
    country: "Spain",
    text: "THE TRANQUILITÉ is a place you carry in your heart long after you leave. The staff made us feel genuinely cared for at every step.",
    stayType: "Solo Getaway",
  },
];

export default function ReviewsSection() {
  return (
    <AnimatedSection className="py-24 px-4 md:px-8 bg-luxury-cream">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-luxury-gold text-sm md:text-base font-semibold tracking-widest uppercase mb-4"
        >
          What Our Guests Say
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-playfair text-4xl md:text-5xl font-bold text-luxury-brown mb-4"
        >
          We take pride in serving our guests with the best experience.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          viewport={{ once: true }}
          className="text-luxury-brown/80 text-lg md:text-xl max-w-3xl mx-auto"
        >
          Read what they say.
        </motion.p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        {reviews.map((review, index) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-7 flex flex-col justify-between border border-luxury-olive/30"
          >
            <p className="text-left text-luxury-brown leading-relaxed mb-6 text-sm md:text-base">
              “{review.text}”
            </p>
            <div className="text-left">
              <p className="font-playfair text-lg font-semibold text-luxury-brown">
                {review.name}
              </p>
              <p className="text-xs uppercase tracking-widest text-luxury-brown/70">
                {review.stayType} • {review.country}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}

