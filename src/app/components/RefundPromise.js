'use client';

import { motion } from 'framer-motion';

const RefundPromise = () => {
  return (
    <section id="refund" className="py-20 bg-blue-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block bg-white text-blue-600 rounded-full p-4 mb-4">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Placement-Support Promise</h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">As per our Terms and Conditions, if our placement support does not meet the promised standards, you are eligible for a 40% refund. Your success is our commitment.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default RefundPromise;
