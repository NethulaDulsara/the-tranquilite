"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-dark text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1">
            <h2 className="font-playfair text-3xl font-bold mb-4">
              THE TRANQUILITÉ
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Where luxury meets tranquility. Experience the ultimate in refined hospitality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-xl font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "About Villa", path: "/about" },
                { name: "Rooms & Suites", path: "/rooms" },
                { name: "Gallery", path: "/gallery" },
                { name: "Explore Nearby", path: "/nearby" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <motion.span
                      whileHover={{ x: 5 }}
                      className="text-gray-300 hover:text-luxury-gold transition-colors duration-300 cursor-pointer inline-block"
                    >
                      {link.name}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair text-xl font-semibold mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-luxury-gold mt-1 flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-gray-300 hover:text-luxury-gold transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-luxury-gold mt-1 flex-shrink-0" />
                <a
                  href="mailto:info@thetranquilite.com"
                  className="text-gray-300 hover:text-luxury-gold transition-colors"
                >
                  info@thetranquilite.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-luxury-gold mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  123 Serenity Lane<br />
                  Paradise Valley, PV 12345
                </span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-playfair text-xl font-semibold mb-4">
              Follow Us
            </h3>
            <p className="text-gray-300 mb-4">
              Stay connected for exclusive updates and offers.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Instagram, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-luxury-gold/20 p-3 rounded-full hover:bg-luxury-gold transition-colors duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} THE TRANQUILITÉ. All rights reserved. Crafted with excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
