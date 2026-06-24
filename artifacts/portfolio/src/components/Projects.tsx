import { motion } from 'framer-motion';
import { Github, ExternalLink, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import projectsData from '@/data/projects.json';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Projects() {
  const { ref, isInView } = useScrollReveal();
  const featured = projectsData.find(p => p.isFeatured);
  const others = projectsData.filter(p => !p.isFeatured);

  return (
    <section id="projects" className="py-24 relative bg-black/30">
      <div className="container mx-auto px-6">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Projects</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        {/* Featured Project */}
        {featured && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="glass-card rounded-3xl overflow-hidden border border-primary/20 relative group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-primary/20">
                      <Cpu size={14} /> Featured Project
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{featured.title}</h3>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" className="bg-white/5 border-white/10 hover:bg-white/10" asChild>
                      <a href={featured.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" /> Source
                      </a>
                    </Button>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-white" asChild>
                      <a href={featured.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">The Problem</h4>
                      <p className="text-zinc-400 leading-relaxed">{featured.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">The Solution</h4>
                      <p className="text-zinc-400 leading-relaxed">{featured.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Impact</h4>
                      <p className="text-accent font-medium">{featured.impact}</p>
                    </div>
                  </div>
                  <div className="space-y-6 bg-black/20 p-6 rounded-2xl border border-white/5">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Architecture & Key Features</h4>
                      <p className="text-zinc-400 text-sm mb-4">{featured.architecture}</p>
                      <ul className="space-y-2 mb-6">
                        {featured.keyFeatures?.map((feature, i) => (
                          <li key={i} className="flex items-center text-zinc-300 text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-2" /> {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {featured.techStack.map(tech => (
                          <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/20 transition-all flex flex-col h-full group"
            >
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">{project.description}</p>
              
              <div className="mb-6 flex flex-wrap gap-2">
                {project.techStack.map(tech => (
                  <span key={tech} className="text-[10px] px-2 py-1 rounded-sm bg-white/5 text-zinc-400 uppercase tracking-wider">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-auto pt-4 border-t border-white/10">
                <Button variant="ghost" size="sm" className="flex-1 text-zinc-400 hover:text-white hover:bg-white/5" asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> Code
                  </a>
                </Button>
                <Button variant="ghost" size="sm" className="flex-1 text-zinc-400 hover:text-white hover:bg-white/5" asChild>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Live
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
