import { Building2 } from 'lucide-react';

const clients = [
  { name: 'TechFlow', industry: 'SaaS' },
  { name: 'Zenith Retail', industry: 'E-commerce' },
  { name: 'Pulse Finance', industry: 'FinTech' },
  { name: 'NovaCare', industry: 'Healthcare' },
  { name: 'Stellar Ed', industry: 'EdTech' },
  { name: 'Horizon Hotels', industry: 'Hospitality' },
];

export default function ClientsShowcase() {
  return (
    <section id="clients" className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted by Leading Brands
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We've helped companies across industries achieve remarkable growth and market leadership.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 bg-background rounded-md hover-elevate transition-all duration-300"
              data-testid={`client-${index}`}
            >
              <Building2 className="h-12 w-12 text-muted-foreground/40 mb-3" />
              <div className="text-center">
                <div className="font-semibold text-foreground">{client.name}</div>
                <div className="text-sm text-muted-foreground">{client.industry}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
