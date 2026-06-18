import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const avatars = ['A', 'B', 'C', 'D', 'E'];

const CONSOLE_STEPS = [
  {
    tag: 'Scanning',
    text: 'Monitoring support channels & customer emails...',
    badge: 'Autopilot',
    status: 'success',
  },
  {
    tag: 'AI Agent',
    text: 'Identified client lead. Drafted smart email response.',
    badge: 'Active',
    status: 'active',
  },
  {
    tag: 'Finance',
    text: 'Reconciled invoices with stripe payment gateways.',
    badge: 'Success',
    status: 'success',
  },
  {
    tag: 'Autopilot',
    text: 'Synced operations report. Saved 3.5 hours today.',
    badge: 'Complete',
    status: 'idle',
  }
];

const Hero = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const dashboardRotateX = useTransform(springY, [-300, 300], [4, -4]);
  const dashboardRotateY = useTransform(springX, [-500, 500], [-6, 6]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % CONSOLE_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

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

          {/* CTAs */}
          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
          >
            <motion.a
              href="#trial"
              className="btn btn-primary btn-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Free Trial
            </motion.a>
            <motion.a
              href="#demo"
              className="btn btn-outline btn-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Book a Demo
            </motion.a>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            className="hero__features"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            {['AI Assistant', 'Smart Analytics', 'Easy Integration'].map((f) => (
              <div key={f} className="hero__feature-pill">
                <span className="hero__feature-check">✓</span>
                {f}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Interactive AI Console & Woman pointing */}
        <motion.div
          className="hero__image-wrapper"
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
          {/* Tech background glow */}
          <div className="hero__mockup-glow" />

          {/* AI Workflow Console (Interactive) */}
          <motion.div
            className="hero__ai-console"
            initial={{ opacity: 0, scale: 0.95, x: -40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            style={{ transform: 'translateZ(-20px)' }}
          >
            <div className="hero__console-header">
              <div className="hero__console-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <div className="hero__console-title">AI-BOS Autopilot Console</div>
              <div className="hero__console-status-pill">
                <span className="pulse-dot green" />
                Running
              </div>
            </div>
            
            <div className="hero__console-body">
              <div className="hero__console-logs">
                {CONSOLE_STEPS.map((step, idx) => {
                  const isActive = idx === currentStep;
                  const isCompleted = (idx < currentStep) || (currentStep === CONSOLE_STEPS.length - 1 && idx === currentStep);
                  return (
                    <div 
                      key={idx} 
                      className={`hero__console-log-row ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    >
                      <div className="hero__console-log-tag-col">
                        <span className={`hero__console-log-tag ${step.status}`}>{step.tag}</span>
                      </div>
                      <div className="hero__console-log-text">
                        {step.text}
                      </div>
                      <div className="hero__console-log-badge">
                        {step.badge}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Glowing node connections showing "AI explaining" */}
          <div className="hero__connector-lines">
            <svg viewBox="0 0 400 400" className="hero__connector-svg">
              <motion.path
                d="M 120,150 Q 220,120 300,160"
                fill="none"
                stroke="rgba(124, 58, 237, 0.35)"
                strokeWidth="2.5"
                strokeDasharray="6,6"
                animate={{ strokeDashoffset: [0, -24] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M 100,280 Q 200,240 280,260"
                fill="none"
                stroke="rgba(14, 165, 233, 0.35)"
                strokeWidth="2.5"
                strokeDasharray="6,6"
                animate={{ strokeDashoffset: [0, -24] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', delay: 0.3 }}
              />
            </svg>
          </div>

          {/* Right Column: Woman container standing on the bottom line */}
          <div className="hero__woman-container">
            <img 
              src="/ChatGPT Image Jun 18, 2026, 10_25_35 AM.png" 
              className="hero__woman-image" 
              alt="AI-BOS Business Platform with AI Assistant" 
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
