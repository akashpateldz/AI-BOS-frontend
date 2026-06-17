import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="section cta-section">
      <div className="container">
        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Animated Background Blobs */}
          <div className="cta-banner__blob cta-banner__blob--1" />
          <div className="cta-banner__blob cta-banner__blob--2" />

          {/* Gear Icon */}
          <motion.div
            className="cta-banner__gear"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            ⚙️
          </motion.div>

          <div className="cta-banner__content">
            <motion.h2
              className="cta-banner__title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Ready to Transform Your Business?
            </motion.h2>
            <motion.p
              className="cta-banner__subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Join 500+ businesses already growing with AI-BOS J
            </motion.p>
          </div>

          <motion.div
            className="cta-banner__actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <motion.a
              href="#trial"
              className="btn btn-primary btn-lg cta-banner__btn-primary"
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Free Trial
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#demo"
              className="btn btn-outline btn-lg cta-banner__btn-outline"
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              📅 Book a Demo
            </motion.a>
          </motion.div>

          {/* Scan line animation */}
          <div className="cta-banner__scanline" />
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
