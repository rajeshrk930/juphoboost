import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Star, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import heroImage from '@assets/generated_images/Illustrated_hero_team_collaboration_440e168f.png';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="text-center space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight max-w-4xl mx-auto"
          >
            Boost your business with results-driven paid search ads!
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Our seasoned team of paid search specialists, strategic cutting-edge technology
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex justify-center"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('chat')}
              className="group rounded-full px-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              data-testid="button-lets-talk"
            >
              LET'S TALK
            </Button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="relative max-w-3xl mx-auto"
          >
            <img
              src={heroImage}
              alt="Team Collaboration Illustration"
              className="w-full h-auto"
              data-testid="img-hero"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-8 pt-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-primary/20 border-2 border-background"
                />
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-primary/30 border-2 border-background"
                />
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-primary/40 border-2 border-background"
                />
              </div>
              <div className="text-left">
                <div className="text-sm font-medium">Meet Our Experts</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Award className="h-5 w-5 text-primary" />
              <span className="font-semibold">Google Partner Agency</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-md border border-card-border shadow-sm">
                <Award className="h-4 w-4 text-red-500" />
                <span className="text-sm font-semibold">Clutch</span>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-red-500 text-red-500" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">1500+ Reviews</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
