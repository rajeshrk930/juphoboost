import { Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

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
    <section id="clients" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-medium text-muted-foreground mb-4">
            Increase your brand's revenue with Jupho
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center justify-center p-6 bg-card rounded-md hover-elevate transition-all duration-300 shadow-sm"
              data-testid={`client-${index}`}
            >
              <Building2 className="h-12 w-12 text-muted-foreground/40 mb-3" />
              <div className="text-center">
                <div className="font-semibold text-foreground">{client.name}</div>
                <div className="text-sm text-muted-foreground">{client.industry}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
