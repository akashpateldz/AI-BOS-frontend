import { motion } from 'framer-motion';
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
  // Quadruple to ensure seamless infinite scroll wrap on all screen widths
  const repeated = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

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
      </div>

      <div className="testimonials__track-wrapper">
        <div className="testimonials__fade-left" />
        <div className="testimonials__fade-right" />
        <div className="testimonials__track">
          {repeated.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-quote-icon">“</div>
              <div className="testimonial-card__highlight" style={{ borderColor: t.color }} />
              
              {/* Stars */}
              <div className="testimonial-card__stars">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <span key={s}>⭐</span>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
