import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCountUp } from '@/hooks/useCountUp';
import { Badge } from '@/components/ui/badge';
import profile from '@/data/profile.json';

const highlights = [
  "GenAI Engineering", "Data Analytics", "SQL", "Machine Learning", 
  "Data Science", "Prompt Engineering", "Model Evaluation"
];

function StatCard({ label, value }: { label: string; value: number }) {
  const { ref, isInView } = useScrollReveal();
  const count = useCountUp(value, 2000, isInView);

  return (
    <div ref={ref} className="glass-card p-6 rounded-2xl text-center flex flex-col items-center justify-center border border-white/5 hover:border-white/10 transition-colors">
      <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{count}+</div>
      <div className="text-sm text-zinc-400 font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function About() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Me</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-zinc-300 mb-6 leading-relaxed">
              I am a driven Computer Science Engineering student specializing in Data Science. 
              My expertise lies at the intersection of Generative AI, data analytics, and software development.
            </p>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              I don't just write code; I build intelligent systems that solve real-world problems. 
              Whether it's optimizing data pipelines, evaluating LLMs, or developing AI-powered applications, 
              I bring a blend of analytical rigor and creative problem-solving to every project.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {highlights.map((highlight, index) => (
                <Badge key={index} variant="secondary" className="bg-white/5 hover:bg-white/10 text-zinc-200 border-white/10 px-3 py-1.5 text-sm">
                  {highlight}
                </Badge>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <StatCard label="Projects" value={profile.stats.projects} />
            <StatCard label="Certifications" value={profile.stats.certifications} />
            <StatCard label="Achievements" value={profile.stats.achievements} />
            <StatCard label="Coding Profiles" value={profile.stats.codingProfiles} />
          </div>
        </div>
      </div>
    </section>
  );
}
