"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
    {
        src: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1200",
        alt: "Dog at pet daycare",
        span: "col-span-1 row-span-1",
    },
    {
        src: "https://images.unsplash.com/photo-1511044568932-338cba0ad803?q=80&w=1200",
        alt: "Cat relaxing in pet hotel",
        span: "col-span-1 lg:col-span-2 row-span-1",
    },
    {
        src: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=1200",
        alt: "Dog at pet daycare",
        span: "col-span-1 row-span-1 lg:row-span-2",
    },
    {
        src: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=1200",
        alt: "Pet care moment",
        span: "col-span-1 row-span-1",
    },
    {
        src: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1200",
        alt: "Cute cat at boarding house",
        span: "col-span-1 lg:col-span-2 row-span-1",
    },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FFD13B] font-bold tracking-wider uppercase text-sm mb-4"
          >
            Our Gallery
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-[#1A1A24] mb-6"
          >
            Happy Moments At Pawora
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl text-lg"
          >
            Take a look at our happy clients enjoying their grooming and spa sessions.
          </motion.p>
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
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]"
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, scale: 0.9, y: 20 },
                show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
              }}
              whileHover={{ y: -5 }}
              className={`relative rounded-3xl overflow-hidden group shadow-lg ${image.span}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold text-lg border-2 border-white px-6 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  View Photo
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
