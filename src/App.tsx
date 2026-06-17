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
import { FeaturesPage, SolutionsPage, PricingPage, ResourcesPage, CompanyPage } from './components/Pages';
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
  const [currentPage, setCurrentPage] = useState<'home' | 'features' | 'solutions' | 'pricing' | 'resources' | 'company'>('home');

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';

    // Global interceptor for all auth and navigation links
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
        } else if (href === '#features') {
          e.preventDefault();
          setCurrentPage('features');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (href === '#solutions') {
          e.preventDefault();
          setCurrentPage('solutions');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (href === '#pricing') {
          e.preventDefault();
          setCurrentPage('pricing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (href === '#resources') {
          e.preventDefault();
          setCurrentPage('resources');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (href === '#company') {
          e.preventDefault();
          setCurrentPage('company');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (href === '#' || href === '#home') {
          e.preventDefault();
          setCurrentPage('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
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
            <AnimatePresence mode="wait">
              {currentPage === 'home' && (
                <motion.div key="home-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Hero />
                  <TrustedBy />
                  <Features />
                  <Stats />
                  <Testimonials />
                  <Pricing />
                  <CTA />
                </motion.div>
              )}
              {currentPage === 'features' && (
                <motion.div key="features-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <FeaturesPage onNavigate={setCurrentPage} onStartTrial={() => setShowAuth('signup')} />
                </motion.div>
              )}
              {currentPage === 'solutions' && (
                <motion.div key="solutions-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <SolutionsPage onNavigate={setCurrentPage} onStartTrial={() => setShowAuth('signup')} />
                </motion.div>
              )}
              {currentPage === 'pricing' && (
                <motion.div key="pricing-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <PricingPage onNavigate={setCurrentPage} onStartTrial={() => setShowAuth('signup')} />
                </motion.div>
              )}
              {currentPage === 'resources' && (
                <motion.div key="resources-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ResourcesPage onNavigate={setCurrentPage} onStartTrial={() => setShowAuth('signup')} />
                </motion.div>
              )}
              {currentPage === 'company' && (
                <motion.div key="company-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <CompanyPage onNavigate={setCurrentPage} onStartTrial={() => setShowAuth('signup')} />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;

