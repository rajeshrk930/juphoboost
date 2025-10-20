import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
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
    <section id="reviews" className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Real stories from real businesses that achieved extraordinary results with Jupho.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="hover-elevate transition-all duration-300"
              data-testid={`review-${index}`}
            >
              <CardHeader>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-chart-2 text-chart-2" />
                  ))}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed italic">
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
          ))}
        </div>
      </div>
    </section>
  );
}
