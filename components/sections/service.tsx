"use client";

import { motion } from "framer-motion";
import { FaCut, FaHome, FaDog, FaBath, FaArrowRight } from "react-icons/fa";

const services = [
  {
    title: "Premium Grooming",
    description: "Professional bathing, hair trimming, and nail clipping to make your pet look stunning.",
    icon: <FaCut />,
    color: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    title: "Pet Daycare",
    description: "Safe and fun environment for your pets while you're away. We treat them like family.",
    icon: <FaHome />,
    color: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    title: "Expert Training",
    description: "Basic to advanced training sessions led by professional trainers to improve behavior.",
    icon: <FaDog />,
    color: "bg-green-50",
    iconColor: "text-green-500",
  },
  {
    title: "Pet Spa & Massage",
    description: "Relaxing spa treatments and massages to keep your pets calm and healthy.",
    icon: <FaBath />,
    color: "bg-purple-50",
    iconColor: "text-purple-500",
  },
];

export default function Service() {
  return (
    <section id="service" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FFD13B] font-bold tracking-wider uppercase text-sm mb-4"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-[#1A1A24] mb-6"
          >
            Luxury Care For Your Pets
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl text-lg"
          >
            Simple, professional, and dedicated to your furry friend's well-being.
          </motion.p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              whileHover={{ y: -10 }}
              className="group p-10 bg-gray-50 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:shadow-[#FFD13B]/10 transition-all duration-500 border border-transparent hover:border-gray-100 flex flex-col items-start"
            >
              <div className={`w-16 h-16 ${service.color} ${service.iconColor} rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A24] mb-4 group-hover:text-[#FFD13B] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="mt-auto flex items-center gap-3 text-[#1A1A24] font-bold text-sm cursor-pointer group/link">
                <span className="group-hover/link:translate-x-1 transition-transform">Learn More</span>
                <FaArrowRight className="text-[#FFD13B] group-hover/link:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
