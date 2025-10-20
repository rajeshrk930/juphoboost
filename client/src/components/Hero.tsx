import React from 'react';
import { Button } from '@/components/ui/button';
import classNames from 'classnames';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      aria-label="Hero"
      className="w-full bg-gradient-to-b from-[#fff0f2] to-white pt-16 md:pt-28 pb-10 md:pb-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Content container */}
        <div className="flex flex-col items-center text-center gap-6">
          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 max-w-3xl">
            Boost your business with{' '}
            <span className="block md:inline">results-driven paid search ads!</span>
          </h1>

          {/* Subtext */}
          <p className="text-sm md:text-base text-gray-600 max-w-2xl">
            Our seasoned team of paid search specialists leverages cutting-edge technology.
          </p>

          {/* CTA */}
          <div className="mt-2">
            <Button
              onClick={() => {
                const el = document.getElementById('contact') || document.getElementById('chat');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={classNames(
                'inline-flex items-center justify-center rounded-full px-5 py-2.5 font-semibold text-sm shadow-sm',
                // If your Button component overrides styles, this ensures pill shape & black background
              )}
              style={{
                background: '#000',
                color: '#fff',
                boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
              }}
              aria-label="Let's talk"
              data-testid="hero-cta"
            >
              LET'S TALK
            </Button>
          </div>

          {/* Illustration */}
          <div className="w-full max-w-4xl mt-6 md:mt-10">
            {/* Replace with your SVG/PNG path. Keeps aspect and centered */}
            <div className="w-full flex justify-center">
              <div className="relative w-[720px] max-w-full">
                {/* Use img instead of next/image */}
                <img
                  src="/images/hero-illustration.png"
                  alt="Team illustration"
                  width={900}
                  height={420}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom thin trust bar */}
        <div className="mt-8 md:mt-12">
          <div className="relative bg-transparent">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm rounded-full px-4 py-2 flex items-center justify-between gap-4 -translate-y-4">
                {/* Left: avatars + text */}
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {/* Replace avatar sources with img */}
                    <img src="/images/avatar1.jpg" alt="avatar1" width={36} height={36} className="rounded-full border-2 border-white" />
                    <img src="/images/avatar2.jpg" alt="avatar2" width={36} height={36} className="rounded-full border-2 border-white" />
                    <img src="/images/avatar3.jpg" alt="avatar3" width={36} height={36} className="rounded-full border-2 border-white" />
                  </div>
                  <div className="text-xs text-gray-600">Meet Our Experts</div>
                </div>

                {/* Center: award */}
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center bg-gray-50 border border-gray-200 text-gray-700">🏆</div>
                    <div className="leading-tight">
                      <div className="text-[12px] font-medium text-gray-800">Award Winning Agency</div>
                      <div className="text-[11px] text-gray-500">3500+ Active Clients</div>
                    </div>
                  </div>
                </div>

                {/* Right: clutch reviews */}
                <div className="flex items-center gap-3">
                  <div className="text-xs text-gray-600">Review On</div>
                  <div className="flex items-center gap-2">
                    {/* Clutch small badge (replace with real asset if available) */}
                    <div className="text-sm font-medium text-gray-800">Clutch</div>
                    <div className="flex items-center gap-1">
                      {/* 5 red stars style */}
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#ef4444" xmlns="http://www.w3.org/2000/svg" className="inline-block">
                            <path d="M12 .587l3.668 7.431L23.2 9.75l-5.6 5.458L18.8 24 12 19.897 5.2 24l1.2-8.792L.8 9.75l7.532-1.732L12 .587z" />
                          </svg>
                        ))}
                      </div>
                      <div className="text-[11px] text-gray-500">1500+ Reviews</div>
                    </div>
                  </div>
                </div>
              </div> {/* trust pill */}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
