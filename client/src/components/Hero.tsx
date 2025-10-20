import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import heroImage from '@assets/generated_images/Marketing_analytics_dashboard_hero_image_79ba44a4.png';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-48 lg:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              Transform Your Brand Into a Revenue Machine
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Data-driven performance marketing that delivers measurable results. We help ambitious brands scale faster with proven strategies and expert execution.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection('chat')}
                className="group"
                data-testid="button-get-started"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('services')}
                data-testid="button-view-services"
              >
                <Play className="mr-2 h-4 w-4" />
                View Our Services
              </Button>
            </div>
            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <div className="text-4xl md:text-5xl font-bold font-mono text-chart-2">350%</div>
                <div className="text-sm text-muted-foreground mt-1">Avg. ROI Increase</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold font-mono text-chart-2">$50M+</div>
                <div className="text-sm text-muted-foreground mt-1">Revenue Generated</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold font-mono text-chart-2">200+</div>
                <div className="text-sm text-muted-foreground mt-1">Brands Scaled</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img
                src={heroImage}
                alt="Marketing Analytics Dashboard"
                className="w-full h-auto"
                data-testid="img-hero"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
