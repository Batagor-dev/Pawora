"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

const Cta = () => {
  // Replace with the actual Veyora WhatsApp number
  const whatsappNumber = "6281234567890"; 
  
  // Default message
  const whatsappMessage = encodeURIComponent("Hello Veyora team, I am interested in your holiday packages and would like to get more information.");

  return (
    <section className="py-24 relative overflow-hidden" id="contact">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2000&auto=format&fit=crop"
          alt="Beautiful beach sunset"
          className="w-full h-full object-cover"
        />
        {/* Dark Navy Overlay */}
        <div className="absolute inset-0 bg-primary/90 backdrop-blur-sm" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Ready for an Unforgettable <span className="font-latin italic text-accent">Adventure?</span>
        </h2>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
          Book your travel package now or consult your dream vacation with our expert team. We are ready to assist you 24/7.
        </p>

        <div className="flex items-center justify-center">
          <Link
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-4 bg-accent text-primary font-black rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,195,0,0.3)] hover:bg-white"
          >
            <FaWhatsapp className="w-6 h-6 mr-2" />
            Chat on WhatsApp
          </Link>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary rounded-full blur-[120px] opacity-40 pointer-events-none" />
    </section>
  );
};

export default Cta;
