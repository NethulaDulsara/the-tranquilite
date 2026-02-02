"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80"
          alt="Contact Us"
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
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl font-light">
            We&apos;re here to make your stay unforgettable
          </p>
        </motion.div>
      </section>

      {/* Contact Info */}
      <AnimatedSection className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-luxury-dark mb-6">
                Contact Information
              </h2>
              <p className="text-luxury-brown text-lg leading-relaxed mb-8">
                Our dedicated team is available 24/7 to assist you with reservations, 
                inquiries, or any special requests. We look forward to welcoming you 
                to THE TRANQUILITÉ.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-6">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-luxury-gold/10 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-luxury-gold" />
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-luxury-dark mb-2">
                    Phone
                  </h3>
                  <a
                    href="tel:+1234567890"
                    className="text-luxury-brown hover:text-luxury-gold transition-colors"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-luxury-gold/10 p-3 rounded-full">
                  <MessageCircle className="w-6 h-6 text-luxury-gold" />
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-luxury-dark mb-2">
                    WhatsApp
                  </h3>
                  <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-luxury-brown hover:text-luxury-gold transition-colors"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-luxury-gold/10 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-luxury-gold" />
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-luxury-dark mb-2">
                    Email
                  </h3>
                  <a
                    href="mailto:info@thetranquilite.com"
                    className="text-luxury-brown hover:text-luxury-gold transition-colors"
                  >
                    info@thetranquilite.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-luxury-gold/10 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-luxury-gold" />
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-semibold text-luxury-dark mb-2">
                    Location
                  </h3>
                  <p className="text-luxury-brown">
                    123 Serenity Lane<br />
                    Paradise Valley, PV 12345<br />
                    Luxury Destination
                  </p>
                </div>
              </motion.div>
            </div>

            {/* WhatsApp CTA Button */}
            <motion.a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 bg-luxury-gold text-white px-8 py-4 rounded-full font-semibold hover:bg-luxury-brown transition-colors duration-300 shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Message Us on WhatsApp</span>
            </motion.a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-[600px] rounded-lg overflow-hidden shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648718453!2d-73.98823492346679!3d40.748817371387615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1704067200000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="THE TRANQUILITÉ Location"
            />
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Operating Hours */}
      <AnimatedSection className="py-20 px-4 md:px-8 bg-luxury-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-playfair text-4xl md:text-5xl font-bold text-luxury-dark mb-8"
          >
            We&apos;re Always Here for You
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-luxury-brown text-lg leading-relaxed"
          >
            Our concierge team is available 24 hours a day, 7 days a week to ensure 
            your experience at THE TRANQUILITÉ exceeds all expectations. Whether you 
            need assistance with reservations, special arrangements, or simply have 
            a question, we&apos;re just a call or message away.
          </motion.p>
        </div>
      </AnimatedSection>
    </div>
  );
}
