"use client";

import Link from "next/link";
import { FaPaw, FaInstagram, FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A24] text-white py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-[#FFD13B] rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <FaPaw className="text-[#1A1A24] text-xl" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Pawora
              </span>
            </Link>
            <p className="text-gray-400 max-w-xs">
              Your pet's second home. We provide the best care, grooming, and love for your furry friends.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFD13B] hover:text-[#1A1A24] transition-all">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFD13B] hover:text-[#1A1A24] transition-all">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFD13B] hover:text-[#1A1A24] transition-all">
                <FaTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li><Link href="#home" className="hover:text-[#FFD13B] transition-colors">Home</Link></li>
              <li><Link href="#service" className="hover:text-[#FFD13B] transition-colors">Services</Link></li>
              <li><Link href="#promise" className="hover:text-[#FFD13B] transition-colors">Our Promise</Link></li>
              <li><Link href="#packages" className="hover:text-[#FFD13B] transition-colors">Packages</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li><Link href="#faq" className="hover:text-[#FFD13B] transition-colors">FAQ</Link></li>
              <li><Link href="#testimoni" className="hover:text-[#FFD13B] transition-colors">Testimonials</Link></li>
              <li><Link href="#" className="hover:text-[#FFD13B] transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[#FFD13B] transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-[#FFD13B]" />
                <span>+62 812 3456 7890</span>
              </li>
              <li>Jl. Pet Lovers No. 123, Jakarta Selatan</li>
              <li>hello@pawora.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Pawora. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
