import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Award, FileBadge, CheckCircle2 } from 'lucide-react';
import certsData from '@/data/certifications.json';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
};

export default function Certifications() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="certifications" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Certifications</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent to-secondary rounded-full mx-auto" />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {certsData.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-all hover:-translate-y-1 relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 text-accent">
                  {cert.issuer.includes('Oracle') ? <FileBadge /> : <Award />}
                </div>
                <h3 className="text-lg font-bold text-white mb-2 leading-tight flex-grow">{cert.name}</h3>
                <div className="flex items-center justify-between mt-4 text-sm text-zinc-400">
                  <span>{cert.issuer}</span>
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
