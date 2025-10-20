import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhatWeDo from '@/components/WhatWeDo';
import Capabilities from '@/components/Capabilities';
import OurProcess from '@/components/OurProcess';
import ClientsShowcase from '@/components/ClientsShowcase';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import ChatSection from '@/components/ChatSection';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Hero />
          <WhatWeDo />
          <Capabilities />
          <OurProcess />
          <ClientsShowcase />
          <Reviews />
          <ChatSection />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
