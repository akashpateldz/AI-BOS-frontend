import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight, Play } from 'lucide-react';
import DashboardMockup from './DashboardMockup';
import './Hero.css';

const avatars = ['A', 'B', 'C', 'D', 'E'];

const Hero = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const dashboardRotateX = useTransform(springY, [-300, 300], [4, -4]);
  const dashboardRotateY = useTransform(springX, [-500, 500], [-6, 6]);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    // GSAP split text animation
    const words = heading.querySelectorAll('.hero__word');
    gsap.fromTo(
      words,
      { y: 80, opacity: 0, rotationX: -90 },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        delay: 0.3,
      }
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="hero" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {/* Gradient Orbs */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="container hero__container">
        {/* Left Content */}
        <div className="hero__content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge badge-primary">
              <span className="badge-dot" />
              AI-POWERED BUSINESS PLATFORM
            </span>
          </motion.div>

          <h1 ref={headingRef} className="hero__heading" style={{ perspective: '1000px' }}>
            {'Run Your Business'.split(' ').map((word, i) => (
              <span key={i} className="hero__word" style={{ display: 'inline-block', marginRight: '0.35em' }}>
                {word}
              </span>
            ))}
            <br />
            {'Smarter with'.split(' ').map((word, i) => (
              <span key={`b-${i}`} className="hero__word" style={{ display: 'inline-block', marginRight: '0.35em' }}>
                {word}
              </span>
            ))}
            {' '}
            <span className="gradient-text hero__word" style={{ display: 'inline-block' }}>
              AI-BOS J
            </span>
          </h1>

          <motion.p
            className="hero__desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            The all-in-one AI business operating system for growing companies.
            Automate, analyze, and accelerate your business with intelligent tools.
          </motion.p>

          {/* Feature Pills */}
          <motion.div
            className="hero__features"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
          >
            {['AI Assistant', 'CRM & Sales', 'Smart Analytics', 'Billing & Invoices', 'Automation', 'HR & Payroll'].map((f) => (
              <div key={f} className="hero__feature-pill">
                <span className="hero__feature-check">✓</span>
                {f}
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <motion.a
              href="#trial"
              className="btn btn-primary btn-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Free Trial
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#demo"
              className="btn btn-outline btn-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="hero__play-btn">
                <Play size={12} fill="white" />
              </div>
              Book a Demo
            </motion.a>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            className="hero__social-proof"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <div className="hero__avatars">
              {avatars.map((a, i) => (
                <div key={i} className="hero__avatar" style={{ zIndex: avatars.length - i }}>
                  {a}
                </div>
              ))}
              <span className="hero__avatar hero__avatar--plus">+200</span>
            </div>
            <span className="hero__trust-text">Trusted by 500+ businesses worldwide</span>
          </motion.div>
        </div>

        {/* Right — Dashboard Mockup */}
        <motion.div
          className="hero__mockup-wrapper"
          initial={{ opacity: 0, x: 80, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            rotateX: dashboardRotateX,
            rotateY: dashboardRotateY,
            transformStyle: 'preserve-3d',
            perspective: '1500px',
          }}
        >
          <div className="hero__mockup-glow" />
          <div className="hero__mockup">
            <DashboardMockup />
          </div>

          {/* Floating Badges */}
          <motion.div
            className="hero__floating-badge hero__floating-badge--1"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="hero__badge-icon">🤖</span>
            <div>
              <div className="hero__badge-title">AI Assistant Active</div>
              <div className="hero__badge-sub">Processing 1,248 insights</div>
            </div>
          </motion.div>

          <motion.div
            className="hero__floating-badge hero__floating-badge--2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <span style={{ color: '#22c55e', fontSize: '1.2rem' }}>↑</span>
            <div>
              <div className="hero__badge-title">Revenue +25.8%</div>
              <div className="hero__badge-sub">vs last month</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
