"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80"
          alt="About THE TRANQUILITÉ"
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
            Our Story
          </h1>
          <p className="text-xl md:text-2xl font-light">
            A sanctuary of peace and luxury
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <AnimatedSection className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-dark mb-6">
              THE TRANQUILITÉ
            </h2>
            <p className="text-luxury-brown text-lg mb-6 leading-relaxed">
              Nestled in a serene landscape where time slows down and luxury meets nature, 
              THE TRANQUILITÉ was born from a vision to create an unparalleled sanctuary 
              for those seeking respite from the world.
            </p>
            <p className="text-luxury-brown text-lg mb-6 leading-relaxed">
              Our philosophy is simple yet profound: true luxury lies not in excess, 
              but in the perfect balance of comfort, privacy, and connection with nature. 
              Every corner of our villa has been thoughtfully designed to evoke a sense 
              of calm and wellbeing.
            </p>
            <p className="text-luxury-brown text-lg leading-relaxed">
              We believe that the most precious gift we can offer is peace—a place where 
              you can disconnect from the chaos and reconnect with yourself, surrounded 
              by beauty and tranquility.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
              alt="Luxury villa interior"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Philosophy Section */}
      <AnimatedSection className="py-20 px-4 md:px-8 bg-luxury-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl order-2 md:order-1"
            >
              <Image
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
                alt="Nature and tranquility"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-dark mb-6">
                Our Philosophy
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-playfair text-2xl font-semibold text-luxury-gold mb-3">
                    Tranquility
                  </h3>
                  <p className="text-luxury-brown text-lg leading-relaxed">
                    We create spaces that nurture the soul, where silence is golden 
                    and every moment invites reflection and peace.
                  </p>
                </div>
                <div>
                  <h3 className="font-playfair text-2xl font-semibold text-luxury-gold mb-3">
                    Nature
                  </h3>
                  <p className="text-luxury-brown text-lg leading-relaxed">
                    Our villa harmonizes with its natural surroundings, offering 
                    breathtaking views and a deep connection to the earth.
                  </p>
                </div>
                <div>
                  <h3 className="font-playfair text-2xl font-semibold text-luxury-gold mb-3">
                    Privacy
                  </h3>
                  <p className="text-luxury-brown text-lg leading-relaxed">
                    Your sanctuary is yours alone. We ensure complete privacy and 
                    discretion, allowing you to truly unwind.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Values Section */}
      <AnimatedSection className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-playfair text-4xl md:text-5xl font-bold text-luxury-dark mb-16"
          >
            What Sets Us Apart
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Exceptional Service",
                description: "Our dedicated team anticipates your every need with grace and professionalism.",
              },
              {
                title: "Timeless Design",
                description: "Every detail has been curated to create an atmosphere of refined elegance.",
              },
              {
                title: "Sustainable Luxury",
                description: "We honor the environment while delivering world-class experiences.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="font-playfair text-2xl font-semibold text-luxury-gold mb-4">
                  {value.title}
                </h3>
                <p className="text-luxury-brown leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
