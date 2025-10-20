import { Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="bg-white py-8"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between w-full">
          <div className="text-sm text-muted-foreground">
            &copy; Adin. All Rights Reserved by EnvyTheme
          </div>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="text-muted-foreground hover:text-black"
              data-testid="link-instagram"
            >
              <Instagram className="h-5 w-5" />
            </motion.a>
            <span className="text-sm text-muted-foreground">
              <a href="#" className="hover:underline">
                Privacy &amp; Policy
              </a>{' '}
              |{' '}
              <a href="#" className="hover:underline">
                Terms &amp; Conditions
              </a>
            </span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
