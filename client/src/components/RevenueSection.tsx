import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function RevenueSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          Increase Your Brand's Revenue with Jupho
        </h2>
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
          Join 200+ brands that have transformed their marketing performance and achieved exponential growth with our proven strategies.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            size="lg"
            variant="secondary"
            onClick={() => scrollToSection('chat')}
            className="group"
            data-testid="button-revenue-cta"
          >
            Start Growing Today
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('reviews')}
            className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            data-testid="button-view-results"
          >
            View Client Results
          </Button>
        </div>
      </div>
    </section>
  );
}
