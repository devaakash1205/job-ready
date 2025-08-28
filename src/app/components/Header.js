"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white shadow-md"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="text-2xl font-bold text-gray-800"
            >
              HiStudy
            </motion.div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-600 hover:text-blue-500">
              Home
            </a>
            <a href="#courses" className="text-gray-600 hover:text-blue-500">
              Courses
            </a>
            <a
              href="#how-it-works"
              className="text-gray-600 hover:text-blue-500"
            >
              How It Works
            </a>
            <a href="#faqs" className="text-gray-600 hover:text-blue-500">
              FAQs
            </a>
            <a href="#contact" className="text-gray-600 hover:text-blue-500">
              Contact
            </a>
          </div>

          <div className="hidden md:flex items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full shadow-lg"
            >
              Join Free Demo
            </motion.button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
                />
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="md:hidden pb-4"
          >
            <a
              href="#home"
              className="block text-gray-600 hover:text-blue-500 py-2"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a
              href="#courses"
              className="block text-gray-600 hover:text-blue-500 py-2"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </a>
            <a
              href="#how-it-works"
              className="block text-gray-600 hover:text-blue-500 py-2"
              onClick={() => setIsOpen(false)}
            >
              How It Works
            </a>
            <a
              href="#faqs"
              className="block text-gray-600 hover:text-blue-500 py-2"
              onClick={() => setIsOpen(false)}
            >
              FAQs
            </a>
            <a
              href="#contact"
              className="block text-gray-600 hover:text-blue-500 py-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full shadow-lg"
            >
              Join Free Demo
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
