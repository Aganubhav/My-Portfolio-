import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import achievementsData from '@/data/achievements.json';

export default function Achievements() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="achievements" className="py-24 relative bg-black/20">
      <div className="container mx-auto px-6">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Milestones & <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Achievements</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="glass-card p-6 rounded-2xl border border-white/5 hover:border-yellow-500/30 transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 shrink-0 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 mt-1">
                <Trophy size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{achievement.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
