"use client";

import React from "react";
import CardPrice from "../shared/cardPrice";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const Prices = () => {
  const packages = [
    {
      id: 1,
      title: "Labuan Bajo Adventure",
      price: "IDR 2.5M",
      features: [
        "Phinisi Stay",
        "Snorkeling Gear",
        "All Meals",
        "Local Guide"
      ],
      imageSrc: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop",
      imageAlt: "Labuan Bajo Adventure"
    },
    {
      id: 2,
      title: "Raja Ampat Paradise",
      price: "IDR 4.2M",
      features: [
        "Resort Stay",
        "Island Hopping",
        "Full Board Meals",
        "Professional Photo"
      ],
      imageSrc: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=800&auto=format&fit=crop",
      imageAlt: "Raja Ampat Paradise"
    },
    {
      id: 3,
      title: "Banda Neira History",
      price: "IDR 3.8M",
      features: [
        "Boutique Hotel",
        "Spice Tour",
        "Snorkeling Trip",
        "All Logistics"
      ],
      imageSrc: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?q=80&w=800&auto=format&fit=crop",
      imageAlt: "Banda Neira History"
    }
  ];

  return (
    <section className="py-24 bg-sky-white relative" id="pricing">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-black tracking-widest text-secondary uppercase mb-3">
            Pricing & Packages
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            Choose Your Next, <span className="font-latin italic text-secondary">Great Adventure.</span>
          </h3>
          <p className="text-lg text-secondary/70 max-w-2xl mx-auto font-medium">
            Explore our carefully curated packages designed to give you the best experience at an unforgettable value.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packages.map((pkg) => (
            <CardPrice
              key={pkg.id}
              title={pkg.title}
              price={pkg.price}
              features={pkg.features}
              imageSrc={pkg.imageSrc}
              imageAlt={pkg.imageAlt}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Prices;
