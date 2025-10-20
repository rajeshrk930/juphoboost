import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Star, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import testimonial1 from '@assets/generated_images/Female_client_testimonial_portrait_555347e3.png';
import testimonial2 from '@assets/generated_images/Male_client_testimonial_portrait_72198df9.png';
import testimonial3 from '@assets/generated_images/Young_entrepreneur_testimonial_portrait_ec213900.png';

const reviews = [
  {
    name: 'Sarah Chen',
    role: 'CMO',
    company: 'TechFlow',
    image: testimonial1,
    rating: 5,
    text: "Jupho transformed our marketing approach completely. Within 6 months, we saw a 420% increase in qualified leads and our customer acquisition cost dropped by 35%. Their team is exceptional.",
  },
  {
    name: 'Michael Rodriguez',
    role: 'CEO',
    company: 'Zenith Retail',
    image: testimonial2,
    rating: 5,
    text: "The ROI we've achieved with Jupho is beyond anything we imagined. Their data-driven strategies and transparent reporting gave us confidence to scale aggressively. Best decision we made this year.",
  },
  {
    name: 'Emily Park',
    role: 'Founder',
    company: 'Stellar Ed',
    image: testimonial3,
    rating: 5,
    text: "Working with Jupho feels like having an extension of our team. They understand our business deeply and consistently deliver results that exceed our goals. Our revenue has tripled in 8 months.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 md:py-24 lg:py-32 bg-accent/50">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-12 md:mb-16">
          <div className="text-sm text-muted-foreground mb-2">TESTIMONIALS</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 max-w-2xl">
            We help to achieve customers business goals
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="hover-elevate transition-all duration-300 bg-card h-full" data-testid="review-main">
            <CardHeader>
              <div className="text-sm font-medium mb-2">Theme Quality</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                "We've been partnering with Jupho for our paid search advertising needs, and they have consistently exceeded our expectations."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Avatar>
                  <AvatarImage src={testimonial1} alt="Peta Gee" />
                  <AvatarFallback>PG</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">Peta Gee</div>
                  <div className="text-sm text-muted-foreground">CEO at Lifebrandz</div>
                </div>
              </div>
            </CardContent>
          </Card>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-card p-6 rounded-md border border-card-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">Review On</span>
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">Trustpilot</span>
                </div>
              </div>
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-green-600 text-green-600" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">7264+ Reviews</div>
            </div>
            <div className="bg-card p-6 rounded-md border border-card-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">Review On</span>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-red-600" />
                  <span className="text-red-600 font-bold">Clutch</span>
                </div>
              </div>
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-red-600 text-red-600" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">1500+ Reviews</div>
            </div>
          </motion.div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.slice(0, 3).map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className="hover-elevate transition-all duration-300 h-full"
                data-testid={`review-${index}`}
              >
              <CardHeader>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-red-500 text-red-500" />
                  ))}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <Avatar>
                    <AvatarImage src={review.image} alt={review.name} />
                    <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{review.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {review.role}, {review.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
