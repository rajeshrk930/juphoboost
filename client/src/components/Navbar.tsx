import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Clients', href: '#clients' },
  { name: 'Reviews', href: '#reviews' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full flex justify-center items-center py-4"
      style={{ background: 'radial-gradient(ellipse at top, #ede9fe 0%, #fff 100%)' }}
      aria-label="Main navigation"
    >
      <div className="w-[90%] max-w-5xl bg-white rounded-xl shadow-md flex items-center px-8 py-3">
        {/* Logo placeholder, remove Adymiz text */}
        <div className="flex items-center mr-8">
          <img src="/logo-placeholder.svg" alt="Logo" className="h-8 w-auto" />
        </div>
        <div className="flex-1 flex justify-center">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-base font-medium text-gray-700 hover:text-violet-600 transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="ml-8">
          <a
            href="#chat"
            className="bg-[#23223a] text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-[#3a395c] transition-colors text-base"
          >
            Get a Proposal
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
