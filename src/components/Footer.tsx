import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Send } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  Solutions: ['By Industry', 'By Department', 'Use Cases', 'Customer Stories'],
  Resources: ['Blog', 'Help Center', 'Documentation', 'Webinars'],
  Company: ['About Us', 'Careers', 'Contact Us', 'Partners'],
};

const socialIcons = ['f', 'in', 'tw', 'ig'];

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div id="company" style={{ position: 'absolute', top: '-100px' }} />
      <div id="resources" style={{ position: 'absolute', top: '-100px' }} />
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-icon">
                <Zap size={16} />
              </div>
              <span className="footer__logo-name">AI-BOS J</span>
            </div>
            <p className="footer__brand-desc">
              The all-in-one AI platform to manage, automate, and grow your business.
            </p>
            <div className="footer__socials">
              {socialIcons.map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  className="footer__social"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer__col">
              <h4 className="footer__col-title">{category}</h4>
              <ul className="footer__links">
                {links.map((link) => {
                  const hrefMap: { [key: string]: string } = {
                    'Features': '#features',
                    'Pricing': '#pricing',
                    'By Industry': '#solutions',
                    'By Department': '#solutions',
                    'Use Cases': '#solutions',
                    'Customer Stories': '#solutions',
                    'Blog': '#resources',
                    'Help Center': '#resources',
                    'Documentation': '#resources',
                    'Webinars': '#resources',
                    'About Us': '#company',
                    'Careers': '#company',
                    'Contact Us': '#company',
                    'Partners': '#company'
                  };
                  return (
                    <li key={link}>
                      <a href={hrefMap[link] || '#'} className="footer__link">{link}</a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="footer__newsletter">
            <h4 className="footer__col-title">Newsletter</h4>
            <p className="footer__newsletter-desc">
              Get the latest updates and insights, delivered to your inbox.
            </p>
            <form className="footer__newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="footer__newsletter-input"
              />
              <motion.button
                type="submit"
                className="footer__newsletter-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {subscribed ? '✓' : <Send size={14} />}
              </motion.button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="footer__subscribed"
              >
                🎉 Subscribed successfully!
              </motion.p>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2024 AI-BOS J. All rights reserved.
          </p>
          <div className="footer__legal">
            {['Privacy Policy', 'Terms of Service', 'Security', 'Cookies'].map((l) => (
              <a key={l} href="#" className="footer__legal-link">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
