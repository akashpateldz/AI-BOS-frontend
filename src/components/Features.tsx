import { motion } from 'framer-motion';
import './Features.css';

const features = [
  {
    icon: '🤖',
    title: 'AI Assistant',
    desc: 'Get instant answers, insights, and recommendations powered by advanced AI.',
    color: '#6c47ff',
  },
  {
    icon: '📊',
    title: 'Smart Analytics',
    desc: 'Real-time analytics and beautiful reports that help you make decisions faster.',
    color: '#00d4ff',
  },
  {
    icon: '👥',
    title: 'CRM & Sales',
    desc: 'Manage leads, customers, and sales pipeline effortlessly in one place.',
    color: '#ff6b35',
  },
  {
    icon: '💳',
    title: 'Billing & Invoices',
    desc: 'Create professional invoices, track payments, and get paid faster.',
    color: '#22c55e',
  },
  {
    icon: '👔',
    title: 'HR & Payroll',
    desc: 'Employee management, attendance tracking, and automated payroll processing.',
    color: '#f59e0b',
  },
  {
    icon: '⚡',
    title: 'Automation',
    desc: 'Automate repetitive workflows and save dozens of valuable hours each week.',
    color: '#ec4899',
  },
  {
    icon: '📁',
    title: 'Projects',
    desc: 'Plan, track, and deliver projects efficiently with collaborative tools.',
    color: '#8b5cf6',
  },
  {
    icon: '🔒',
    title: 'Secure & Scalable',
    desc: 'Enterprise-grade security and cloud infrastructure that grows with you.',
    color: '#06b6d4',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const Features = () => {
  return (
    <section id="features" className="section features">
      <div id="solutions" style={{ position: 'absolute', top: '-100px' }} />
      <div className="container">
        <motion.div
          className="features__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">POWERFUL FEATURES</p>
          <h2 className="section-title features__title">
            Everything You Need to{' '}
            <span className="gradient-text">Grow</span>
            <span className="features__title-underscore" />
          </h2>
          <p className="section-subtitle">
            One platform to run your entire business. From sales to support,
            we have every tool you need to succeed.
          </p>
        </motion.div>

        <motion.div
          className="features__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="feature-card"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div
                className="feature-card__icon"
                style={{ '--feature-color': feature.color } as React.CSSProperties}
              >
                <span>{feature.icon}</span>
              </div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__desc">{feature.desc}</p>
              <div className="feature-card__glow" style={{ background: feature.color }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
