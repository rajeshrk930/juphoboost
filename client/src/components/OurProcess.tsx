import { Search, Lightbulb, Rocket, LineChart } from 'lucide-react';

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
    <section className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Process
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A proven, systematic approach to driving measurable results and sustainable growth.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative"
              data-testid={`step-${index}`}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <div className="text-7xl font-bold font-mono text-muted/20 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4">
                    {step.number}
                  </div>
                  <div className="relative z-10 w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                    <step.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
