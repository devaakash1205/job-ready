'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative pt-52 pb-48 bg-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-50 via-blue-50 to-white"></div>
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl opacity-50 animate-pulse animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-extrabold text-gray-900 font-display tracking-tight leading-tight mb-6"
            >
              Unlock Your Potential with Our Digital Marketing Course
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-500 mb-8"
            >
              Master the art of digital marketing with our comprehensive, hands-on course. Become a certified professional and land your dream job.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center md:justify-start space-x-4"
            >
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transform transition-all duration-300"
              >
                Enroll Now
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                className="bg-transparent hover:bg-gray-100 text-blue-600 font-semibold py-4 px-10 border border-blue-500 rounded-full shadow-lg hover:shadow-xl transform transition-all duration-300"
              >
                View Courses
              </motion.button>
            </motion.div>
            <div className="mt-16 text-gray-500">
              <p className="font-semibold mb-2">Trusted by employees at:</p>
              <div className="flex flex-wrap justify-center md:justify-start space-x-6">
                <motion.div whileHover={{ scale: 1.1 }} className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Image src="/images/company-logo-01.svg" alt="Company Logo" width={100} height={40} />
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Image src="/images/company-logo-02.svg" alt="Company Logo" width={100} height={40} />
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Image src="/images/company-logo-03.svg" alt="Company Logo" width={100} height={40} />
                </motion.div>
              </div>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <Image 
              src="/images/hero-image-01.png" 
              alt="Digital Marketing Course"
              width={600} 
              height={600}
              className="rounded-lg shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
