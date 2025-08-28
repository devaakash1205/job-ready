'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const instructors = [
  {
    name: 'John Doe',
    title: 'Digital Marketing Expert',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Jane Smith',
    title: 'SEO Specialist',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Peter Jones',
    title: 'Social Media Guru',
    image: 'https://randomuser.me/api/portraits/men/34.jpg',
  },
  {
    name: 'Mary Williams',
    title: 'Content Strategist',
    image: 'https://randomuser.me/api/portraits/women/46.jpg',
  },
];

const Instructors = () => {
  return (
    <section id="instructors" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-gray-900 font-display">
          Meet Our Instructors
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {instructors.map((instructor, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Image
                src={instructor.image}
                alt={instructor.name}
                width={160}
                height={160}
                className="w-40 h-40 rounded-full mx-auto mb-6 shadow-lg"
              />
              <h3 className="text-2xl font-bold text-gray-800">{instructor.name}</h3>
              <p className="text-lg text-blue-500">{instructor.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Instructors;
