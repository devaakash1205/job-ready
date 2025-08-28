'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const steps = [
  {
    title: 'Sign Up',
    description: 'Create your account and get started in minutes.',
    icon: '/images/icon-signup.svg',
  },
  {
    title: 'Choose a Course',
    description: 'Browse our extensive library of courses.',
    icon: '/images/icon-choose.svg',
  },
  {
    title: 'Start Learning',
    description: 'Learn at your own pace with our flexible platform.',
    icon: '/images/icon-learn.svg',
  },
  {
    title: 'Get Certified',
    description: 'Receive a certificate upon course completion.',
    icon: '/images/icon-certify.svg',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-display">How It Works</h2>
          <p className="text-lg text-gray-600 mt-4">A simple, straightforward path to mastering new skills.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="relative mb-6">
                <Image src={step.icon} alt={step.title} width={100} height={100} className="mx-auto"/>
                <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold">{index + 1}</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
