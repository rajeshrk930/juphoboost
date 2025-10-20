import React from 'react';
import { motion } from 'framer-motion';

// Replace icons with images (update src to your real images later)
const services = [
  {
    image: '/attached_assets/Marketing_analytics_dashboard_hero_image_79ba44a4.png',
    title: 'Campaign Strategy',
    description:
      'Work closely with clients to understand their business goals, target audience, and budget. Develop a comprehensive paid search strategy. Example: Helped ABC Corp increase conversions by 40% in 3 months.',
  },
  {
    image: '/attached_assets/Team_collaboration_office_photo_241f1003.png',
    title: 'Campaign Optimization',
    description:
      'Continuously optimize creatives, bids and keywords to improve ROAS and lower CPA while scaling performance. Example: Reduced CPA for XYZ Ltd by 25% using advanced optimization.',
  },
  {
    image: '/attached_assets/Illustrated_hero_team_collaboration_440e168f.png',
    title: 'Bid Management',
    description:
      'Smart bid strategies that balance volume and efficiency. Example: Automated bidding increased ad reach for DEF Inc. by 60%.',
  },
  {
    image: '/attached_assets/Female_client_testimonial_portrait_555347e3.png',
    title: 'Performance Tracking',
    description:
      'End-to-end measurement and reporting that ties paid media to real business outcomes. Example: Tracked and reported 500+ new leads for GHI Agency.',
  },
  {
    image: '/attached_assets/Young_entrepreneur_testimonial_portrait_ec213900.png',
    title: 'Conversion Optimization',
    description:
      'A/B testing, landing page improvements and funnel analysis. Example: Improved landing page conversion rate from 2% to 5% for JKL Startup.',
  },
  {
    image: '/attached_assets/Male_client_testimonial_portrait_72198df9.png',
    title: 'Audience Strategy',
    description:
      'Audience research and segmentation so your ads show to the people most likely to convert. Example: Segmentation led to 3x ROI for MNO Brand.',
  },
];

export default function WhatWeDo() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left column - heading + small CTA */}
          <div className="md:col-span-4">
            <div className="text-sm text-gray-500 uppercase tracking-wide mb-4">What we do</div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-6">
              Driving success through strategic paid search advertising!
            </h2>
            <button
              onClick={() => {
                const el = document.getElementById('about') || document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm font-medium text-gray-700 hover:text-purple-600 inline-flex items-center gap-2"
            >
              Know more about us →
            </button>
          </div>

          {/* Right column - service grid with images */}
          <div className="md:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
              {services.map((svc, idx) => (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="flex items-start gap-4"
                  data-testid={`service-${idx}`}
                >
                  {/* Image chip */}
                  <div className="flex-shrink-0">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-12 h-12 rounded-lg object-cover shadow"
                    />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 mb-1">{svc.title}</h3>
                    <p className="text-sm text-gray-600 max-w-[32rem] leading-relaxed">{svc.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
