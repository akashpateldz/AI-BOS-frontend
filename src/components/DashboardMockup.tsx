import { motion } from 'framer-motion';
import './DashboardMockup.css';

const chartPoints = [20, 45, 30, 65, 50, 80, 68, 92, 75, 100, 88, 110];
const max = Math.max(...chartPoints);

const DashboardMockup = () => {
  const pathD = chartPoints
    .map((p, i) => {
      const x = (i / (chartPoints.length - 1)) * 280;
      const y = 100 - (p / max) * 90;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const areaD = pathD + ` L 280 100 L 0 100 Z`;

  return (
    <div className="dashboard-mockup">
      {/* Sidebar */}
      <div className="db-sidebar">
        <div className="db-logo">
          <span>⚡</span>
          <span>AI-BOS J</span>
        </div>
        <nav className="db-nav">
          {['Dashboard', 'AI Assistant', 'CRM', 'Analytics', 'Finance', 'Projects', 'Documents', 'Settings'].map((item, i) => (
            <div key={item} className={`db-nav-item${i === 0 ? ' db-nav-item--active' : ''}`}>
              <span className="db-nav-dot" />
              {item}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="db-main">
        {/* Top Bar */}
        <div className="db-topbar">
          <div className="db-greeting">
            <span>🌅</span>
            <div>
              <div className="db-greeting-text">Good Morning, Aakash!</div>
              <div className="db-greeting-sub">Here's what's happening with your business today.</div>
            </div>
          </div>
          <div className="db-topbar-actions">
            <div className="db-search">🔍 Search...</div>
            <div className="db-avatar">A</div>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="db-stats">
          {[
            { label: 'Total Revenue', value: '₹24,75,000', change: '+12.5%', up: true },
            { label: 'Active Customers', value: '1,248', change: '+8.2%', up: true },
            { label: 'Orders', value: '3,875', change: '+3.1%', up: true },
            { label: 'Growth Area', value: '25.8%', change: '+4.6%', up: true },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="db-stat-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <div className="db-stat-label">{stat.label}</div>
              <div className="db-stat-value">{stat.value}</div>
              <div className={`db-stat-change${stat.up ? ' up' : ' down'}`}>{stat.change}</div>
            </motion.div>
          ))}
        </div>

        {/* Chart Area */}
        <div className="db-chart-area">
          <div className="db-chart-header">
            <span className="db-chart-title">Business Overview</span>
            <div className="db-chart-legend">
              <span className="legend-dot" style={{ background: '#6c47ff' }} />Revenue
              <span className="legend-dot" style={{ background: '#00d4ff' }} />Expense
              <span className="legend-dot" style={{ background: '#22c55e' }} />Profit
            </div>
          </div>
          <svg className="db-chart-svg" viewBox="0 0 280 110" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6c47ff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#6c47ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d={areaD}
              fill="url(#chartGradient)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            />
            <motion.path
              d={pathD}
              fill="none"
              stroke="#6c47ff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="500"
              initial={{ strokeDashoffset: 500 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ delay: 1, duration: 1.5, ease: 'easeOut' }}
            />
          </svg>
        </div>

        {/* AI Assistant Bar */}
        <motion.div
          className="db-ai-bar"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          <div className="db-ai-icon">⚡</div>
          <div className="db-ai-content">
            <div className="db-ai-title">AI Assistant</div>
            <div className="db-ai-subtitle">How can I help your business today?</div>
          </div>
          <div className="db-ai-input">Ask me anything about your business...</div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardMockup;
