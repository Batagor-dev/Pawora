"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaCalendarCheck } from "react-icons/fa";
import Image from "next/image";

export default function CTA() {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      {/* Background with patterns */}
      <div className="absolute inset-0 bg-[#FFD13B] -z-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#1A1A24]/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-[#1A1A24] rounded-[3rem] p-8 md:p-16 lg:p-24 relative overflow-hidden shadow-2xl">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD13B]/10 rounded-full -mr-32 -mt-32" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="flex flex-col gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
                  Ready to Pamper <br /> Your Best Friend?
                </h2>
                <p className="text-gray-400 text-lg md:text-xl max-w-lg">
                  Join thousands of happy pet parents who trust Pawora for premium grooming, daycare, and more.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button className="bg-[#FFD13B] text-[#1A1A24] px-8 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:bg-white hover:scale-105 transition-all shadow-xl shadow-yellow-500/10">
                  <FaCalendarCheck />
                  Book Now
                </button>
                <button className="bg-transparent border-2 border-white/20 text-white px-8 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
                  <FaWhatsapp className="text-[#25D366]" />
                  Chat on WhatsApp
                </button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden border-8 border-white/5 shadow-2xl rotate-3">
                <Image
                  src="https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?q=80&w=800"
                  alt="Happy dog running"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -top-8 -right-8 bg-[#FFD13B] text-[#1A1A24] p-6 rounded-3xl font-bold shadow-2xl animate-bounce">
                <p className="text-2xl">20% OFF</p>
                <p className="text-xs uppercase tracking-wider">First Session</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
