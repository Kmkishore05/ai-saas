import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { FEATURES } from '../utils/constants';
import { useScrollAnimation } from '../hooks';

const FeatureCard = ({ feature, index }) => {
  const ref = useScrollAnimation();

  const iconName = feature.icon;
  const IconComponent = LucideIcons[iconName];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className={`group relative glass p-6 rounded-2xl cursor-pointer overflow-hidden ${
        index === 0 ? 'md:col-span-2' : ''
      } ${index === 3 ? 'md:row-span-2' : ''}`}
    >
      {/* Gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Border glow */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-primary/50 transition-colors duration-300" />

      {/* Content */}
      <div className="relative z-10">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent mb-4 group-hover:scale-110 transition-transform duration-300">
          {IconComponent && <IconComponent size={24} className="text-white" />}
        </div>

        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
          {feature.title}
        </h3>

        <p className="text-white/60 text-sm group-hover:text-white/80 transition-colors">
          {feature.description}
        </p>

        {/* Arrow icon on hover */}
        <motion.div
          className="mt-4 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100"
          initial={{ x: -10 }}
          whileHover={{ x: 0 }}
        >
          <span className="text-sm font-medium">Learn more</span>
          <LucideIcons.ArrowRight size={16} />
        </motion.div>
      </div>
    </motion.div>
  );
};

export const Features = () => {
  const ref = useScrollAnimation();

  return (
    <section
      id="features"
      className="relative py-20 md:py-32 overflow-hidden"
      ref={ref}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-20 w-96 h-96 bg-secondary/20 rounded-full filter blur-3xl opacity-10" />
        <div className="absolute bottom-0 left-20 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Powerful{' '}
            <span className="gradient-text">Features</span>
          </motion.h2>

          <motion.p
            className="text-lg text-white/60 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Everything you need to build, deploy, and scale AI-powered applications
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
