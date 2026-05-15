"use client";

import { motion } from "framer-motion";
import { FaCheckCircle, FaHeart, FaUserShield, FaAward } from "react-icons/fa";
import Image from "next/image";

const features = [
  {
    title: "10+ Years Experience",
    description: "Professional pet care since 2014 with thousands of happy pets.",
    icon: <FaAward className="text-xl" />,
  },
  {
    title: "Certified Staff",
    description: "Our team consists of certified groomers and pet behaviorists.",
    icon: <FaUserShield className="text-xl" />,
  },
  {
    title: "Safety First",
    description: "We use pet-friendly products and maintain a sterile environment.",
    icon: <FaCheckCircle className="text-xl" />,
  },
  {
    title: "Pure Love",
    description: "We don't just work; we love what we do. Your pets are our family.",
    icon: <FaHeart className="text-xl" />,
  },
];

export default function TrustBuilder() {
  return (
    <section id="promise" className="py-24 bg-[#F9FAFB]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl z-10">
              <Image
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1200"
                alt="Happy dogs"
                width={800}
                height={1000}
                className="object-cover"
              />
            </div>
            {/* Floating stats card */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl z-20 hidden md:block border border-gray-100"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#FFD13B] rounded-2xl flex items-center justify-center text-[#1A1A24]">
                  <FaHeart size={32} />
                </div>
                <div>
                  <h4 className="text-3xl font-extrabold text-[#1A1A24]">5,000+</h4>
                  <p className="text-gray-500 font-medium">Happy Pets</p>
                </div>
              </div>
            </motion.div>
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#FFD13B]/5 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Right: Content Side */}
          <div className="flex flex-col gap-8">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[#FFD13B] font-bold tracking-wider uppercase text-sm mb-4 block"
              >
                Our Promise
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-extrabold text-[#1A1A24] leading-tight"
              >
                Why Thousands of Pet Owners Trust Us
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex flex-col gap-4"
                >
                  <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-[#FFD13B]">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#1A1A24] mb-2">{feature.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-4"
            >
              <button className="bg-[#1A1A24] text-white px-10 py-4 rounded-full font-bold hover:bg-[#FFD13B] hover:text-[#1A1A24] transition-all transform hover:scale-105 shadow-xl">
                More About Us
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
