import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../utils/constants';
import { useScrollAnimation } from '../hooks';

export const Testimonials = () => {
  const ref = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="testimonials"
      className="relative py-20 md:py-32 overflow-hidden"
      ref={ref}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full filter blur-3xl opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by{' '}
            <span className="gradient-text">Leaders</span>
          </h2>

          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            See what industry leaders say about our platform
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="group glass p-8 rounded-2xl hover:border-primary/50 transition-all duration-300 cursor-pointer"
              whileHover={{
                y: -5,
                boxShadow: '0 20px 40px rgba(108, 99, 255, 0.1)',
              }}
            >
              {/* Content */}
              <div className="mb-6">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      <Star
                        size={18}
                        className="fill-secondary text-secondary"
                      />
                    </motion.div>
                  ))}
                </div>

                <p className="text-white/80 text-lg mb-6">"{testimonial.content}"</p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <motion.img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                  whileHover={{ scale: 1.1 }}
                />

                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-white/60">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Infinite Marquee */}
        <motion.div
          className="mt-20 pt-20 border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-center text-white/60 mb-8">Trusted by</p>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-8 w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-8">
                  {['OpenAI', 'Vercel', 'Linear', 'Notion', 'Stripe', 'Framer'].map(
                    (company) => (
                      <div
                        key={`${i}-${company}`}
                        className="whitespace-nowrap font-semibold text-white/40 hover:text-white/70 transition-colors"
                      >
                        {company}
                      </div>
                    )
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
