import { motion } from 'framer-motion';
import './TrustedBy.css';

const companies = [
  { name: 'TechNova Solutions', emoji: '🚀' },
  { name: 'DigitalX Corporation', emoji: '💡' },
  { name: 'NextGen Enterprises', emoji: '⚡' },
  { name: 'Cloudify Technologies', emoji: '☁️' },
  { name: 'BioFlow Solutions', emoji: '🔬' },
  { name: 'SmartWorks Industries', emoji: '🏭' },
  { name: 'DataPrime Analytics', emoji: '📊' },
  { name: 'FuturePath Labs', emoji: '🔮' },
];

const TrustedBy = () => {
  const doubled = [...companies, ...companies];

  return (
    <section className="trusted-by">
      <div className="container">
        <motion.p
          className="trusted-by__label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Trusted by Innovative Companies
        </motion.p>
      </div>

      <div className="trusted-by__track-wrapper">
        <div className="trusted-by__fade-left" />
        <div className="trusted-by__fade-right" />
        <div className="trusted-by__track">
          {doubled.map((company, i) => (
            <div key={i} className="trusted-by__logo">
              <span className="trusted-by__logo-emoji">{company.emoji}</span>
              <span className="trusted-by__logo-name">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
