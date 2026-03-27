import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Zap, Target, Layers } from 'lucide-react';

const reasons = [
  {
    title: 'Clean, modern UI design',
    description: 'Interfaces that are not just beautiful, but intuitive and user-centric.',
    icon: Layers,
  },
  {
    title: 'Fast delivery',
    description: 'Optimized workflows and expertise allow for rapid development without quality loss.',
    icon: Zap,
  },
  {
    title: 'Business-focused solutions',
    description: 'Every line of code is written with your business goals and ROI in mind.',
    icon: Target,
  },
  {
    title: 'Scalable and maintainable code',
    description: 'Building foundations that grow with your business, using industry best practices.',
    icon: CheckCircle2,
  },
];

export default function WhyChooseMe() {
  return (
    <section className="py-24 bg-blue-600 dark:bg-blue-700 overflow-hidden relative">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Why Work With Me
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-blue-100 mb-10 leading-relaxed"
            >
              I don't just build websites; I build digital assets that drive growth and solve complex business challenges.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <a
                href="#contact"
                className="inline-flex px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all hover:scale-105 active:scale-95"
              >
                Let's Talk
              </a>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-4">
                  <reason.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
