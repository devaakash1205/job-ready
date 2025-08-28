'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const courses = [
  {
    title: 'Digital Marketing',
    description: 'Learn the latest strategies to grow a business.',
    icon: '/images/icon-marketing.svg',
  },
  {
    title: 'UI/UX Design',
    description: 'Create stunning and user-friendly interfaces.',
    icon: '/images/icon-design.svg',
  },
  {
    title: 'Web Development',
    description: 'Build modern and responsive websites.',
    icon: '/images/icon-development.svg',
  },
  {
    title: 'Data Science',
    description: 'Turn data into actionable insights.',
    icon: '/images/icon-data.svg',
  },
];

const Courses = () => {
  return (
    <section id="courses" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-display">Explore Our Courses</h2>
          <p className="text-lg text-gray-600 mt-4">Choose from a variety of courses designed to help you succeed.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              <div className="p-8">
                <div className="mb-6">
                  <Image src={course.icon} alt={course.title} width={80} height={80} className="mx-auto" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{course.title}</h3>
                <p className="text-gray-600 mb-6">{course.description}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-bold text-blue-600 hover:text-blue-700 transition duration-300"
                >
                  Learn More
                </motion.button>
              </div>
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
