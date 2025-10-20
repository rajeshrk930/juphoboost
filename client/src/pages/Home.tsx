import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhatWeDo from '@/components/WhatWeDo';
import OurProcess from '@/components/OurProcess';
import RevenueSection from '@/components/RevenueSection';
import ClientsShowcase from '@/components/ClientsShowcase';
import WhyJupho from '@/components/WhyJupho';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import ChatSection from '@/components/ChatSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <OurProcess />
        <RevenueSection />
        <ClientsShowcase />
        <WhyJupho />
        <Reviews />
        <FAQ />
        <ChatSection />
      </main>
      <Footer />
    </div>
  );
}
