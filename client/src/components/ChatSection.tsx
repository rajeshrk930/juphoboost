import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { name, email, message });
    toast({
      title: 'Message sent!',
      description: "We'll get back to you within 24 hours.",
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="chat" className="py-16 md:py-24 lg:py-32 bg-accent/30">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-accent/50 rounded-lg p-8 md:p-12 shadow-xl"
        >
          <div className="text-center mb-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            >
              Transform Your Brand with High-Impact Paid Search Campaigns!
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground mb-2"
            >
              The team at Jupho continuously monitors and optimizes our campaigns, keeping us ahead of the competition.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-sm text-muted-foreground font-semibold"
            >
              +1-485-456-0102
            </motion.p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                data-testid="input-name"
                className="bg-card"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-email"
                className="bg-card"
              />
            </div>
            <div>
              <Textarea
                placeholder="Tell us about your goals and challenges..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={6}
                data-testid="input-message"
                className="bg-card"
              />
            </div>
            <div className="flex justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  type="submit"
                  size="lg"
                  className="group rounded-full px-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                  data-testid="button-send-message"
                >
                  GET AN AUDIT
                </Button>
              </motion.div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
