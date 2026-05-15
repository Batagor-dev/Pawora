"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaPaw, FaStar, FaPlay, FaStethoscope, FaCut, FaHeart } from "react-icons/fa";

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

// Data untuk elemen dekoratif agar tidak menyebabkan error Hydration di Next.js
const floatingShapes = [
    { top: "15%", left: "10%", delay: 0, isPaw: true },
    { top: "70%", left: "85%", delay: 1.5, isPaw: false },
    { top: "85%", left: "15%", delay: 2.5, isPaw: true },
    { top: "25%", left: "80%", delay: 0.5, isPaw: false },
    { top: "50%", left: "5%", delay: 3, isPaw: false },
];

export default function Hero() {
    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden min-h-screen flex items-center bg-[#FAFAFA]">
            {/* Background System yang Lebih Lembut */}
            <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, 30, 0],
                        y: [0, -20, 0]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#FFD13B]/20 blur-[100px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, -30, 0],
                        y: [0, 30, 0]
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute bottom-[5%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#1A1A24]/5 blur-[120px]"
                />

                {/* Pola Titik yang Lebih Halus */}
                <div
                    className="absolute inset-0 opacity-[0.08]"
                    style={{
                        backgroundImage: `radial-gradient(#1A1A24 1px, transparent 1px)`,
                        backgroundSize: '32px 32px'
                    }}
                />

                {/* Elemen Dekoratif Mengambang (Aman untuk Next.js Hydration) */}
                {floatingShapes.map((shape, i) => (
                    <motion.div
                        key={i}
                        initial={{ y: 0, opacity: 0.1 }}
                        animate={{
                            y: ["-15px", "15px", "-15px"],
                            rotate: shape.isPaw ? [0, -10, 10, 0] : [0, 180, 360],
                            opacity: [0.1, 0.25, 0.1]
                        }}
                        transition={{
                            duration: 8 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: shape.delay
                        }}
                        className="absolute"
                        style={{ top: shape.top, left: shape.left }}
                    >
                        {shape.isPaw ? (
                            <FaPaw className="text-[#FFD13B] text-2xl lg:text-3xl opacity-60" />
                        ) : (
                            <div className="w-3 h-3 rounded-full border-[1.5px] border-[#1A1A24]/20" />
                        )}
                    </motion.div>
                ))}
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Kolom Kiri - Teks Content */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col items-center text-center lg:items-start lg:text-left"
                    >
                        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-md shadow-sm border border-gray-100 mb-8 hover:shadow-md transition-shadow">
                            <FaHeart className="text-red-400" />
                            <span className="text-sm font-semibold text-[#1A1A24] tracking-wide">Premium Pet Care Services</span>
                        </motion.div>
 
                        <motion.div variants={fadeUp}>
                            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-[#1A1A24] leading-[1.2] mb-6">
                                Your Furry Friend Deserves Only the <br className="hidden lg:block" />
                                <span className="relative inline-block mt-2">
                                    <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#F0A500] to-[#FFD13B]">
                                        Very Best
                                    </span>
                                    <svg className="absolute -bottom-2 w-full h-3 text-[#FFD13B]/30 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                                    </svg>
                                </span>
                            </h1>
                        </motion.div>
 
                        <motion.div variants={fadeUp}>
                            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
                                Experience world-class grooming, daycare, and medical care. We love them like our own family.
                            </p>
                        </motion.div>
 
                        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
                            <Link
                                href="#packages"
                                className="w-full sm:w-auto bg-[#FFD13B] text-[#1A1A24] px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg shadow-[#FFD13B]/40 hover:shadow-[#FFD13B]/60 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 group"
                            >
                                <span>Book Now</span>
                                <FaPaw className="group-hover:rotate-12 transition-transform duration-300" />
                            </Link>
                        </motion.div>
 
                        {/* Indikator Kepercayaan (Trust Indicators) */}
                        <motion.div variants={fadeUp} className="mt-12 flex flex-col sm:flex-row items-center sm:items-start gap-4 pt-6 border-t border-gray-200/60 w-full lg:w-auto">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-11 h-11 rounded-full border-2 border-white bg-gray-200 overflow-hidden relative shadow-sm hover:-translate-y-1 transition-transform cursor-pointer">
                                        <Image src={`https://i.pravatar.cc/100?img=${i + 12}`} alt="User Pet Parent" fill className="object-cover" />
                                    </div>
                                ))}
                                <div className="w-11 h-11 rounded-full border-2 border-white bg-[#1A1A24] flex items-center justify-center text-white text-xs font-bold z-10 shadow-sm">
                                    +2k
                                </div>
                            </div>
                            <div className="flex flex-col items-center sm:items-start">
                                <div className="flex items-center gap-1 text-[#FFD13B] text-sm mb-1">
                                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                                </div>
                                <span className="text-sm font-medium text-gray-500">Trusted by 2,000+ <span className="text-[#1A1A24] font-semibold">paw parents</span></span>
                            </div>
                        </motion.div>
 
                    </motion.div>
 
                    {/* Kolom Kanan - Gambar & Elemen Floating */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative lg:h-[650px] flex justify-center items-center mt-12 lg:mt-0"
                    >
                        <div className="relative w-full max-w-[450px] aspect-square lg:aspect-auto lg:h-full flex items-end justify-center">
 
                            {/* Bentuk Latar Belakang (Blob) */}
                            <motion.div
                                animate={{
                                    borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "50% 50% 40% 60% / 50% 40% 60% 40%", "40% 60% 70% 30% / 40% 50% 60% 50%"]
                                }}
                                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute bottom-5 w-[85%] h-[80%] bg-gradient-to-tr from-[#FFD13B] to-[#FFE27A] -z-10 shadow-2xl shadow-[#FFD13B]/30"
                            />
 
                            <Image
                                src="/assets/images/dog/shiba.png"
                                alt="Happy Shiba Inu"
                                width={650}
                                height={650}
                                className="object-contain z-10 relative bottom-0 drop-shadow-2xl hover:scale-[1.02] transition-transform duration-500 rounded-3xl"
                                priority
                            />
 
                            {/* Floating Badge 1 - Glassmorphism */}
                            <motion.div
                                animate={{ y: [-12, 12, -12] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-[15%] left-[-5%] lg:left-[-15%] bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center gap-4 z-20 border border-white/50"
                            >
                                <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500 shadow-inner">
                                    <FaStethoscope className="text-xl" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium mb-0.5">Medical Expert</p>
                                    <p className="text-sm font-bold text-[#1A1A24]">Veterinarian</p>
                                </div>
                            </motion.div>
 
                            {/* Floating Badge 2 - Glassmorphism */}
                            <motion.div
                                animate={{ y: [12, -12, 12] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-[25%] right-[-5%] lg:right-[-12%] bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center gap-4 z-20 border border-white/50"
                            >
                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shadow-inner">
                                    <FaCut className="text-xl" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium mb-0.5">Style & Spa</p>
                                    <p className="text-sm font-bold text-[#1A1A24]">Grooming</p>
                                </div>
                            </motion.div>

                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}