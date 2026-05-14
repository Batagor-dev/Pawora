import React from "react";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-sky-white border-t border-sand-beige">
            <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-3xl font-bold tracking-tight text-primary font-latin">
                            Veyora
                        </Link>
                        <p className="mt-4 text-secondary/80 max-w-xs font-medium">
                            Providing luxury travel experiences and unforgettable memories across the eastern horizons. Your journey starts here.
                        </p>
                        <div className="flex space-x-5 mt-6">
                            <Link href="#" className="text-secondary/60 hover:text-primary transition-colors">
                                <FaFacebook size={20} />
                            </Link>
                            <Link href="#" className="text-secondary/60 hover:text-primary transition-colors">
                                <FaInstagram size={20} />
                            </Link>
                            <Link href="#" className="text-secondary/60 hover:text-primary transition-colors">
                                <FaTwitter size={20} />
                            </Link>
                            <Link href="#" className="text-secondary/60 hover:text-primary transition-colors">
                                <FaYoutube size={20} />
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Services</h3>
                        <ul className="mt-4 space-y-4">
                            <li>
                                <Link href="/destinations" className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    Destinations
                                </Link>
                            </li>
                            <li>
                                <Link href="/booking" className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    Booking
                                </Link>
                            </li>
                            <li>
                                <Link href="/pricing" className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    Pricing
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Company</h3>
                        <ul className="mt-4 space-y-4">
                            <li>
                                <Link href="/about" className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-base text-secondary/70 hover:text-primary font-medium transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-sand-beige pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-base text-secondary/60 font-medium">&copy; {new Date().getFullYear()} Veyora Inc. All rights reserved.</p>
                    <p className="text-base text-secondary/60 font-medium mt-4 md:mt-0">Designed for premium travelers.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
