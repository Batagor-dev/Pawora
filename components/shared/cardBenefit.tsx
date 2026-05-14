"use client";

import React from "react";
import { HiStar } from "react-icons/hi";
import { motion, Variants } from "framer-motion";

interface Testimonial {
    id: number | string;
    avatar: string;
    name: string;
    rating: string;
    className: string;
}

interface CardBenefitProps {
    mainImage: string;
    mainImageAlt?: string;
    testimonials: Testimonial[];
}

const CardBenefit: React.FC<CardBenefitProps> = ({
    mainImage,
    mainImageAlt = "Benefit Image",
    testimonials
}) => {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.25,
                delayChildren: 0.3,
            }
        }
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 40, scale: 0.8 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 120,
                damping: 14
            }
        }
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            /* FIX: Menggunakan w-full agar di mobile proporsional. 
               max-w disesuaikan agar saat di desktop tidak terlalu raksasa. 
            */
            className="relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[420px] mx-auto lg:ml-auto mt-10 lg:mt-0"
        >

            {/* 1. Gambar Utama */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
                // Tetap menggunakan 9/16 agar cinematic
                className="relative rounded-[2rem] overflow-hidden aspect-[9/16] w-full shadow-2xl"
            >
                <img
                    src={mainImage}
                    alt={mainImageAlt}
                    className="w-full h-full object-cover"
                />

                {/* Overlay gradient dipertebal dikit agar teks putih testimonial kontras */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* 2. Floating Testimonials */}
            {testimonials.map((item, index) => (
                <motion.div
                    key={item.id}
                    variants={cardVariants}
                    // FIX: Gunakan class tambahan untuk handle posisi mobile (z-index tinggi)
                    className={`absolute z-30 ${item.className}`}
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            duration: 3.5 + (index * 0.5),
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        whileHover={{ scale: 1.05 }}
                        // Padded sedikit lebih kecil di mobile agar tidak menutupi seluruh gambar
                        className="bg-white/90 backdrop-blur-md rounded-2xl p-2.5 sm:p-3 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.3)] flex items-center gap-2 sm:gap-3 cursor-pointer border border-white/50"
                    >
                        <img
                            src={item.avatar}
                            alt={item.name}
                            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-white shadow-sm"
                        />
                        <div className="pr-2">
                            <h4 className="text-[12px] sm:text-sm font-bold text-slate-800 whitespace-nowrap">
                                {item.name}
                            </h4>
                            <div className="flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-slate-600">
                                <HiStar className="text-yellow-500 text-sm" />
                                <span>{item.rating}</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            ))}
        </motion.div>
    );
};

export default CardBenefit;