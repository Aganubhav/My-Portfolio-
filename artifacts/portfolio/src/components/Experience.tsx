import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Briefcase } from 'lucide-react';
import experienceData from '@/data/experience.json';

export default function Experience() {
  const { ref, isInView } = useScrollReveal(false, "-100px");

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">Experience</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent to-primary rounded-full mx-auto" />
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />

          {experienceData.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start mb-12 ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-background -translate-x-[7.5px] md:-translate-x-1/2 mt-6 z-10" />

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 w-full md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    </div>
                    <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                      <span className="text-lg font-medium text-zinc-300">{exp.company}</span>
                      <span className="text-sm font-semibold text-accent px-3 py-1 rounded-full bg-accent/10">{exp.date}</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="text-zinc-400 text-sm leading-relaxed flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {desc}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.techStack.map((tech) => (
                        <span key={tech} className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
