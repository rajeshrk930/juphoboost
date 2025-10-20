import { Search, Lightbulb, Rocket, LineChart, TrendingUp, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import teamPhoto from '@assets/generated_images/Team_collaboration_office_photo_241f1003.png';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery & Analysis',
    description: 'We deep-dive into your business, audience, and market to understand opportunities and challenges.',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Strategy Development',
    description: 'Custom-tailored marketing strategies built on data insights and proven growth frameworks.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Execution & Launch',
    description: 'Rapid implementation of campaigns with precision targeting and creative excellence.',
  },
  {
    number: '04',
    icon: LineChart,
    title: 'Optimize & Scale',
    description: 'Continuous testing, optimization, and scaling to maximize performance and ROI.',
  },
];

export default function OurProcess() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Process
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A proven, systematic approach to driving measurable results and sustainable growth.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
              data-testid={`step-${index}`}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <div className="text-7xl font-bold font-mono text-muted/20 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4">
                    {step.number}
                  </div>
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg"
                  >
                    <step.icon className="h-8 w-8 text-primary-foreground" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </motion.div>
          ))}
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-foreground text-background rounded-lg overflow-hidden shadow-2xl"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-12 flex flex-col justify-center space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-md bg-red-500 flex items-center justify-center shadow-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-3xl font-bold"
                  >
                    25+
                  </motion.div>
                  <div className="text-sm text-background/80">Years driving growth</div>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-md bg-red-500 flex items-center justify-center shadow-lg">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-3xl font-bold"
                  >
                    1450+
                  </motion.div>
                  <div className="text-sm text-background/80">Projects completed successfully</div>
                </div>
              </motion.div>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-64 lg:h-auto overflow-hidden"
            >
              <img
                src={teamPhoto}
                alt="Team collaboration"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
