'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'What is the class schedule?',
    answer: 'Classes are held 3 days a week, typically in the evenings.',
  },
  {
    question: 'Are class recordings available?',
    answer: 'Yes, all classes are recorded and available for you to watch anytime.',
  },
  {
    question: 'What are the EMI options?',
    answer: 'We offer flexible EMI options to make the program affordable for everyone.',
  },
  {
    question: 'Will I get a certificate?',
    answer: 'Yes, you will receive a certificate upon successful completion of the program.',
  },
];

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-gray-900 font-display">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.button
                className="w-full flex justify-between items-center text-left text-xl font-semibold text-gray-800 p-6 focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="pr-4">{faq.question}</span>
                <motion.span
                  className="flex-shrink-0"
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </motion.span>
              </motion.button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, paddingBottom: 0, paddingTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', paddingBottom: 24, paddingTop: 0 }}
                    exit={{ opacity: 0, height: 0, paddingBottom: 0, paddingTop: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden text-gray-600 px-6"
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
