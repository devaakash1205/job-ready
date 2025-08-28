'use client';

import { motion } from 'framer-motion';

const outcomes = {
  jobRoles: ['Digital Marketing Manager', 'SEO Specialist', 'Data Analyst'],
  salaryRange: '$50,000 - $80,000',
  tools: ['/google-ads.svg', '/google-analytics.svg', '/chatgpt.svg', '/canva.svg'],
  companies: ['/google.svg', '/facebook.svg', '/amazon.svg', '/microsoft.svg'],
};

const Outcomes = () => {
  return (
    <section id="outcomes" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Career Outcomes</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-4">Job Roles</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              {outcomes.jobRoles.map((role, index) => (
                <li key={index}>{role}</li>
              ))}
            </ul>
            <h3 className="text-2xl font-bold mt-8 mb-4">Salary Range</h3>
            <p className="text-gray-600">{outcomes.salaryRange}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-4">Tools You&apos;ll Master</h3>
            <div className="flex flex-wrap gap-4 mb-8">
              {outcomes.tools.map((tool, index) => (
                <motion.img
                  key={index}
                  src={tool}
                  alt="Tool Logo"
                  className="h-12"
                  whileHover={{ scale: 1.1 }}
                />
              ))}
            </div>
            <h3 className="text-2xl font-bold mb-4">Potential Employers</h3>
            <div className="flex flex-wrap gap-4">
              {outcomes.companies.map((company, index) => (
                <motion.img
                  key={index}
                  src={company}
                  alt="Company Logo"
                  className="h-12"
                  whileHover={{ scale: 1.1 }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Outcomes;
