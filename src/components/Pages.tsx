import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Bot, 
  Users, 
  ShoppingBag, 
  DollarSign, 
  UserPlus, 
  FolderPlus, 
  ShieldCheck, 
  CheckCircle2, 
  HelpCircle, 
  Search, 
  BookOpen, 
  FileText,
  Mail,
  Building,
  Heart,
  Globe
} from 'lucide-react';
import './Pages.css';

interface SubPageProps {
  onNavigate: (page: 'home' | 'features' | 'solutions' | 'pricing' | 'resources' | 'company') => void;
  onStartTrial: () => void;
}

export const FeaturesPage = ({ onNavigate, onStartTrial }: SubPageProps) => {
  const list = [
    { icon: <Bot size={28} />, title: "AI Assistant", desc: "Interact with your business data, automate email content generation, and get predictive suggestions instantly.", list: ["Multi-turn AI Chatbot", "Sales report summarizer", "AI email reply drafts", "Next-month demand prediction"] },
    { icon: <Users size={28} />, title: "Smart CRM", desc: "A central repository for all your leads and customer pipelines. Assign tasks and track won opportunities easily.", list: ["Visual funnel pipeline", "Customer profiles registry", "Activity tracker logs", "Representative ownership logs"] },
    { icon: <ShoppingBag size={28} />, title: "Product Inventory", desc: "List software license pools, automated services, and tangible inventory with real-time sales share audits.", list: ["Volume statistics trackers", "Dynamic categories mapping", "Market share percent graphs", "Price adjustments tools"] },
    { icon: <DollarSign size={28} />, title: "Invoicing & Billing", desc: "Create enterprise-ready invoices in seconds. Track paid, pending, and overdue statuses cleanly.", list: ["One-click PDF invoices", "Tax (GST/VAT/EIN) registry", "Overdue alerts emails", "Real-time payment logs"] },
    { icon: <UserPlus size={28} />, title: "HR & Payroll", desc: "Manage staff directories, corporate designation assignments, and secure credentials from a single hub.", list: ["Role permission levels", "Security credentials audits", "Staff shift trackers", "Payroll automation drafts"] },
    { icon: <ShieldCheck size={28} />, title: "Security Vault", desc: "SOC 2 Type II compliant storage pipelines. Your company assets and documents remain encrypted with AES-256.", list: ["ISO/IEC 27001 Certified Vaults", "AES-256 Bit Encryption", "Automatic backups webhooks", "Anti-tamper audit loops"] },
  ];

  return (
    <div className="subpage features-page">
      <div className="subpage-hero">
        <span className="section-label">Core Features</span>
        <h1>Powerful Modules Engineered for <span>Scale</span></h1>
        <p>AI-BOS J brings together the exact modules your business needs to eliminate overhead and drive revenue.</p>
      </div>

      <div className="features-showcase-grid container">
        {list.map((item, i) => (
          <motion.div 
            key={item.title}
            className="feature-showcase-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
          >
            <div className="f-showcase-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <ul className="f-showcase-list">
              {item.list.map((li) => (
                <li key={li}>
                  <CheckCircle2 size={14} className="green-icon" />
                  <span>{li}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="subpage-cta container">
        <h2>Ready to experience AI-BOS J?</h2>
        <p>Unlock the modules, complete company KYC verification, and explore the advanced Admin Dashboard preview.</p>
        <div className="subpage-cta-btns">
          <button onClick={onStartTrial} className="btn btn-primary">Start 14-Day Free Trial</button>
          <button onClick={() => onNavigate('home')} className="btn btn-outline">Back to Homepage</button>
        </div>
      </div>
    </div>
  );
};

export const SolutionsPage = ({ onNavigate, onStartTrial }: SubPageProps) => {
  const industries = [
    { title: "SaaS & Tech Startups", usecase: "Automate customer support replies, track sales pipelines, and generate instant executive reports for stakeholders.", icon: "🚀" },
    { title: "E-Commerce & Retail", usecase: "Monitor products sales metrics, track incoming customer orders, and predict inventory demand curves using seasonal intelligence.", icon: "🛒" },
    { title: "Agencies & Consulting", usecase: "Generate professional client invoices, compile project logs, and coordinate representative staff roles efficiently.", icon: "📈" },
    { title: "Fintech & Finance", usecase: "Track multi-currency payments, audit document submissions under strict AES-256 encryption, and enforce security policies.", icon: "💳" }
  ];

  return (
    <div className="subpage solutions-page">
      <div className="subpage-hero">
        <span className="section-label">Targeted Solutions</span>
        <h1>Tailored for Every <span>Industry Vertical</span></h1>
        <p>Discover how AI-BOS J streamlines operations specifically for your sector's workflow bottleneck.</p>
      </div>

      <div className="solutions-showcase-grid container">
        {industries.map((ind, i) => (
          <motion.div 
            key={ind.title} 
            className="solutions-showcase-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <div className="sol-badge">{ind.icon}</div>
            <h3>{ind.title}</h3>
            <p>{ind.usecase}</p>
            <div className="sol-footer">
              <span onClick={onStartTrial}>Activate Solution →</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="solutions-stats container">
        <div className="sol-stat-box">
          <h2>18%</h2>
          <p>Average sales growth rate achieved by e-commerce partners within 30 days of active dashboard deployment.</p>
        </div>
        <div className="sol-stat-box">
          <h2>20 hrs</h2>
          <p>Saved weekly on average by agency managers utilizing AI email reply auto-drafting and billing integrations.</p>
        </div>
      </div>

      <div className="subpage-cta container">
        <h2>Maximize Your Output Today</h2>
        <div className="subpage-cta-btns">
          <button onClick={onStartTrial} className="btn btn-primary">Start 14-Day Free Trial</button>
          <button onClick={() => onNavigate('home')} className="btn btn-outline">Back to Homepage</button>
        </div>
      </div>
    </div>
  );
};

export const PricingPage = ({ onNavigate, onStartTrial }: SubPageProps) => {
  return (
    <div className="subpage pricing-page">
      <div className="subpage-hero">
        <span className="section-label">Transparent Plans</span>
        <h1>Simple Pricing, <span>No Hidden Fees</span></h1>
        <p>Choose the level of AI automation and features scale that matches your company size.</p>
      </div>

      {/* Comparative plans table */}
      <div className="pricing-matrix-container container">
        <table className="pricing-matrix-table">
          <thead>
            <tr>
              <th>Features Comparison</th>
              <th>
                <div className="plan-hdr">
                  <span className="name">Starter</span>
                  <span className="price">₹1,999/mo</span>
                  <button onClick={onStartTrial} className="btn btn-primary btn-xs">Choose Starter</button>
                </div>
              </th>
              <th>
                <div className="plan-hdr active-hdr">
                  <span className="name">Professional</span>
                  <span className="price">₹4,999/mo</span>
                  <button onClick={onStartTrial} className="btn btn-primary btn-xs">Choose Pro</button>
                </div>
              </th>
              <th>
                <div className="plan-hdr">
                  <span className="name">Enterprise</span>
                  <span className="price">Custom</span>
                  <button onClick={onStartTrial} className="btn btn-outline btn-xs">Contact Sales</button>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>AI Assistant chat requests</td>
              <td>100 / month</td>
              <td>Unlimited</td>
              <td>Unlimited (Dedicated model)</td>
            </tr>
            <tr>
              <td>Maximum CRM records</td>
              <td>500 contacts</td>
              <td>10,000 contacts</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td>Dynamic Staff Roles permissions</td>
              <td>Only Admin/Staff</td>
              <td>Admin, Manager, & Staff</td>
              <td>Custom Roles Mapping</td>
            </tr>
            <tr>
              <td>Automated Invoice Creation</td>
              <td>Basic PDF</td>
              <td>Auto-reminder emails + PDF</td>
              <td>Fully custom templates + webhook syncing</td>
            </tr>
            <tr>
              <td>Document Upload storage</td>
              <td>2 GB Vault</td>
              <td>50 GB Vault</td>
              <td>Dedicated S3 Bucket</td>
            </tr>
            <tr>
              <td>Evolutionary Webhooks Syncing</td>
              <td>✗</td>
              <td>✓</td>
              <td>✓</td>
            </tr>
            <tr>
              <td>SLA & Uptime Guarantees</td>
              <td>99.5%</td>
              <td>99.9% Uptime</td>
              <td>99.99% Uptime (Dedicated support)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="subpage-cta container">
        <button onClick={() => onNavigate('home')} className="btn btn-outline">Return to Home</button>
      </div>
    </div>
  );
};

export const ResourcesPage = ({ onNavigate }: SubPageProps) => {
  const articles = [
    { cat: "Dashboard Tutorial", title: "Configuring Role-Based Settings for Managers and Staff", reads: "1.2k reads" },
    { cat: "KYC Guidelines", title: "Required registration certificate evidence formats for automated review", reads: "850 reads" },
    { cat: "AI Agent", title: "Improving accuracy of sales and demand predictions with custom tokens", reads: "2.4k reads" },
    { cat: "Billing & Invoices", title: "Setting up auto-webhooks and webhook exports for external audits", reads: "920 reads" }
  ];

  return (
    <div className="subpage resources-page">
      <div className="subpage-hero">
        <span className="section-label">Help & Resources</span>
        <h1>AI-BOS J <span>Knowledge Center</span></h1>
        <p>Access tutorial booklets, check compliance audit rules, and browse business guides.</p>
      </div>

      <div className="kb-search-container container">
        <div className="kb-search-bar">
          <Search size={18} />
          <input type="text" placeholder="Search resources, templates, setup manuals..." />
        </div>
      </div>

      <div className="kb-articles-grid container">
        <div className="kb-popular-articles">
          <h3>Popular Documentation & Guides</h3>
          <div className="articles-list">
            {articles.map((art) => (
              <div key={art.title} className="kb-article-row">
                <div className="art-icon"><FileText size={16} /></div>
                <div className="art-info">
                  <span className="art-cat">{art.cat}</span>
                  <h4>{art.title}</h4>
                </div>
                <span className="art-reads">{art.reads}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="kb-sidebar-help">
          <div className="kb-help-card">
            <HelpCircle size={24} className="purple-icon" />
            <h4>Need Custom Engineering?</h4>
            <p>Our developer team integrates custom inventory structures and SSO directories for companies scaling above 1,000 users.</p>
            <button className="btn btn-primary btn-sm" onClick={() => alert("Contact support: support@aibosj.com")}>
              Contact Developer Support
            </button>
          </div>
        </div>
      </div>

      <div className="subpage-cta container">
        <button onClick={() => onNavigate('home')} className="btn btn-outline">Return to Home</button>
      </div>
    </div>
  );
};

export const CompanyPage = ({ onNavigate }: SubPageProps) => {
  const values = [
    { icon: <Heart size={20} className="red-icon" />, title: "Integrity First", desc: "We ensure every KYC record and financial profile remains strictly locked in AES-256 encrypted storage vaults." },
    { icon: <Zap size={20} className="purple-icon" />, title: "Practical Intelligence", desc: "We skip the AI fluff to build practical chatbots and prediction layers that solve real revenue problems." },
    { icon: <Globe size={20} className="blue-icon" />, title: "Empowering Local Enterprise", desc: "Providing enterprise-grade tools to businesses of all sizes, from Gujarat to the world." }
  ];

  return (
    <div className="subpage company-page">
      <div className="subpage-hero">
        <span className="section-label">About AI-BOS J</span>
        <h1>We Build Software to <span>Accelerate Growth</span></h1>
        <p>AI-BOS J was built to solve a single problem: the friction of running multiple un-integrated corporate tools.</p>
      </div>

      <div className="company-story container">
        <div className="story-block">
          <h3>Our Journey</h3>
          <p>Launched in 2026, AI-BOS J has set a new standard for local business operations. Rather than managing CRM, billing logs, and staff permissions in three disconnected portals, our operating system bundles every registry module in a high-fidelity light-theme dashboard workspace.</p>
          <p>By prioritizing aesthetic clarity and pixel-perfect chart tools, we build systems that business owners actually enjoy exploring every morning.</p>
        </div>
      </div>

      <div className="company-values container">
        <h3>Our Core Values</h3>
        <div className="values-grid">
          {values.map((v) => (
            <div key={v.title} className="value-card">
              <div className="value-icon-circle">{v.icon}</div>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="subpage-cta container">
        <div className="office-address">
          <Building size={16} />
          <span><strong>Headquarters:</strong> Parul University Campus, Vadodara, Gujarat, India</span>
        </div>
        <button onClick={() => onNavigate('home')} className="btn btn-outline" style={{ marginTop: '1.5rem' }}>Return to Home</button>
      </div>
    </div>
  );
};
