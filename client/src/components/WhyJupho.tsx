import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, Brain, Gauge, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const reasons = [
  {
    icon: Brain,
    title: 'Data-Driven Decisions',
    description: 'Every strategy is backed by comprehensive data analysis and market intelligence, ensuring optimal resource allocation and maximum impact.',
  },
  {
    icon: Gauge,
    title: 'Proven Track Record',
    description: 'With 200+ successful campaigns and $50M+ in client revenue generated, our results speak for themselves.',
  },
  {
    icon: Award,
    title: 'Industry Experts',
    description: 'Our team consists of certified specialists with years of experience in performance marketing and growth strategy.',
  },
  {
    icon: Shield,
    title: 'Transparent Reporting',
    description: 'Real-time dashboards and detailed monthly reports keep you informed of every metric that matters to your business.',
  },
];

export default function WhyJupho() {
  return (
    <section id="why-jupho" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Jupho?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We combine cutting-edge technology with human expertise to deliver unmatched results.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className="hover-elevate transition-all duration-300 h-full group"
                data-testid={`reason-${index}`}
              >
                <CardHeader className="space-y-4">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-14 h-14 rounded-md bg-chart-2/10 flex items-center justify-center group-hover:bg-chart-2/20 transition-colors"
                  >
                    <reason.icon className="h-7 w-7 text-chart-2" />
                  </motion.div>
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">{reason.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {reason.description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
