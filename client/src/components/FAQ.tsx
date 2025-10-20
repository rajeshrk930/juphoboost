import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';

const faqs = [
  {
    question: 'What makes Jupho different from other marketing agencies?',
    answer: 'We focus exclusively on performance and measurable results. Every campaign is built on data, rigorously tested, and continuously optimized. Our transparent reporting means you see exactly where your investment goes and what returns it generates.',
  },
  {
    question: 'How quickly can I expect to see results?',
    answer: 'Most clients see initial improvements within 30-60 days, with significant results by month 3-4. However, sustainable growth is a marathon, not a sprint. We focus on building systems that deliver compounding returns over time.',
  },
  {
    question: 'What industries do you work with?',
    answer: 'We work with B2B and B2C brands across SaaS, e-commerce, healthcare, education, finance, and more. Our data-driven approach adapts to any industry with online customer acquisition needs.',
  },
  {
    question: 'Do you require long-term contracts?',
    answer: 'We offer flexible engagement options. While we recommend at least 6 months to achieve meaningful results, we provide month-to-month options for businesses that prefer flexibility. Our retention rate speaks for itself.',
  },
  {
    question: 'How do you measure success?',
    answer: 'Success metrics are defined collaboratively based on your business goals. Common KPIs include ROI, customer acquisition cost, conversion rates, revenue growth, and lifetime value. We provide real-time dashboards and detailed monthly reports.',
  },
  {
    question: 'What is your pricing structure?',
    answer: 'Our pricing is customized based on your goals, industry, and scope. We offer performance-based models, monthly retainers, and project-based pricing. Schedule a consultation to receive a tailored proposal for your business.',
  },
];

export default function FAQ() {
  return (
    <section id="faqs" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Everything you need to know about working with Jupho.
          </p>
        </div>
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <AccordionItem
                value={`item-${index}`}
                className="border border-border rounded-md px-6 bg-card hover-elevate transition-all"
                data-testid={`faq-${index}`}
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
