import React from 'react';
import { motion } from 'motion/react';
import { Layout, ShoppingBag, Calendar, Cpu, BarChart3 } from 'lucide-react';

const services = [
  {
    title: 'Business Websites',
    description: 'Modern, fast, and conversion-focused websites for businesses.',
    icon: Layout,
    color: 'bg-blue-500',
  },
  {
    title: 'E-commerce Stores',
    description: 'High-converting online stores with premium UI and smooth user experience.',
    icon: ShoppingBag,
    color: 'bg-purple-500',
  },
  {
    title: 'Booking Systems',
    description: 'Custom appointment systems for service-based businesses.',
    icon: Calendar,
    color: 'bg-emerald-500',
  },
  {
    title: 'AI-Powered Web Apps',
    description: 'Custom AI tools to automate workflows and improve productivity.',
    icon: Cpu,
    color: 'bg-orange-500',
  },
  {
    title: 'Dashboards & Admin Panels',
    description: 'Powerful internal tools to manage data, users, and operations.',
    icon: BarChart3,
    color: 'bg-pink-500',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4"
          >
            Services I Offer
          </motion.h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Tailored solutions to help your business thrive in the digital age.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white dark:bg-neutral-800 rounded-3xl border border-neutral-200 dark:border-neutral-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all group"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                {service.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
