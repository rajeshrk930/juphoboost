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
    <section id="chat" className="py-16 md:py-24 lg:py-32 bg-accent/30">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <div className="bg-accent/50 rounded-lg p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Transform Your Brand with High-Impact Paid Search Campaigns!
            </h2>
            <p className="text-lg text-muted-foreground mb-2">
              The team at Adin continuously monitors and optimizes our campaigns, keeping us ahead of the competition.
            </p>
            <p className="text-sm text-muted-foreground">+1-485-456-0102</p>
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
              <Button
                type="submit"
                size="lg"
                className="group rounded-full px-8"
                data-testid="button-send-message"
              >
                GET AN AUDIT
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
