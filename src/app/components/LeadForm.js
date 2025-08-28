'use client';

import { motion } from 'framer-motion';

const LeadForm = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-purple-50 via-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
            className="text-4xl font-extrabold text-center mb-8 text-gray-900 font-display"
          >
            Join Our Free Demo
          </motion.h2>
          <form>
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Name</label>
                <input type="text" id="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300" />
              </div>
              <div>
                <label htmlFor="whatsapp" className="block text-gray-700 font-bold mb-2">WhatsApp Number</label>
                <input type="text" id="whatsapp" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300" />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
                <input type="email" id="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300" />
              </div>
              <div>
                <label htmlFor="city" className="block text-gray-700 font-bold mb-2">City</label>
                <input type="text" id="city" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300" />
              </div>
              <div>
                <label htmlFor="course" className="block text-gray-700 font-bold mb-2">Course</label>
                <select id="course" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300">
                  <option>Digital Marketing with AI Tools</option>
                  <option>Advanced Excel</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="flex items-center">
                  <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300" />
                  <span className="ml-3 text-gray-700">I agree to receive updates on WhatsApp</span>
                </label>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-4 rounded-full shadow-xl hover:shadow-2xl transform transition-all duration-300 mt-8"
            >
              Submit
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
