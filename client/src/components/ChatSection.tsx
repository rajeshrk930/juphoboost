import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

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
    <section id="chat" className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="max-w-2xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Ready to Grow Your Brand?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Get in touch with our team to discuss how we can help you achieve your goals.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              data-testid="input-name"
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
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="w-full group"
            data-testid="button-send-message"
          >
            Send Message
            <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </form>
      </div>
    </section>
  );
}
