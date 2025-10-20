import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Star, Award, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import testimonial1 from '@assets/generated_images/Female_client_testimonial_portrait_555347e3.png';

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Left: Main Testimonial */}
          <div className="flex flex-col justify-center h-full">
            <div className="text-xs font-semibold text-muted-foreground mb-2">TESTIMONIALS</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 max-w-lg">
              We help to achieve customers<br />business goals
            </h2>
            <div className="mb-6">
              <span className="inline-block bg-red-50 text-red-600 font-semibold px-6 py-2 rounded-full text-sm">Code Quality</span>
            </div>
            <blockquote className="italic text-lg text-muted-foreground mb-8 max-w-xl">
              “We have been partnering with Adlo for our paid search advertising needs, and they have consistently exceeded our expectations.”
            </blockquote>
            <div className="flex items-center gap-3 mb-8">
              <Avatar>
                <AvatarImage src={testimonial1} alt="Anne Mari" />
                <AvatarFallback>AM</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold text-foreground">Anne Mari</div>
                <div className="text-sm text-muted-foreground">CTO at HiboTheme</div>
              </div>
            </div>
            <div className="flex gap-4 mt-auto">
              <button className="w-10 h-10 flex items-center justify-center rounded-full border border-muted-foreground/30 text-foreground hover:bg-muted-foreground/10 transition">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full border border-muted-foreground/30 text-foreground hover:bg-muted-foreground/10 transition">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          {/* Right: Review Cards */}
          <div className="flex flex-col gap-8 justify-center h-full">
            <div className="bg-red-50 rounded-xl p-8 flex flex-col gap-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-medium text-muted-foreground">Review On</span>
                <span className="text-green-600 font-bold text-lg">Trustpilot</span>
              </div>
              <div className="flex gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-green-600 text-green-600" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">7584+ Reviews</div>
            </div>
            <div className="bg-red-50 rounded-xl p-8 flex flex-col gap-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-medium text-muted-foreground">Review On</span>
                <span className="text-lg font-bold text-red-600">Clutch</span>
              </div>
              <div className="flex gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-red-600 text-red-600" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">1500+ Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
