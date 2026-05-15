"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    question: "How do I book a grooming session?",
    answer: "You can book directly through our website by clicking the 'Book Now' button, or contact us via WhatsApp at +62 812 3456 7890.",
  },
  {
    question: "Do you accept all breeds of dogs and cats?",
    answer: "Yes! We welcome all breeds and sizes. Our groomers are trained to handle various types of temperaments and specific breed requirements.",
  },
  {
    question: "What products do you use for bathing?",
    answer: "We use only premium, organic, and pet-safe shampoos and conditioners. We also have hypoallergenic options for pets with sensitive skin.",
  },
  {
    question: "Is there a pickup and delivery service?",
    answer: "Yes, we offer pickup and delivery services for grooming and daycare within a 10km radius from our center.",
  },
  {
    question: "Can I stay and watch while my pet is being groomed?",
    answer: "For the safety and comfort of the pets, we usually recommend dropping them off. However, we have a waiting area with glass windows if you'd like to peek in!",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Content */}
          <div className="flex flex-col gap-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#FFD13B] font-bold tracking-wider uppercase text-sm"
            >
              Common Questions
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold text-[#1A1A24] leading-tight"
            >
              Everything You Need <br /> To Know
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 text-lg max-w-md"
            >
              Can't find the answer you're looking for? Reach out to our friendly team anytime.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-4 p-8 bg-[#1A1A24] rounded-[2rem] text-white flex flex-col gap-4 shadow-2xl"
            >
              <h4 className="text-xl font-bold">Still have questions?</h4>
              <p className="text-gray-400 text-sm">We're here to help you and your pet have the best experience.</p>
              <button className="bg-[#FFD13B] text-[#1A1A24] py-3 px-6 rounded-full font-bold hover:bg-white transition-colors mt-2">
                Contact Support
              </button>
            </motion.div>
          </div>

          {/* Right: Accordion */}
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
            className="flex flex-col gap-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.5 } }
                }}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "border-[#FFD13B] shadow-lg shadow-yellow-500/5" : "border-gray-100"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className={`text-lg font-bold ${openIndex === index ? "text-[#1A1A24]" : "text-gray-700"}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    openIndex === index ? "bg-[#FFD13B] text-[#1A1A24] rotate-180" : "bg-gray-100 text-gray-500"
                  }`}>
                    {openIndex === index ? <FaMinus size={12} /> : <FaPlus size={12} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-6 pt-0 text-gray-500 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
