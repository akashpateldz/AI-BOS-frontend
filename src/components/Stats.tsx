import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import './Stats.css';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}

const stats: StatItem[] = [
  { value: 500, suffix: '+', label: 'Happy Businesses' },
  { value: 50, suffix: 'K+', label: 'Users Worldwide' },
  { value: 99.9, suffix: '%', label: 'Uptime & Reliability', decimals: 1 },
  { value: 24, suffix: '/7', label: 'Customer Support' },
];

const useCountUp = (target: number, duration: number = 2000, decimals: number = 0, active: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * target).toFixed(decimals)));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, decimals, active]);

  return count;
};

const StatCard = ({ stat, index }: { stat: StatItem; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useCountUp(stat.value, 2200, stat.decimals ?? 0, isInView);

  return (
    <motion.div
      ref={ref}
      className="stat-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <div className="stat-card__value">
        {stat.decimals ? count.toFixed(stat.decimals) : Math.floor(count)}
        <span className="stat-card__suffix">{stat.suffix}</span>
      </div>
      <div className="stat-card__label">{stat.label}</div>
      <div className="stat-card__bar" />
    </motion.div>
  );
};

const Stats = () => {
  return (
    <section className="stats-section section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
