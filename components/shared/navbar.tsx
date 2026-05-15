"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaPaw, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Service", href: "#service" },
  { name: "Our Promise", href: "#promise" },
  { name: "Packages", href: "#packages" },
  { name: "Gallery", href: "#gallery" },
  { name: "Testimoni", href: "#testimoni" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative">
        {/* Logo */}
        <div className="flex-shrink-0 z-10">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[#FFD13B] rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <FaPaw className="text-[#1A1A24] text-xl" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-[#1A1A24]">
              Pawora
            </span>
          </Link>
        </div>

        {/* Desktop Menu - Centered */}
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-[#FFD13B] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex-shrink-0 z-10 flex items-center gap-4">
          <Link
            href="#cta"
            className="hidden lg:block bg-[#FFD13B] text-[#1A1A24] px-7 py-3 rounded-full text-sm font-bold hover:bg-[#1A1A24] hover:text-[#FFD13B] hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-yellow-500/20 active:scale-95"
          >
            Book Now
          </Link>
          <button
            className="lg:hidden text-[#1A1A24] focus:outline-none p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-lg absolute w-full top-full left-0"
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-gray-800 hover:text-[#FFD13B] py-2 border-b border-gray-50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#cta"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-[#FFD13B] text-[#1A1A24] text-center px-6 py-4 rounded-full text-base font-bold hover:bg-[#1A1A24] hover:text-[#FFD13B] transition-all duration-300 mt-4 shadow-lg active:scale-95"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
