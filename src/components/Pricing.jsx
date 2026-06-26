import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../utils/constants';
import { useScrollAnimation } from '../hooks';

export const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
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

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="pricing" className="relative py-20 md:py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-20 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl opacity-10" />
        <div className="absolute bottom-0 right-20 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl opacity-10" />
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
            Simple, Transparent{' '}
            <span className="gradient-text">Pricing</span>
          </h2>

          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-8">
            Choose the perfect plan for your needs. Always flexible to scale.
          </p>

          {/* Toggle */}
          <motion.div
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className={isYearly ? 'text-white/60' : 'text-white font-medium'}>
              Monthly
            </span>

            <motion.button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                isYearly ? 'bg-primary' : 'bg-white/20'
              }`}
              whileHover={{ scale: 1.05 }}
            >
              <motion.span
                layout
                className="inline-block h-6 w-6 transform rounded-full bg-white"
                animate={{
                  x: isYearly ? 28 : 4,
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </motion.button>

            <span className={!isYearly ? 'text-white/60' : 'text-white font-medium'}>
              Yearly <span className="text-secondary text-sm">-20%</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {PRICING_PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              variants={cardVariants}
              className={`relative rounded-2xl overflow-hidden group transition-all duration-300 ${
                plan.popular ? 'md:scale-105' : ''
              }`}
              whileHover={{ y: -20 }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  className="absolute -top-5 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold"
                  initial={{ y: -20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Most Popular
                </motion.div>
              )}

              {/* Card Background */}
              <div className={`glass p-8 h-full flex flex-col ${
                plan.popular ? 'ring-2 ring-primary' : ''
              }`}>
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-white/60 text-sm mb-4">{plan.description}</p>

                  <div className="flex items-baseline gap-2">
                    {plan.monthlyPrice ? (
                      <>
                        <span className="text-5xl font-bold">
                          ${isYearly ? Math.floor(plan.yearlyPrice) : plan.monthlyPrice}
                        </span>
                        <span className="text-white/60">
                          {isYearly ? '/year' : '/month'}
                        </span>
                      </>
                    ) : (
                      <span className="text-2xl font-semibold">Custom Pricing</span>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className={`w-full py-3 rounded-lg font-semibold mb-8 transition-all duration-300 ${
                    plan.popular
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  {plan.cta}
                </motion.button>

                {/* Features */}
                <div className="space-y-4 flex-1">
                  {plan.features.map((feature) => (
                    <motion.div
                      key={feature}
                      className="flex items-start gap-3"
                      whileHover={{ x: 5 }}
                    >
                      <Check size={20} className="text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/80">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Glow effect */}
              {plan.popular && (
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent opacity-10 blur-lg rounded-2xl -z-10" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
