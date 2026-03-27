import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechFlow',
    content: 'Great work, very professional and fast delivery. The attention to detail in the UI was exceptional.',
    rating: 5,
    image: 'https://picsum.photos/seed/sarah/100/100',
  },
  {
    name: 'Michael Chen',
    role: 'Founder of Shoply',
    content: 'Understood requirements perfectly and delivered beyond expectations. A true full-stack expert.',
    rating: 5,
    image: 'https://picsum.photos/seed/michael/100/100',
  },
  {
    name: 'Emily Davis',
    role: 'Product Manager',
    content: 'The booking system built for us has transformed our operations. Highly recommended for complex SaaS projects.',
    rating: 5,
    image: 'https://picsum.photos/seed/emily/100/100',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-4"
          >
            What Clients Say
          </motion.h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Trusted by founders and businesses worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white dark:bg-neutral-800 rounded-3xl border border-neutral-200 dark:border-neutral-700 relative"
            >
              <Quote className="absolute top-6 right-8 text-neutral-100 dark:text-neutral-700" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-neutral-600 dark:text-neutral-400 mb-8 italic leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-neutral-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-neutral-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
