import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Features from './components/Features';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import './App.css';

const pageVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

function App() {
  const [showAuth, setShowAuth] = useState<'login' | 'signup' | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({ name: 'Aakash Patel', company: 'AkaVertex AI' });

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';

    // Global interceptor for all auth links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href === '#login') {
          e.preventDefault();
          setShowAuth('login');
        } else if (href === '#trial' || href === '#signup') {
          e.preventDefault();
          setShowAuth('signup');
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const handleAuthSuccess = (name: string, company: string) => {
    setUserData({ name, company });
    setIsLoggedIn(true);
    setShowAuth(null);
  };

  return (
    <AnimatePresence mode="wait">
      {isLoggedIn ? (
        <Dashboard 
          key="dashboard-view"
          onLogout={() => setIsLoggedIn(false)}
          userName={userData.name}
          userCompany={userData.company}
        />
      ) : showAuth ? (
        <Auth 
          key="auth-view"
          initialMode={showAuth} 
          onClose={() => setShowAuth(null)} 
          onSuccess={handleAuthSuccess}
        />
      ) : (
        <motion.div
          key="landing-page"
          className="app"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="initial"
        >
          <ScrollProgress />
          <Navbar />
          <main className="main-content">
            <Hero />
            <TrustedBy />
            <Features />
            <Stats />
            <Testimonials />
            <Pricing />
            <CTA />
          </main>
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;

