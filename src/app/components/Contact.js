'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-display">Contact Us</h2>
          <p className="text-lg text-gray-600 mt-4">We&apos;d love to hear from you. Send us a message and we&apos;ll get back to you as soon as possible.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form className="bg-white p-8 rounded-lg shadow-lg">
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-800 font-bold mb-2">Name</label>
                <input type="text" id="name" name="name" className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-800 font-bold mb-2">Email</label>
                <input type="email" id="email" name="email" className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-800 font-bold mb-2">Message</label>
                <textarea id="message" name="message" rows="5" className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-blue-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600"
          >
            <div className="flex items-center mb-8">
              <Image src="/images/icon-address.svg" alt="Address" width="40" height="40" />
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-900">Address</h3>
                <p>123 Learning Lane, Education City, 12345</p>
              </div>
            </div>
            <div className="flex items-center mb-8">
              <Image src="/images/icon-email.svg" alt="Email" width="40" height="40" />
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-900">Email</h3>
                <p><a href="mailto:contact@histudy.com" className="hover:text-blue-600">contact@histudy.com</a></p>
              </div>
            </div>
            <div className="flex items-center">
              <Image src="/images/icon-phone.svg" alt="Phone" width="40" height="40" />
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-900">Phone</h3>
                <p><a href="tel:+1234567890" className="hover:text-blue-600">(123) 456-7890</a></p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
