"use client";

import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Johnson",
    pet: "Luna (Golden Retriever)",
    text: "Pawora is simply the best! Luna always comes home looking like a superstar and smelling amazing. The staff is so gentle and loving.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
    rating: 5,
  },
  {
    name: "Michael Chen",
    pet: "Oliver (British Shorthair)",
    text: "I was worried about Oliver's first grooming session, but the team at Pawora made him feel so comfortable. Professional and high quality service!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
    rating: 5,
  },
  {
    name: "Emily Davis",
    pet: "Bella & Max (Pomeranians)",
    text: "The daycare service is a lifesaver. I can work peacefully knowing my babies are playing and having fun in a safe environment. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    rating: 5,
  },
];

export default function Testimoni() {
  return (
    <section id="testimoni" className="py-24 bg-[#F9FAFB]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FFD13B] font-bold tracking-wider uppercase text-sm mb-4"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-[#1A1A24] mb-6"
          >
            What Pet Parents Say
          </motion.h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[2rem] shadow-xl relative border border-gray-100 hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#FFD13B] rounded-full flex items-center justify-center text-[#1A1A24] shadow-lg">
                <FaQuoteLeft size={20} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} className="text-[#FFD13B]" size={16} />
                ))}
              </div>
              <p className="text-gray-600 mb-8 italic leading-relaxed">
                "{item.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#FFD13B]">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A24]">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.pet}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
