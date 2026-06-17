import { useState } from 'react';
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

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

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
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="testimonials__grid"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  className={`testimonial-card${i === active ? ' testimonial-card--active' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -6 }}
                >
                  {/* Stars */}
                  <div className="testimonial-card__stars">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + s * 0.05 }}
                      >
                        ⭐
                      </motion.span>
                    ))}
                  </div>

                  <p className="testimonial-card__quote">{t.quote}</p>

                  <div className="testimonial-card__author">
                    <div
                      className="testimonial-card__avatar"
                      style={{ background: `linear-gradient(135deg, ${t.color}, #6c47ff)` }}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <div className="testimonial-card__name">{t.name}</div>
                      <div className="testimonial-card__role">{t.role}</div>
                    </div>
                  </div>

                  {i === active && (
                    <div className="testimonial-card__highlight" style={{ borderColor: t.color }} />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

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
