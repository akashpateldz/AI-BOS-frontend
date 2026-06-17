import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ChevronDown, Menu, X } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions', hasDropdown: true },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources', hasDropdown: true },
  { label: 'Company', href: '#company' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
    >
      <div className="navbar__inner container">
        {/* Logo */}
        <motion.a
          href="#"
          className="navbar__logo"
          whileHover={{ scale: 1.03 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <div className="navbar__logo-icon">
            <Zap size={17} />
          </div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">AI-BOS J</span>
            <span className="navbar__logo-sub">AI Business Operating System</span>
          </div>
        </motion.a>

        {/* Desktop Nav */}
        <ul className="navbar__links">
          {navItems.map((item) => (
            <li key={item.label} className="navbar__item">
              <a href={item.href} className="navbar__link">
                {item.label}
                {item.hasDropdown && <ChevronDown size={13} strokeWidth={2.5} />}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="navbar__actions">
          <a href="#login" className="navbar__login">Login</a>
          <motion.a
            href="#trial"
            className="btn btn-primary navbar__cta"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
          >
            Start Free Trial
          </motion.a>
          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="navbar__mobile"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="navbar__mobile-link"
                initial={{ x: -16, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href="#trial"
              className="btn btn-primary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              style={{ marginTop: '0.5rem' }}
            >
              Start Free Trial
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
