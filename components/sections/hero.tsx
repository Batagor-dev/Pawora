"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiStar, HiSparkles } from "react-icons/hi";

const Hero = () => {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center lg:items-center overflow-hidden bg-background pt-32 lg:pt-0">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-[1] grid-pattern opacity-30" />
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero.jpeg"
          alt="Adventure Travel Hero"
          fill
          priority
          className="object-cover object-center scale-105"
        />
        {/* INI BAGIAN YANG MENGATUR COLOR EFEK / OVERLAY */}
        <div className="absolute inset-0 bg-primary/40 md:bg-transparent md:bg-gradient-to-r md:from-primary/80 md:via-primary/40 md:to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 px-4 lg:px-8 w-full py-12 lg:py-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-8">
          {/* Left Side: Content */}
          <div className="w-full lg:w-3/5 text-left">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-6 tracking-tight drop-shadow-2xl">
              Explore Your <br />
              <span className="text-white font-latin italic">Dream Destination</span> <br />
              With Us.
            </h1>

            <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed max-w-xl drop-shadow-md font-medium opacity-90">
              Discover unique experiences and breathtaking landscapes. We provide the best adventure tailored for your duality of spirit.
            </p>

            <div className="flex items-center space-x-4 mb-14">
              <Link
                href="/destinations"
                className="inline-flex items-center justify-center px-10 py-4 bg-accent text-primary font-black rounded-full shadow-[0_20px_50px_rgba(255,195,0,0.3)] hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Explore more
                <HiArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>

            {/* User Ratings / Social Proof */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in opacity-95 pt-8 border-t border-white/10">
              <div className="flex -space-x-4">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&h=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&h=100&auto=format&fit=crop"
                ].map((src, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-[3px] border-white/20 overflow-hidden relative shadow-2xl">
                     <Image
                        src={src}
                        alt={`User ${i + 1}`}
                        fill
                        className="object-cover"
                     />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-[3px] border-white/20 bg-accent flex items-center justify-center text-[10px] font-black text-primary shadow-2xl backdrop-blur-sm">
                  +12k
                </div>
              </div>
              
              <div className="flex flex-col">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <HiStar key={s} className="w-5 h-5 text-accent drop-shadow-[0_0_10px_rgba(255,195,0,0.6)]" />
                  ))}
                  <span className="ml-2 text-white text-xl font-black">4.9</span>
                </div>
                <p className="text-sm text-white/70 font-medium tracking-wide">Trusted by 12,000+ global travelers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
