'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Sarah L.',
    title: 'Marketing Manager',
    feedback: 'HiStudy has been a game-changer for our team. The courses are comprehensive, engaging, and directly applicable to our daily work. We have seen a significant improvement in our team’s skills and productivity.',
    image: '/images/testimonial-01.jpg',
  },
  {
    name: 'David C.',
    title: 'Lead Developer',
    feedback: 'The platform is incredibly user-friendly, and the quality of the content is top-notch. The instructors are experts in their fields and provide practical insights that are hard to find elsewhere.',
    image: '/images/testimonial-02.jpg',
  },
  {
    name: 'Emily R.',
    title: 'HR Director',
    feedback: 'We have been using HiStudy for our employee training programs, and the results have been outstanding. The courses are well-structured, and the platform provides excellent tracking and reporting features.',
    image: '/images/testimonial-03.jpg',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-display">What Our Clients Say</h2>
          <p className="text-lg text-gray-600 mt-4">We are trusted by leading companies and teams around the world.</p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 rounded-lg shadow-lg p-8"
            >
              <div className="flex items-center mb-6">
                <Image src={testimonial.image} alt={testimonial.name} width={80} height={80} className="rounded-full" />
                <div className="ml-4">
                  <h3 className="text-xl font-bold text-gray-900">{testimonial.name}</h3>
                  <p className="text-gray-600">{testimonial.title}</p>
                </div>
              </div>
              <p className="text-gray-600 text-lg">&quot;{testimonial.feedback}&quot;</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
