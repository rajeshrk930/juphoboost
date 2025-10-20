import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TrendingUp, Target, Zap, BarChart3, Users, Megaphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const services = [
  {
    icon: TrendingUp,
    title: 'Performance Marketing',
    description: 'Data-driven campaigns across paid search, social, and display that maximize your ROI and drive qualified traffic.',
  },
  {
    icon: Target,
    title: 'Conversion Optimization',
    description: 'Systematic testing and optimization to turn more visitors into customers and increase your revenue per user.',
  },
  {
    icon: Zap,
    title: 'Marketing Automation',
    description: 'Streamline your marketing with intelligent automation that nurtures leads and personalizes customer journeys.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    description: 'Deep-dive analytics and actionable insights that inform strategy and uncover growth opportunities.',
  },
  {
    icon: Users,
    title: 'Audience Strategy',
    description: 'Advanced targeting and segmentation to reach the right people with the right message at the right time.',
  },
  {
    icon: Megaphone,
    title: 'Brand Growth',
    description: 'Holistic brand-building strategies that establish market presence and drive long-term customer loyalty.',
  },
];

export default function WhatWeDo() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-12 md:mb-16">
          <div className="text-sm text-muted-foreground mb-2">WHAT WE DO</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 max-w-2xl">
            Driving success through strategic paid search advertising!
          </h2>
          <button className="text-sm font-medium text-foreground hover-elevate px-4 py-2 rounded-md border border-border">
            ABOUT JUPHO AGENCY →
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className="hover-elevate transition-all duration-300 h-full group"
                data-testid={`card-service-${index}`}
              >
                <CardHeader className="space-y-4">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                  >
                    <service.icon className="h-6 w-6 text-primary" />
                  </motion.div>
                  <div className="space-y-2">
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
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
