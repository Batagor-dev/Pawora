"use client";

import React from "react";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import CardBenefit from "../shared/cardBenefit";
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

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Benefits = () => {
  const benefitItems = [
    {
      id: "01",
      title: "Find trips that fit your freedom",
      description: "Traveling offers freedom and flexibility, let's ride and enjoy finding out the beauty of the world.",
      color: "bg-sky-400",
      shadow: "shadow-sky-200"
    },
    {
      id: "02",
      title: "Get back to nature by travel",
      description: "The world is a playground and you can freely explore what is natural and build a new life.",
      color: "bg-indigo-500",
      shadow: "shadow-indigo-200"
    },
    {
      id: "03",
      title: "Reignite those travel back to life",
      description: "There are lots of moments to dive into a sea of that making life more glorious, too!",
      color: "bg-emerald-400",
      shadow: "shadow-emerald-200"
    }
  ];

    // Contoh data di Benefits.tsx
    const testimonialData = [
      {
        id: 1,
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        name: "Amanda Maria",
        rating: "4.9",
        className: "top-10 -left-4 md:top-20 md:-left-20 scale-90 md:scale-100 origin-left"
      },
      {
        id: 2,
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        name: "Naldo Andre",
        rating: "4.8",
        className: "top-1/2 -translate-y-1/2 -right-4 md:-right-16 scale-90 md:scale-100 origin-right"
      },
      {
        id: 3,
        avatar: "https://randomuser.me/api/portraits/men/46.jpg",
        name: "Jan Nicholas",
        rating: "4.9",
        className: "bottom-10 -left-4 md:bottom-24 md:-left-12 scale-90 md:scale-100 origin-left"
      }
    ];

  return (
    <section className="py-24 bg-sky-white overflow-hidden relative" id="benefits">
      {/* Decorative Background Patterns */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-sky-50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-sky-50 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={headerVariants}
        className="text-center mb-20"
      >
        <h2 className="text-sm font-black tracking-widest text-secondary uppercase mb-3">
          Why Choose Us
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
          Unforgettable Adventures, <span className="font-latin italic text-secondary">Premium Service.</span>
        </h3>
        <p className="text-lg text-secondary/70 max-w-2xl mx-auto font-medium">
          We combine the beauty of the deep ocean with the warmth of the sunrise to provide you with the most luxurious travel experiences.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">

          {/* Left Side: Text Content */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="flex flex-col gap-10"
          >
            <div className="flex flex-col gap-8">
              {benefitItems.map((item) => (
                <motion.div key={item.id} variants={itemVariants} className="flex flex-col">
                  <div
                    className={`w-9 h-9 rounded-lg ${item.color} text-white flex items-center justify-center font-bold text-sm mb-4 shadow-lg ${item.shadow}`}
                  >
                    {item.id}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-md">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="flex items-center space-x-4 mb-14">
              <Link
                href="/destinations"
                className="inline-flex items-center justify-center px-10 py-4 bg-accent text-primary font-black rounded-full shadow-[0_20px_50px_rgba(255,195,0,0.3)] hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Explore more
                <HiArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side: Image and Floating Cards */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full flex justify-center lg:justify-end mt-12 lg:mt-0"
          >
            {/* Floating Comments via CardBenefit */}
            <CardBenefit
              mainImage="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=1000&auto=format&fit=crop"
              testimonials={testimonialData}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Benefits;