import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import gsap from 'gsap';
import { STATS, COMPANIES } from '../utils/constants';
import { animateCountUp } from '../utils/animations';
import heroBg from "../assets/hero.png";


export const Hero = () => {
  const statsRefs = useRef([]);
  const containerRef = useRef(null);
const heading = [
  "Build",
  "AI",
  "Products",
  "Faster",
  "Than",
  "Ever",
];
 useEffect(() => {
  statsRefs.current.forEach((ref) => {
    const target = parseInt(ref.dataset.target);
    animateCountUp(ref, target, 2.5);
  });
}, []);

    // Particles animation
   

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative isolate min-h-screen overflow-hidden pt-32 pb-20" ref={containerRef}>
      {/* Background Elements */}
      {/* Aurora Background */}

<div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

  <motion.div
    className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full blur-[120px] opacity 60"
    style={{
      background:
        "radial-gradient(circle at center, rgba(99,102,241,.8) 0%, rgba(168,85,247,.6) 35%, transparent 75%)",
    }}
    animate={{
      x: [-120, 100, -120],
      y: [-80, 80, -80],
      scale: [1, 1.15, 1],
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      ease: "linear",
    }}
  />

  <motion.div
    className="absolute bottom-0 right-0 w-[700px] h-[700px] rounded-full blur-[120px] opacity-30"
    style={{
      background:
        "radial-gradient(circle,#06B6D4 0%,#2563EB 50%,transparent 70%)",
    }}
    animate={{
      x: [100, -100, 100],
      y: [80, -80, 80],
      scale: [1.2, 1, 1.2],
    }}
    transition={{
      duration: 24,
      repeat: Infinity,
      ease: "linear",
    }}
  />

</div>
{/* Hero Background Image */}

<div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden"> <motion.img src={heroBg} alt="Hero Background" className="w-full h-full object-cover object-center opacity-30 mix-blend-screen dark:opacity-25" initial={{ scale: 1.05 }} animate={{ scale: [1.05, 1.1, 1.05], }} transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", }} />

{/* Optional Overlay */}

<div className="absolute inset-0 bg-black/40 dark:bg-black/50" /> </div>

      {/* Particles */}
     {[...Array(120)].map((_, i) => (
  <motion.div
    key={i}
    className="absolute z-[2] rounded-full bg-white/40 particle"
    style={{
      width: Math.random() * 4 + 2,
      height: Math.random() * 4 + 2,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      filter: "blur(1px)",
    }}
    animate={{
      x: [0, Math.random() * 100 - 50, Math.random() * 150 - 75, 0],
      y: [0, -(Math.random() * 80), Math.random() * 40, 0],
      opacity: [0.2, 0.8, 0.4, 0.2],
      scale: [1, 1.5, 0.8, 1],
    }}
    transition={{
      duration: Math.random() * 12 + 12,
      repeat: Infinity,
      ease: "linear",
      delay: Math.random() * 10,
    }}
  />
))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <motion.div
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass"
              whileHover={{ scale: 1.05 }}
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary" />
              </span>
              <span className="text-sm font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Now in Public Beta
              </span>
            </motion.div>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants}>

<motion.h1
className="flex flex-wrap justify-center gap-4 text-5xl md:text-7xl font-bold leading-tight"
>

{heading.map((word,index)=>(

<motion.span

key={index}

initial={{
opacity:0,
y:120,
rotateX:-90,
}}

animate={{
opacity:1,
y:0,
rotateX:0,
}}

transition={{
duration:.8,
delay:index*.12,
ease:"easeOut"
}}

className={
word==="AI"
?"gradient-text inline-block"
:"inline-block"
}

>

{word}

</motion.span>

))}

</motion.h1>

</motion.div>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-600 dark:text-white/60 max-w-3xl mx-auto"
          >
            Experience the future of AI-powered automation. Streamline workflows, boost productivity, and scale your business with enterprise-grade infrastructure.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg font-semibold bg-gradient-to-r from-primary to-accent text-slate-900 dark:text-whitehover:shadow-lg shadow-lg transition-all duration-300 flex items-center gap-2 group"
            >
              Get Started
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 rounded-lg font-semibold btn-secondary flex items-center gap-2"
            >
              <Play size={20} />
              Watch Demo
            </motion.button>
          </motion.div>

          {/* Trusted Companies */}
          <motion.div variants={itemVariants} className="pt-8">
            <p className="text-sm text-white/50 mb-6">Trusted by leading companies</p>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {COMPANIES.map((company) => (
                <motion.div
                  key={company}
                  className="text-slate-400 dark:text-white/40 font-semibold hover:text-white/70 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  {company}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          className="mt-20 relative"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="relative rounded-2xl overflow-hidden glass p-2">
            <div className="rounded-xl bg-gradient-to-br from-dark-card to-dark-bg p-6 space-y-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="space-y-4">
                <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg animate-pulse" />
                <div className="flex gap-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex-1 h-20 bg-white/5 rounded-lg animate-pulse"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Glow effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-secondary opacity-10 blur-lg rounded-2xl -z-10" />
        </motion.div>

        {/* Statistics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                <span
                  ref={(el) => {
                    if (el) {
                      el.dataset.target = stat.value;
                      statsRefs.current.push(el);
                    }
                  }}
                >
                  0
                </span>
                {stat.suffix}
              </div>
              <p className="text-sm text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
