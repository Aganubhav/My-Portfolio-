import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import skillsData from '@/data/skills.json';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
};

export default function Skills() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="skills" className="py-24 relative bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Arsenal</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-secondary to-primary rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, index) => (
            <motion.div 
              key={category.category}
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="glass-card p-8 rounded-2xl border border-white/5"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={itemVariants}
                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-zinc-300 hover:bg-primary/20 hover:text-white hover:border-primary/50 transition-all cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
