import React from 'react';
import { motion } from 'motion/react';

const steps = [
  {
    number: '01',
    title: 'Understanding your requirements',
    description: 'We dive deep into your business goals, target audience, and specific needs.',
  },
  {
    number: '02',
    title: 'Planning and UI design',
    description: 'Creating wireframes and high-fidelity designs that align with your brand identity.',
  },
  {
    number: '03',
    title: 'Development and testing',
    description: 'Building your product with clean code and rigorous testing for all devices.',
  },
  {
    number: '04',
    title: 'Delivery and support',
    description: 'Launching your product and providing ongoing support to ensure long-term success.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4"
          >
            My Process
          </motion.h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            A systematic approach to turning your vision into a reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 bg-white dark:bg-neutral-800 rounded-3xl border border-neutral-200 dark:border-neutral-700"
            >
              <div className="text-5xl font-black text-blue-600/10 dark:text-blue-400/10 absolute top-6 right-8">
                {step.number}
              </div>
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-blue-500/20">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
                {step.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
