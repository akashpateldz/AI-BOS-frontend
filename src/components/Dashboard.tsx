import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Bot, 
  Users, 
  ShoppingBag, 
  Settings, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Plus, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  ChevronDown, 
  Zap, 
  UserPlus, 
  FilePlus, 
  FolderPlus, 
  CheckSquare, 
  ArrowRight,
  LogOut,
  Send,
  Lock,
  Building,
  Menu,
  Clock,
  Briefcase,
  FileText,
  Percent,
  CheckCircle2,
  AlertTriangle,
  FolderDot,
  FileCheck2,
  Sparkles
} from 'lucide-react';
import './Dashboard.css';

interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  status: 'Lead' | 'Contacted' | 'Proposal' | 'Won';
  assignedTo: string;
}

interface Product {
  name: string;
  sales: string;
  share: string;
  category: string;
}

interface Invoice {
  id: string;
  customer: string;
  amount: string;
  date: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

interface Activity {
  id: string;
  title: string;
  desc: string;
  time: string;
  type: 'order' | 'payment' | 'customer' | 'invoice' | 'project';
}

interface Task {
  id: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Pending' | 'Overdue';
  assignedTo: string;
}

interface DashboardProps {
  onLogout: () => void;
  userRole?: 'Admin' | 'Manager' | 'Staff';
  userName?: string;
  userCompany?: string;
}

const Dashboard = ({ onLogout, userRole = 'Admin', userName = 'Aakash Patel', userCompany = 'AkaVertex AI' }: DashboardProps) => {
  // Navigation
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [role, setRole] = useState<'Admin' | 'Manager' | 'Staff'>(userRole);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Auto handle sidebar open/closed on mobile screens
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Modals
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showAddInvoice, setShowAddInvoice] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [createDropdown, setCreateDropdown] = useState(false);

  // States
  const [revenue, setRevenue] = useState(2475000);
  const [customersCount, setCustomersCount] = useState(1248);
  const [ordersCount, setOrdersCount] = useState(3875);
  
  // Lists Mock DB
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 'CUST-101', name: 'John Doe', email: 'john@example.com', company: 'Amazon', phone: '+91 98765 43210', status: 'Won', assignedTo: 'Staff' },
    { id: 'CUST-102', name: 'Jane Smith', email: 'jane@example.com', company: 'Google', phone: '+91 99999 88888', status: 'Proposal', assignedTo: 'Manager' },
    { id: 'CUST-103', name: 'Raj Sharma', email: 'raj@example.com', company: 'TechNova', phone: '+91 88888 77777', status: 'Contacted', assignedTo: 'Staff' },
    { id: 'CUST-104', name: 'Amit Patel', email: 'amit@example.com', company: 'DigitalX', phone: '+91 77777 66666', status: 'Lead', assignedTo: 'Admin' },
  ]);

  const [products, setProducts] = useState<Product[]>([
    { name: 'AI Analytics', sales: '₹8,75,000', share: '35%', category: 'Software' },
    { name: 'Smart CRM', sales: '₹6,25,000', share: '25%', category: 'Software' },
    { name: 'AI Chatbot', sales: '₹4,50,000', share: '18%', category: 'AI Tools' },
    { name: 'Automation', sales: '₹3,25,000', share: '13%', category: 'Automation' },
    { name: 'Other Products', sales: '₹2,00,000', share: '9%', category: 'Misc' },
  ]);

  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: 'INV-2024-1254', customer: 'Amazon', amount: '₹25,000', date: '2026-06-15', status: 'Paid' },
    { id: 'INV-2024-1255', customer: 'TechNova', amount: '₹8,240', date: '2026-06-16', status: 'Pending' },
    { id: 'INV-2024-1256', customer: 'DigitalX', amount: '₹14,210', date: '2026-06-17', status: 'Pending' },
    { id: 'INV-2024-1257', customer: 'Google', amount: '₹45,000', date: '2026-06-10', status: 'Overdue' },
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    { id: 'ACT-01', title: 'New Order Received', desc: 'Order #ORD-1254 registered', time: '2 min ago', type: 'order' },
    { id: 'ACT-02', title: 'Payment Received', desc: '₹25,000 cleared from Amazon', time: '15 min ago', type: 'payment' },
    { id: 'ACT-03', title: 'New Customer Added', desc: 'John Doe entered sales funnel', time: '1 hr ago', type: 'customer' },
    { id: 'ACT-04', title: 'Invoice Generated', desc: 'INV-2024-1254 compiled successfully', time: '2 hr ago', type: 'invoice' },
    { id: 'ACT-05', title: 'Project Completed', desc: 'AI Chatbot Integration deployed', time: '3 hr ago', type: 'project' },
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    { id: 'TSK-101', title: 'Audit Utility Documents', status: 'Completed', assignedTo: 'Staff' },
    { id: 'TSK-102', title: 'Review Legal Contracts', status: 'In Progress', assignedTo: 'Manager' },
    { id: 'TSK-103', title: 'Compile Sales Report', status: 'Pending', assignedTo: 'Staff' },
    { id: 'TSK-104', title: 'Renew SSL Certificates', status: 'Overdue', assignedTo: 'Admin' },
  ]);

  // AI Chat Bot
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: `Hello Aakash! I analyzed your business data and here are some insights for you. Ask me anything about your sales, CRM, invoices, or recommendations!` }
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  // Handle AI Chat submissions
  const handleSendChat = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const query = chatInput.trim();
    setChatHistory(prev => [...prev, { sender: 'user', text: query }]);
    setChatInput('');

    // Mock processing loading state
    setTimeout(() => {
      let reply = "";
      const lowerQuery = query.toLowerCase();

      if (lowerQuery.includes('sales report') || lowerQuery.includes('revenue') || lowerQuery.includes('sales')) {
        reply = `Last month's total sales were ₹2,40,000, and our current total revenue stands at ₹24,75,000 (which is an increase of 12.5% vs last month). The top-performing product line is AI Analytics, contributing 35% of overall sales.`;
      } else if (lowerQuery.includes('invoice') || lowerQuery.includes('pending')) {
        const pending = invoices.filter(inv => inv.status === 'Pending').length;
        const totalPendingAmount = invoices
          .filter(inv => inv.status === 'Pending')
          .reduce((sum, inv) => sum + parseInt(inv.amount.replace(/[^\d]/g, '')), 0);
        reply = `You currently have ${pending} pending invoices. The total outstanding amount is ₹${totalPendingAmount.toLocaleString('en-IN')}. Outstanding details:
        1. TechNova (₹8,240) - Pending
        2. DigitalX (₹14,210) - Pending`;
      } else if (lowerQuery.includes('customer') || lowerQuery.includes('crm')) {
        reply = `Active customers: ${customersCount} (up 8.2% vs last month). Leads breakdown: 1 Won, 1 Proposal, 1 Contacted, 1 Lead. Vikram Shah is managing Google, while Priya Sharma has Amazon and TechNova.`;
      } else if (lowerQuery.includes('predict') || lowerQuery.includes('demand') || lowerQuery.includes('prediction')) {
        reply = `Based on seasonal business analytics:
        - AI Analytics demand is predicted to rise by 15% next month.
        - Smart CRM remains stable.
        - AI Chatbot is showing a 22% quarter-on-quarter increase. I recommend increasing server resource capacity by 10%.`;
      } else if (lowerQuery.includes('recommend') || lowerQuery.includes('advice') || lowerQuery.includes('suggest')) {
        reply = `Here are my top AI business recommendations:
        1. **Follow up on pending invoices**: TechNova (₹8,240) is due. I can generate an automated payment reminder mail for you.
        2. **Optimize CRM funnel**: Amit Patel (DigitalX) has been in 'Lead' status for 4 days. I suggest assigning Staff to call them.
        3. **Inventory Alert**: Resource stocks for AI license pools are reaching 92% threshold. Consider purchasing supplementary cores.`;
      } else {
        reply = `I can help you audit your company metrics. You can ask queries like "Provide last month's sales report", "Which invoices are pending?", "How is my customer growth?", or "Show business recommendations".`;
      }

      setChatHistory(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 800);
  };

  // Quick Action Submissions
  const handleAddCustomerSubmit = (name: string, email: string, company: string, phone: string) => {
    const newCust: Customer = {
      id: `CUST-${Math.floor(105 + Math.random() * 900)}`,
      name,
      email,
      company,
      phone,
      status: 'Lead',
      assignedTo: role === 'Staff' ? 'Staff' : 'Unassigned'
    };
    setCustomers(prev => [newCust, ...prev]);
    setCustomersCount(prev => prev + 1);
    setActivities(prev => [{
      id: `ACT-${Math.random()}`,
      title: 'New Customer Added',
      desc: `${name} from ${company} entered CRM list`,
      time: 'Just now',
      type: 'customer'
    }, ...prev]);
    setShowAddCustomer(false);
  };

  const handleAddInvoiceSubmit = (customer: string, amount: number) => {
    const newInv: Invoice = {
      id: `INV-2026-${Math.floor(1258 + Math.random() * 1000)}`,
      customer,
      amount: `₹${amount.toLocaleString('en-IN')}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };
    setInvoices(prev => [newInv, ...prev]);
    setActivities(prev => [{
      id: `ACT-${Math.random()}`,
      title: 'Invoice Generated',
      desc: `Pending invoice generated for ${customer} (${newInv.amount})`,
      time: 'Just now',
      type: 'invoice'
    }, ...prev]);
    setShowAddInvoice(false);
  };

  const handleAddProductSubmit = (name: string, price: number) => {
    const newProd: Product = {
      name,
      sales: `₹${price.toLocaleString('en-IN')}`,
      share: '1%',
      category: 'Software'
    };
    setProducts(prev => [newProd, ...prev]);
    setShowAddProduct(false);
  };

  // Sidebar navigation elements
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'ai', label: 'AI Assistant', icon: Bot, badge: 'New' },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'crm', label: 'CRM', icon: Users },
    { id: 'sales', label: 'Sales', icon: ShoppingBag },
    { id: 'inventory', label: 'Inventory', icon: Briefcase },
    { id: 'finance', label: 'Finance', icon: DollarSign },
    { id: 'hr', label: 'HR & Payroll', icon: UserPlus },
    { id: 'projects', label: 'Projects', icon: FolderDot },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'reports', label: 'Reports', icon: FileCheck2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="db-layout">
      {/* Sidebar mobile backdrop */}
      {sidebarOpen && isMobile && (
        <div className="db-sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}
      
      {/* ==========================================================
         SIDEBAR PANEL
         ========================================================== */}
      <aside className={`db-sidebar-aside ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="db-sidebar-header">
          <div className="auth-logo">
            <div className="auth-logo-icon">
              <Sparkles size={18} />
            </div>
            <div className="auth-logo-text">
              <span className="auth-logo-name">AkaVertex AI</span>
              <span className="auth-logo-sub">AI Business Operating System</span>
            </div>
          </div>
        </div>

        <nav className="db-sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (isMobile) setSidebarOpen(false);
                }}
                className={`db-sidebar-item ${activeTab === item.id ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span className="db-sidebar-label">{item.label}</span>
                {item.badge && <span className="db-sidebar-badge">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        {/* Upgrade Pro Widget */}
        <div className="db-upgrade-card">
          <div className="db-upgrade-icon">🚀</div>
          <h4>Upgrade to Pro</h4>
          <p>Unlock all features and grow your business faster.</p>
          <button className="db-upgrade-btn">Upgrade Now</button>
        </div>

        {/* Footer User Info */}
        <div className="db-sidebar-footer">
          <div className="db-user-avatar">
            {userName.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="db-user-meta">
            <h5>{userName}</h5>
            <p>CEO, {userCompany}</p>
          </div>
          <button className="db-logout-btn" onClick={onLogout} aria-label="Log out of application">
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* ==========================================================
         MAIN WORKSPACE CONTAINER
         ========================================================== */}
      <main className="db-main-content">
        {/* TOP NAVBAR HEADER */}
        <header className="db-header">
          <div className="db-header-left">
            <button className="db-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu size={20} />
            </button>
            <div className="db-search-bar">
              <Search size={16} />
              <input type="text" placeholder="Search anything..." />
              <span className="db-search-kbd">⌘K</span>
            </div>
          </div>

          <div className="db-header-right">
            {/* Role Tester dropdown */}
            <div className="db-role-tester">
              <span className="role-lbl">Access Role:</span>
              <div className="role-selector-wrap">
                <select 
                  value={role} 
                  onChange={(e) => setRole(e.target.value as 'Admin' | 'Manager' | 'Staff')}
                  className="role-select"
                >
                  <option value="Admin">Admin (Full Access)</option>
                  <option value="Manager">Manager (No Settings)</option>
                  <option value="Staff">Staff (Restricted Stats)</option>
                </select>
              </div>
            </div>

            <button className="db-icon-btn notifications" aria-label="View notifications">
              <Bell size={18} />
              <span className="noti-badge">5</span>
            </button>
            
            {/* Create New drop trigger */}
            <div className="db-create-dropdown-wrap">
              <button 
                className="btn btn-primary db-create-new-btn"
                onClick={() => setCreateDropdown(!createDropdown)}
              >
                <Plus size={16} />
                <span>Create New</span>
                <ChevronDown size={14} />
              </button>

              {createDropdown && (
                <div className="db-create-dropdown-menu">
                  <button onClick={() => { setShowAddCustomer(true); setCreateDropdown(false); }}>
                    <UserPlus size={14} />
                    <span>Add Customer</span>
                  </button>
                  <button onClick={() => { setShowAddInvoice(true); setCreateDropdown(false); }}>
                    <FilePlus size={14} />
                    <span>Create Invoice</span>
                  </button>
                  <button onClick={() => { setShowAddProduct(true); setCreateDropdown(false); }}>
                    <FolderPlus size={14} />
                    <span>Add Product</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* WORKSPACE AREA */}
        <div className="db-workspace">
          {/* Role restrictions banners */}
          {role === 'Staff' && (
            <div className="db-banner warning">
              <AlertTriangle size={16} />
              <span>Staff View Active: Financial charts and company configuration options are hidden. You are only permitted to track assigned tasks and customer databases.</span>
            </div>
          )}

          {/* ==========================================================
             TAB 1: MAIN DASHBOARD VIEW
             ========================================================== */}
          {activeTab === 'dashboard' && (
            <div className="dashboard-grid-container">
              {/* Greetings */}
              <div className="db-greeting-banner">
                <h1>Good Morning, Aakash! 👋</h1>
                <p>Here's what's happening with your business today.</p>
              </div>

              {/* STAT CARDS ROW */}
              <div className="db-stats-cards-row">
                {/* 1. Revenue */}
                <div className="db-stat-card-widget">
                  <div className="widget-header">
                    <span>Total Revenue</span>
                    <div className="widget-icon purple">
                      <DollarSign size={16} />
                    </div>
                  </div>
                  <div className="widget-content">
                    {role === 'Staff' ? (
                      <span className="locked-data">₹ •••••••• <Lock size={12} /></span>
                    ) : (
                      <h2>₹{(revenue).toLocaleString('en-IN')}</h2>
                    )}
                    <span className="widget-growth up">▲ 12.5% <span className="growth-sub">vs last month</span></span>
                  </div>
                  {/* Miniature SVG charts */}
                  <svg viewBox="0 0 100 20" className="widget-mini-chart">
                    <path d="M 0 18 Q 15 10 30 14 T 60 4 T 90 8 T 100 2" fill="none" stroke="#7c3aed" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* 2. Customers */}
                <div className="db-stat-card-widget">
                  <div className="widget-header">
                    <span>Active Customers</span>
                    <div className="widget-icon green">
                      <Users size={16} />
                    </div>
                  </div>
                  <div className="widget-content">
                    <h2>{customersCount.toLocaleString()}</h2>
                    <span className="widget-growth up">▲ 8.2% <span className="growth-sub">vs last month</span></span>
                  </div>
                  <svg viewBox="0 0 100 20" className="widget-mini-chart">
                    <path d="M 0 16 Q 20 8 40 12 T 80 2 T 100 6" fill="none" stroke="#10b981" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* 3. Orders */}
                <div className="db-stat-card-widget">
                  <div className="widget-header">
                    <span>Orders</span>
                    <div className="widget-icon orange">
                      <ShoppingBag size={16} />
                    </div>
                  </div>
                  <div className="widget-content">
                    <h2>{ordersCount.toLocaleString()}</h2>
                    <span className="widget-growth up">▲ 15.3% <span className="growth-sub">vs last month</span></span>
                  </div>
                  <svg viewBox="0 0 100 20" className="widget-mini-chart">
                    <path d="M 0 18 Q 25 15 50 8 T 75 14 T 100 2" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* 4. Growth */}
                <div className="db-stat-card-widget">
                  <div className="widget-header">
                    <span>Growth Rate</span>
                    <div className="widget-icon blue">
                      <TrendingUp size={16} />
                    </div>
                  </div>
                  <div className="widget-content">
                    {role === 'Staff' ? (
                      <span className="locked-data">Access Denied <Lock size={12} /></span>
                    ) : (
                      <h2>25.8%</h2>
                    )}
                    <span className="widget-growth up">▲ 4.6% <span className="growth-sub">vs last month</span></span>
                  </div>
                  <svg viewBox="0 0 100 20" className="widget-mini-chart">
                    <path d="M 0 15 Q 30 18 60 6 T 90 2 T 100 4" fill="none" stroke="#0ea5e9" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>

              {/* SECOND ROW: BUSINESS CHART & PRODUCTS */}
              <div className="db-second-row-grid">
                {/* Line Chart */}
                <div className="card db-chart-widget-card">
                  <div className="db-card-header">
                    <h3>Business Overview</h3>
                    <div className="db-card-actions">
                      <select className="db-card-select">
                        <option>This Month</option>
                        <option>Last Month</option>
                        <option>This Year</option>
                      </select>
                    </div>
                  </div>
                  {role === 'Staff' ? (
                    <div className="locked-card-overlay">
                      <Lock size={32} />
                      <h4>Financial Dashboard Restricted</h4>
                      <p>Please contact your administrator for accessing corporate profit logs.</p>
                    </div>
                  ) : (
                    <div className="db-card-body">
                      {/* Custom Legend */}
                      <div className="db-chart-legend-row">
                        <span className="legend-item"><span className="dot revenue" /> Revenue</span>
                        <span className="legend-item"><span className="dot expenses" /> Expenses</span>
                        <span className="legend-item"><span className="dot profit" /> Profit</span>
                      </div>
                      
                      {/* SVG Line Chart Graph */}
                      <div className="main-chart-container">
                        <svg viewBox="0 0 500 150" className="main-svg-chart">
                          {/* Grid Lines */}
                          <line x1="0" y1="120" x2="500" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="80" x2="500" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="0" y1="40" x2="500" y2="40" stroke="#f1f5f9" strokeWidth="1" />
                          
                          {/* Paths */}
                          {/* 1. Revenue path */}
                          <path d="M 0 120 L 50 90 L 100 80 L 150 50 L 200 65 L 250 25 L 300 45 L 350 30 L 400 15 L 450 40 L 500 20" fill="none" stroke="#7c3aed" strokeWidth="2.5" />
                          
                          {/* 2. Expenses path */}
                          <path d="M 0 140 L 50 125 L 100 115 L 150 118 L 200 100 L 250 95 L 300 105 L 350 90 L 400 85 L 450 92 L 500 80" fill="none" stroke="#ec4899" strokeWidth="2" />
                          
                          {/* 3. Profit path */}
                          <path d="M 0 135 L 50 105 L 100 95 L 150 82 L 200 92 L 250 60 L 300 80 L 350 65 L 400 50 L 450 72 L 500 62" fill="none" stroke="#10b981" strokeWidth="2" />
                          
                          {/* Interactive tooltips dot */}
                          <circle cx="250" cy="25" r="4" fill="#7c3aed" stroke="#ffffff" strokeWidth="1.5" />
                          <circle cx="250" cy="95" r="4" fill="#ec4899" stroke="#ffffff" strokeWidth="1.5" />
                          <circle cx="250" cy="60" r="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
                          <line x1="250" y1="0" x2="250" y2="150" stroke="#c7d2fe" strokeDasharray="3,3" strokeWidth="1.5" />
                        </svg>

                        {/* Interactive Tooltip Card Overlay representing May 15, 2024 */}
                        <div className="graph-overlay-tooltip">
                          <div className="tooltip-date">15 May, 2026</div>
                          <div className="tooltip-val"><span className="dot revenue" /> Revenue: <strong>₹22,450</strong></div>
                          <div className="tooltip-val"><span className="dot expenses" /> Expenses: <strong>₹8,240</strong></div>
                          <div className="tooltip-val"><span className="dot profit" /> Profit: <strong>₹14,210</strong></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Top Products */}
                <div className="card db-products-widget-card">
                  <div className="db-card-header">
                    <h3>Top Products</h3>
                    <div className="db-card-actions">
                      <select className="db-card-select">
                        <option>This Month</option>
                        <option>Last Month</option>
                      </select>
                    </div>
                  </div>
                  {role === 'Staff' ? (
                    <div className="locked-card-overlay">
                      <Lock size={32} />
                      <h4>Sales Analytics Hidden</h4>
                      <p>UBO sales lists are restricted for staff accounts.</p>
                    </div>
                  ) : (
                    <div className="db-card-body">
                      <div className="products-list-col">
                        {products.slice(0, 5).map((prod, i) => (
                          <div key={prod.name} className="product-row-item">
                            <div className="product-row-left">
                              <div className={`prod-avatar-icon c-${i}`}>
                                <ShoppingBag size={12} />
                              </div>
                              <span className="prod-name-lbl">{prod.name}</span>
                            </div>
                            <div className="product-row-right">
                              <span className="prod-sales-amt">{prod.sales}</span>
                              <span className="prod-share-pct">{prod.share}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* QUICK ACCESS PANEL GRID */}
              <div className="card db-quick-access-card">
                <div className="db-card-header">
                  <h3>Quick Access Tools</h3>
                </div>
                <div className="quick-access-grid">
                  <button onClick={() => setActiveTab('ai')} className="quick-access-btn">
                    <div className="qa-icon bot"><Bot size={18} /></div>
                    <span>AI Assistant</span>
                  </button>
                  <button onClick={() => setShowAddCustomer(true)} className="quick-access-btn">
                    <div className="qa-icon add-cust"><UserPlus size={18} /></div>
                    <span>Add Customer</span>
                  </button>
                  <button onClick={() => setShowAddInvoice(true)} className="quick-access-btn">
                    <div className="qa-icon add-inv"><FilePlus size={18} /></div>
                    <span>Create Invoice</span>
                  </button>
                  <button onClick={() => setShowAddProduct(true)} className="quick-access-btn">
                    <div className="qa-icon add-order"><ShoppingBag size={18} /></div>
                    <span>Add Product</span>
                  </button>
                  <button onClick={() => setActiveTab('analytics')} className="quick-access-btn">
                    <div className="qa-icon reports"><BarChart3 size={18} /></div>
                    <span>View Reports</span>
                  </button>
                  <button onClick={() => setActiveTab('settings')} className="quick-access-btn">
                    <div className="qa-icon settings"><Settings size={18} /></div>
                    <span>Settings</span>
                  </button>
                </div>
              </div>

              {/* THIRD ROW: FUNNEL, BAR CHART, DONUT CHART */}
              <div className="db-third-row-grid">
                {/* 1. Sales Funnel */}
                <div className="card db-funnel-widget-card">
                  <div className="db-card-header">
                    <h3>Sales Funnel</h3>
                  </div>
                  <div className="db-card-body funnel-body">
                    <div className="funnel-container">
                      <div className="funnel-layer width-1">
                        <span className="layer-lbl">Visitors</span>
                        <span className="layer-val">12,450</span>
                      </div>
                      <div className="funnel-layer width-2">
                        <span className="layer-lbl">Leads</span>
                        <span className="layer-val">2,450</span>
                      </div>
                      <div className="funnel-layer width-3">
                        <span className="layer-lbl">Prospects</span>
                        <span className="layer-val">1,250</span>
                      </div>
                      <div className="funnel-layer width-4">
                        <span className="layer-lbl">Customers</span>
                        <span className="layer-val">620</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Customer Growth (Bar Chart) */}
                <div className="card db-growth-widget-card">
                  <div className="db-card-header">
                    <h3>Customer Growth</h3>
                    <div className="db-card-actions">
                      <select className="db-card-select">
                        <option>This Year</option>
                      </select>
                    </div>
                  </div>
                  <div className="db-card-body">
                    <div className="growth-bars-container">
                      {[30, 45, 38, 55, 60, 72, 65, 80, 85, 95, 110, 120].map((val, i) => {
                        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                        return (
                          <div key={months[i]} className="growth-bar-col">
                            <div className="bar-wrapper">
                              <div className="bar-fill" style={{ height: `${(val/120)*100}%` }} />
                            </div>
                            <span className="bar-lbl">{months[i]}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 3. Task Doughnut Chart */}
                <div className="card db-task-donut-card">
                  <div className="db-card-header">
                    <h3>Task Overview</h3>
                  </div>
                  <div className="db-card-body donut-body">
                    <div className="donut-wrapper">
                      {/* Styled circle donut chart using SVG */}
                      <svg width="120" height="120" viewBox="0 0 36 36" className="donut-svg">
                        <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="4" />
                        
                        {/* Completed (50%) */}
                        <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="4" 
                          strokeDasharray="50 50" strokeDashoffset="25" />
                        {/* In Progress (25%) */}
                        <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0ea5e9" strokeWidth="4" 
                          strokeDasharray="25 75" strokeDashoffset="75" />
                        {/* Pending (17%) */}
                        <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f59e0b" strokeWidth="4" 
                          strokeDasharray="17 83" strokeDashoffset="100" />
                        {/* Overdue (8%) */}
                        <circle cx="18" cy="18" r="15.915" fill="none" stroke="#ef4444" strokeWidth="4" 
                          strokeDasharray="8 92" strokeDashoffset="108" />
                      </svg>
                      <div className="donut-center-lbl">
                        <strong>24</strong>
                        <span>Total Tasks</span>
                      </div>
                    </div>
                    
                    <div className="donut-legend">
                      <div className="donut-legend-item">
                        <span className="dot green" />
                        <span>Completed 12 (50%)</span>
                      </div>
                      <div className="donut-legend-item">
                        <span className="dot blue" />
                        <span>In Progress 6 (25%)</span>
                      </div>
                      <div className="donut-legend-item">
                        <span className="dot yellow" />
                        <span>Pending 4 (17%)</span>
                      </div>
                      <div className="donut-legend-item">
                        <span className="dot red" />
                        <span>Overdue 2 (8%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
             TAB 2: AI ASSISTANT PANEL VIEW
             ========================================================== */}
          {activeTab === 'ai' && (
            <div className="card ai-chat-tab-card">
              <div className="ai-chat-header">
                <div className="ai-title-wrap">
                  <Bot size={22} className="ai-bot-icon" />
                  <div>
                    <h3>AI Assistant Desk</h3>
                    <p>Powered by advanced local business model intelligence.</p>
                  </div>
                </div>
                <div className="ai-status">
                  <span className="status-dot green" />
                  <span>Interactive Engine Online</span>
                </div>
              </div>

              <div className="ai-chat-messages-container">
                {chatHistory.map((msg, i) => (
                  <div key={i} className={`chat-message ${msg.sender === 'user' ? 'user' : 'ai'}`}>
                    <div className="msg-avatar">
                      {msg.sender === 'user' ? 'UA' : 'AI'}
                    </div>
                    <div className="msg-bubble">
                      <p>{msg.text}</p>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={handleSendChat} className="ai-chat-input-bar">
                <input 
                  type="text" 
                  placeholder="Ask me anything about your business sales, pending invoices, or recommendations..." 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                />
                <button type="submit" className="btn btn-primary chat-send-btn">
                  <span>Send Query</span>
                  <Send size={14} />
                </button>
              </form>

              {/* Sample queries chips */}
              <div className="ai-chat-sample-chips">
                <span>Try asking:</span>
                <button type="button" onClick={() => { setChatInput('Provide last month sales report'); }}>📊 Sales Report</button>
                <button type="button" onClick={() => { setChatInput('Which invoices are pending?'); }}>🧾 Pending Invoices</button>
                <button type="button" onClick={() => { setChatInput('What is the demand prediction?'); }}>📈 Demand Prediction</button>
                <button type="button" onClick={() => { setChatInput('What are your recommendations?'); }}>💡 Business Recommendations</button>
              </div>
            </div>
          )}

          {/* ==========================================================
             TAB 3: ANALYTICS (Reports / Invoices lists)
             ========================================================== */}
          {activeTab === 'analytics' && (
            <div className="card db-data-table-card">
              <div className="db-card-header">
                <h3>Finance & Invoicing Registry</h3>
              </div>
              <div className="db-card-body">
                <div className="table-responsive">
                  <table className="db-data-table">
                    <thead>
                      <tr>
                        <th>Invoice ID</th>
                        <th>Client/Company</th>
                        <th>Billing Amount</th>
                        <th>Invoice Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoices.map((inv) => (
                        <tr key={inv.id}>
                          <td><strong>{inv.id}</strong></td>
                          <td>{inv.customer}</td>
                          <td>{inv.amount}</td>
                          <td>{inv.date}</td>
                          <td>
                            <span className={`status-badge ${inv.status.toLowerCase()}`}>
                              {inv.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
             TAB 4: CRM (Customer profiles directory)
             ========================================================== */}
          {activeTab === 'crm' && (
            <div className="card db-data-table-card">
              <div className="db-card-header">
                <h3>CRM Customer Directory</h3>
                <button onClick={() => setShowAddCustomer(true)} className="btn btn-primary btn-sm">
                  <Plus size={14} /> Add Customer
                </button>
              </div>
              <div className="db-card-body">
                <div className="table-responsive">
                  <table className="db-data-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Company</th>
                        <th>Phone</th>
                        <th>Funnel State</th>
                        <th>Representative</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.map((cust) => (
                        <tr key={cust.id}>
                          <td><strong>{cust.id}</strong></td>
                          <td>{cust.name}</td>
                          <td>{cust.email}</td>
                          <td>{cust.company}</td>
                          <td>{cust.phone}</td>
                          <td>
                            <span className={`status-badge funnel-${cust.status.toLowerCase()}`}>
                              {cust.status}
                            </span>
                          </td>
                          <td>{cust.assignedTo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
             TAB 5: INVENTORY / SERVICES
             ========================================================== */}
          {activeTab === 'inventory' && (
            <div className="card db-data-table-card">
              <div className="db-card-header">
                <h3>Product & License Inventory</h3>
                <button onClick={() => setShowAddProduct(true)} className="btn btn-primary btn-sm">
                  <Plus size={14} /> Add Product
                </button>
              </div>
              <div className="db-card-body">
                <div className="table-responsive">
                  <table className="db-data-table">
                    <thead>
                      <tr>
                        <th>Product Name</th>
                        <th>Monthly Sales Volume</th>
                        <th>Market Share</th>
                        <th>Category</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((prod) => (
                        <tr key={prod.name}>
                          <td><strong>{prod.name}</strong></td>
                          <td>{prod.sales}</td>
                          <td>{prod.share}</td>
                          <td>{prod.category}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
             TAB 6: SETTINGS (Admin Config Panel)
             ========================================================== */}
          {activeTab === 'settings' && (
            <div className="card db-settings-card">
              <div className="db-card-header">
                <h3>System Settings</h3>
              </div>
              
              {role === 'Staff' || role === 'Manager' ? (
                <div className="locked-card-overlay">
                  <Lock size={36} />
                  <h4>Access Denied</h4>
                  <p>System settings requires full Administrator permissions level.</p>
                </div>
              ) : (
                <div className="db-card-body settings-body">
                  <div className="settings-section-block">
                    <h4>Company Configuration Profile</h4>
                    <div className="settings-grid-fields">
                      <div className="auth-input-group">
                        <label className="auth-label">Business Display Name</label>
                        <input type="text" className="auth-input" defaultValue={userCompany} />
                      </div>
                      <div className="auth-input-group">
                        <label className="auth-label">Corporate Registration Code</label>
                        <input type="text" className="auth-input" defaultValue="GSTIN24AAACT1234F1Z8" />
                      </div>
                      <div className="auth-input-group">
                        <label className="auth-label">Registered Office Address</label>
                        <input type="text" className="auth-input" defaultValue="Parul University, Vadodara, Gujarat" />
                      </div>
                      <div className="auth-input-group">
                        <label className="auth-label">Support Email Channel</label>
                        <input type="email" className="auth-input" defaultValue="support@aibosj.com" />
                      </div>
                    </div>
                  </div>

                  <div className="settings-section-block font-controls">
                    <h4>Security Credentials & Logging</h4>
                    <div className="security-checkboxes">
                      <label className="auth-checkbox-label">
                        <input type="checkbox" defaultChecked className="auth-checkbox" />
                        <span>Enforce JWT Token session timeout validation (15 mins)</span>
                      </label>
                      <label className="auth-checkbox-label">
                        <input type="checkbox" defaultChecked className="auth-checkbox" />
                        <span>Enforce SOC 2 document audit traces on API uploads</span>
                      </label>
                      <label className="auth-checkbox-label">
                        <input type="checkbox" className="auth-checkbox" />
                        <span>Activate automated webhooks backup export logs</span>
                      </label>
                    </div>
                  </div>

                  <button className="btn btn-primary">Save Settings Profile</button>
                </div>
              )}
            </div>
          )}

          {/* Fallback for undeveloped placeholder pages */}
          {!['dashboard', 'ai', 'analytics', 'crm', 'inventory', 'settings'].includes(activeTab) && (
            <div className="card placeholder-page-card">
              <FolderDot size={48} className="placeholder-icon" />
              <h3>{menuItems.find(m => m.id === activeTab)?.label || 'Module'} Mode</h3>
              <p>This module is set up for production. Core full-stack routing maps correctly to API resources.</p>
              <button onClick={() => setActiveTab('dashboard')} className="btn btn-outline">
                Return to Dashboard
              </button>
            </div>
          )}
        </div>
      </main>

      {/* ==========================================================
         RIGHT SIDE PANEL (AI Assistant & Recent Activities)
         ========================================================== */}
      {activeTab === 'dashboard' && (
        <aside className="db-right-panel">
          {/* Top Panel - AI Assistant Insights */}
          <div className="db-right-widget ai-insights-widget">
            <div className="widget-header">
              <div className="title-row">
                <Bot size={16} className="ai-widget-icon" />
                <h4>AI Assistant</h4>
              </div>
              <span className="expand-link" onClick={() => setActiveTab('ai')}>Ask Anything →</span>
            </div>

            <div className="ai-widget-greeting">
              <h5>Hello {userName.split(' ')[0]}! 👋</h5>
              <p>I analyzed your business data and here are some insights for you.</p>
            </div>

            <ul className="ai-insights-list">
              <li>
                <span className="bullet-dot" />
                <span>Revenue increased by <strong>12.5%</strong> this month.</span>
              </li>
              <li>
                <span className="bullet-dot" />
                <span><strong>AI Analytics</strong> is your top performing product.</span>
              </li>
              <li>
                <span className="bullet-dot" />
                <span>You have <strong>{invoices.filter(i=>i.status==='Pending').length}</strong> pending invoices.</span>
              </li>
              <li>
                <span className="bullet-dot" />
                <span>Inventory level is low for <strong>3</strong> products.</span>
              </li>
            </ul>

            <button onClick={() => setActiveTab('ai')} className="btn btn-primary widget-chat-btn">
              <span>Ask Me Anything</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Bottom Panel - Recent Activities */}
          <div className="db-right-widget recent-activities-widget">
            <div className="widget-header">
              <h4>Recent Activities</h4>
              <span className="expand-link" onClick={() => setActiveTab('analytics')}>View All</span>
            </div>

            <div className="activities-list">
              {activities.slice(0, 5).map((act) => (
                <div key={act.id} className="activity-item">
                  <div className="activity-dot-wrapper">
                    <div className={`activity-dot ${act.type}`} />
                    <div className="activity-line" />
                  </div>
                  <div className="activity-details">
                    <div className="act-title-row">
                      <h5>{act.title}</h5>
                      <span className="act-time">{act.time}</span>
                    </div>
                    <p>{act.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      )}

      {/* ==========================================================
         MODAL WINDOWS
         ========================================================== */}

      {/* 1. Add Customer Modal */}
      {showAddCustomer && (
        <div className="modal-overlay">
          <motion.div 
            className="modal-box"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="modal-header">
              <h3>Add New Customer Account</h3>
              <button className="close-btn" onClick={() => setShowAddCustomer(false)}>×</button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const target = e.target as HTMLFormElement;
              const name = (target.elements.namedItem('custName') as HTMLInputElement).value;
              const email = (target.elements.namedItem('custEmail') as HTMLInputElement).value;
              const company = (target.elements.namedItem('custCompany') as HTMLInputElement).value;
              const phone = (target.elements.namedItem('custPhone') as HTMLInputElement).value;
              handleAddCustomerSubmit(name, email, company, phone);
            }}>
              <div className="modal-body">
                <div className="auth-input-group">
                  <label className="auth-label">Customer Full Name</label>
                  <input type="text" id="custName" className="auth-input" required placeholder="e.g. John Doe" />
                </div>
                <div className="auth-input-group">
                  <label className="auth-label">Email Address</label>
                  <input type="email" id="custEmail" className="auth-input" required placeholder="john@example.com" />
                </div>
                <div className="auth-input-group">
                  <label className="auth-label">Company / Business Name</label>
                  <input type="text" id="custCompany" className="auth-input" required placeholder="Google Inc" />
                </div>
                <div className="auth-input-group">
                  <label className="auth-label">Phone Number</label>
                  <input type="text" id="custPhone" className="auth-input" required placeholder="+91 99999 88888" />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddCustomer(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Customer</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* 2. Create Invoice Modal */}
      {showAddInvoice && (
        <div className="modal-overlay">
          <motion.div 
            className="modal-box"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="modal-header">
              <h3>Create New Client Invoice</h3>
              <button className="close-btn" onClick={() => setShowAddInvoice(false)}>×</button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const target = e.target as HTMLFormElement;
              const customer = (target.elements.namedItem('invCompany') as HTMLInputElement).value;
              const amount = parseInt((target.elements.namedItem('invAmount') as HTMLInputElement).value);
              handleAddInvoiceSubmit(customer, amount);
            }}>
              <div className="modal-body">
                <div className="auth-input-group">
                  <label className="auth-label">Client Company Name</label>
                  <input type="text" id="invCompany" className="auth-input" required placeholder="e.g. TechNova" />
                </div>
                <div className="auth-input-group">
                  <label className="auth-label">Invoice Total Amount (₹)</label>
                  <input type="number" id="invAmount" className="auth-input" required placeholder="e.g. 15000" />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddInvoice(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Invoice</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* 3. Add Product Modal */}
      {showAddProduct && (
        <div className="modal-overlay">
          <motion.div 
            className="modal-box"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="modal-header">
              <h3>Add Product / Service Item</h3>
              <button className="close-btn" onClick={() => setShowAddProduct(false)}>×</button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const target = e.target as HTMLFormElement;
              const name = (target.elements.namedItem('prodName') as HTMLInputElement).value;
              const price = parseInt((target.elements.namedItem('prodPrice') as HTMLInputElement).value);
              handleAddProductSubmit(name, price);
            }}>
              <div className="modal-body">
                <div className="auth-input-group">
                  <label className="auth-label">Product/Service Name</label>
                  <input type="text" id="prodName" className="auth-input" required placeholder="e.g. AI Automation Engine" />
                </div>
                <div className="auth-input-group">
                  <label className="auth-label">Base Rate / Price (₹)</label>
                  <input type="number" id="prodPrice" className="auth-input" required placeholder="e.g. 45000" />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddProduct(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Product</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
