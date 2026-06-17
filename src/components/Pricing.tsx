import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';
import './Pricing.css';

const plans = [
  {
    name: 'Starter',
    subtitle: 'Perfect for small businesses',
    price: '₹999',
    period: '/month',
    popular: false,
    features: [
      'Up to 5 Users',
      'Basic CRM',
      'Invoicing',
      'Email Support',
    ],
    cta: 'Start Free Trial',
    variant: 'outline' as const,
  },
  {
    name: 'Professional',
    subtitle: 'Ideal for growing businesses',
    price: '₹2,499',
    period: '/month',
    popular: true,
    features: [
      'Up to 20 Users',
      'Advanced Analytics',
      'Automation',
      'Priority Support',
      'AI Assistant',
      'Custom Integrations',
    ],
    cta: 'Start Free Trial',
    variant: 'primary' as const,
  },
  {
    name: 'Enterprise',
    subtitle: 'For large organizations',
    price: 'Custom',
    period: '',
    popular: false,
    features: [
      'Unlimited Users',
      'Custom Integrations',
      'Dedicated Support',
      'SLA & Security',
      'On-premise option',
      'Custom AI models',
    ],
    cta: 'Contact Sales',
    variant: 'outline' as const,
  },
];

const PricingCard = ({ plan, index }: { plan: typeof plans[0]; index: number }) => {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [-100, 100], [8, -8]);
  const rotateY = useTransform(springX, [-150, 150], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      className={`pricing-card${plan.popular ? ' pricing-card--popular' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      {plan.popular && (
        <div className="pricing-card__badge">⭐ Most Popular</div>
      )}

      <div className="pricing-card__header">
        <h3 className="pricing-card__name">{plan.name}</h3>
        <p className="pricing-card__subtitle">{plan.subtitle}</p>
      </div>

      <div className="pricing-card__price">
        <span className="pricing-card__amount">{plan.price}</span>
        {plan.period && <span className="pricing-card__period">{plan.period}</span>}
      </div>

      <ul className="pricing-card__features">
        {plan.features.map((f) => (
          <motion.li
            key={f}
            className="pricing-card__feature"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Check size={15} className="pricing-card__check" />
            {f}
          </motion.li>
        ))}
      </ul>

      <motion.a
        href="#trial"
        className={`btn btn-lg pricing-card__cta ${plan.variant === 'primary' ? 'btn-primary' : 'btn-outline'}`}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        {plan.cta}
      </motion.a>

      {hovered && <div className="pricing-card__spotlight" />}
    </motion.div>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <motion.div
          className="pricing__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">SIMPLE PRICING</p>
          <h2 className="section-title">
            Choose the{' '}
            <span className="gradient-text">Perfect Plan</span>
          </h2>
          <p className="section-subtitle">
            Start free. Scale as you grow. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="pricing__grid">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
