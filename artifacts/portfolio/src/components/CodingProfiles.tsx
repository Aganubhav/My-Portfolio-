import { motion } from 'framer-motion';
import { SiLeetcode, SiHackerrank, SiCodechef, SiGithub } from 'react-icons/si';
import { ExternalLink } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import codingData from '@/data/codingProfiles.json';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, React.ElementType> = {
  'LeetCode': SiLeetcode,
  'HackerRank': SiHackerrank,
  'CodeChef': SiCodechef,
  'GitHub': SiGithub,
};

const colorMap: Record<string, string> = {
  'LeetCode': 'text-[#FFA116] group-hover:text-[#FFA116]',
  'HackerRank': 'text-[#00EA64] group-hover:text-[#00EA64]',
  'CodeChef': 'text-[#5B4638] group-hover:text-[#5B4638]',
  'GitHub': 'text-white group-hover:text-white',
};

const borderMap: Record<string, string> = {
  'LeetCode': 'hover:border-[#FFA116]/50',
  'HackerRank': 'hover:border-[#00EA64]/50',
  'CodeChef': 'hover:border-[#5B4638]/50',
  'GitHub': 'hover:border-white/50',
};

export default function CodingProfiles() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="coding" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Coding <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Profiles</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {codingData.map((profile, index) => {
            const Icon = iconMap[profile.platform];
            return (
              <motion.div
                key={profile.platform}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card p-6 rounded-2xl border border-white/5 transition-all group ${borderMap[profile.platform]}`}
              >
                <div className="flex flex-col items-center text-center h-full">
                  <div className={`text-4xl mb-4 text-zinc-500 transition-colors ${colorMap[profile.platform]}`}>
                    {Icon && <Icon />}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{profile.platform}</h3>
                  <p className="text-sm text-zinc-400 mb-4">@{profile.username}</p>
                  <div className="mt-auto w-full">
                    <div className="bg-black/30 rounded-lg p-3 mb-4 border border-white/5">
                      <span className="text-sm font-semibold text-zinc-200">{profile.stats}</span>
                    </div>
                    <Button variant="outline" className="w-full bg-white/5 border-white/10 hover:bg-white/10" asChild>
                      <a href={profile.link} target="_blank" rel="noopener noreferrer">
                        View Profile <ExternalLink className="ml-2 h-3 w-3" />
                      </a>
                    </Button>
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
