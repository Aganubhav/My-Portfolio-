import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profile from '@/data/profile.json';

const roles = ["GenAI Engineer", "Data Analytics Enthusiast", "Data Science Student", "Problem Solver"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden" id="home">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float opacity-50 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-secondary/20 rounded-full blur-[150px] animate-float-delayed opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs font-medium text-zinc-300 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          {profile.location} 📍
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white mb-6 uppercase"
        >
          {profile.name.split(' ')[0]} <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">{profile.name.split(' ')[1]}</span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-12 mb-8"
        >
          <p className="text-xl md:text-3xl font-medium text-zinc-400">
            I am a <span className="text-white font-semibold">{roles[roleIndex]}</span>
          </p>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto"
        >
          {profile.bio}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-8 py-6 h-auto" onClick={() => scrollTo('#projects')}>
            View Projects
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 py-6 h-auto border-white/10 hover:bg-white/5" onClick={() => scrollTo('#contact')}>
            Contact Me
          </Button>
          <Button size="lg" variant="secondary" className="w-full sm:w-auto rounded-full px-8 py-6 h-auto glass-card border-none hover:bg-white/10">
            <FileText className="mr-2 h-4 w-4" /> Resume
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex justify-center gap-6"
        >
          <a href={profile.socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors" data-testid="link-github-hero">
            <Github size={24} />
            <span className="sr-only">GitHub</span>
          </a>
          <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors" data-testid="link-linkedin-hero">
            <Linkedin size={24} />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href={`mailto:${profile.socialLinks.email}`} className="text-zinc-500 hover:text-white transition-colors" data-testid="link-email-hero">
            <Mail size={24} />
            <span className="sr-only">Email</span>
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500 animate-bounce cursor-pointer"
        onClick={() => scrollTo('#about')}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
