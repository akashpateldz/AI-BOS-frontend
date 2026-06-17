import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Testimonials.css';

const testimonials = [
  {
    quote: '"AI-BOS J has completely transformed how we manage our business. The AI insights help us make better decisions every day."',
    name: 'Rohit Sharma',
    role: 'CEO, TechNova Solutions',
    avatar: 'R',
    rating: 5,
    color: '#6c47ff',
  },
  {
    quote: '"The all-in-one platform saves us time and money. Customer support is excellent and the platform is very easy to use."',
    name: 'Priya Mehta',
    role: 'Founder, DigitalX Corporation',
    avatar: 'P',
    rating: 5,
    color: '#00d4ff',
  },
  {
    quote: '"From CRM to billing, everything we need is in one place. Highly recommended for any growing business."',
    name: 'Amit Patel',
    role: 'COO, NextGen Enterprises',
    avatar: 'A',
    rating: 5,
    color: '#22c55e',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  // Auto rotate every 5 seconds, resets timer on user interaction
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((a) => (a + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [active]);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const current = testimonials[active];

  return (
    <section className="section testimonials">
      <div className="container">
        <motion.div
          className="testimonials__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">WHAT OUR CUSTOMERS SAY</p>
          <h2 className="section-title">
            Loved by Businesses{' '}
            <span className="gradient-text">Like Yours</span>
          </h2>
        </motion.div>

        <div className="testimonials__carousel">
          <div className="testimonials__slide-window">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="testimonials__slide"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <div className="testimonial-card testimonial-card--active">
                  <div className="testimonial-quote-icon">“</div>
                  <div className="testimonial-card__highlight" style={{ borderColor: current.color }} />
                  
                  {/* Stars */}
                  <div className="testimonial-card__stars">
                    {Array.from({ length: current.rating }).map((_, s) => (
                      <span key={s}>⭐</span>
                    ))}
                  </div>

                  <p className="testimonial-card__quote">{current.quote}</p>

                  <div className="testimonial-card__author">
                    <div
                      className="testimonial-card__avatar"
                      style={{ background: `linear-gradient(135deg, ${current.color}, #6c47ff)` }}
                    >
                      {current.avatar}
                    </div>
                    <div>
                      <div className="testimonial-card__name">{current.name}</div>
                      <div className="testimonial-card__role">{current.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="testimonials__controls">
            <button className="testimonials__btn" onClick={prev} aria-label="Previous">←</button>
            <div className="testimonials__dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testimonials__dot${i === active ? ' active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button className="testimonials__btn" onClick={next} aria-label="Next">→</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
