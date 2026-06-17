import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Mail, 
  Lock, 
  User, 
  Building, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Globe, 
  ChevronDown, 
  ShieldCheck, 
  Sparkles, 
  BarChart3, 
  Bot, 
  ShieldAlert,
  ArrowLeft,
  Upload,
  FileText,
  CheckCircle2,
  Loader2,
  Trash2,
  FileCheck2,
  Building2
} from 'lucide-react';
import './Auth.css';

interface AuthProps {
  initialMode: 'login' | 'signup';
  onClose: () => void;
}

const Auth = ({ initialMode, onClose }: AuthProps) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'kyc' | 'kyc_success'>(initialMode);
  
  // Auth states
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);

  // KYC States
  const [kycStep, setKycStep] = useState<1 | 2 | 3>(1);
  const [legalName, setLegalName] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [industry, setIndustry] = useState('Technology');
  const [entityType, setEntityType] = useState('Corporation');
  const [repName, setRepName] = useState('');
  const [repDesignation, setRepDesignation] = useState('CEO/Founder');
  
  // Mock Upload states
  const [uploadProgress, setUploadProgress] = useState<{[key: string]: number}>({});
  const [uploadedFiles, setUploadedFiles] = useState<{[key: string]: string}>({});
  const [submittingKyc, setSubmittingKyc] = useState(false);
  const [submittingStatus, setSubmittingStatus] = useState('');

  // Default values for KYC based on signup fields
  useEffect(() => {
    if (mode === 'kyc') {
      if (company && !legalName) setLegalName(company);
      if (name && !repName) setRepName(name);
    }
  }, [mode, company, name, legalName, repName]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup') {
      // Transition to KYC state instead of closing
      setMode('kyc');
    } else {
      // Login flow
      alert(`Logging in with ${email}`);
      onClose();
    }
  };

  const handleMockUpload = (key: string) => {
    setUploadProgress(prev => ({ ...prev, [key]: 10 }));
    let prog = 10;
    const interval = setInterval(() => {
      prog += 30;
      if (prog >= 100) {
        clearInterval(interval);
        setUploadProgress(prev => ({ ...prev, [key]: 100 }));
        const mockNames: {[key: string]: string} = {
          incorp: 'certificate_of_incorporation.pdf',
          tax: 'tax_registration_document.pdf',
          address: 'utility_bill_address_proof.png',
          repId: 'national_id_or_passport.jpg'
        };
        setUploadedFiles(prev => ({ ...prev, [key]: mockNames[key] }));
      } else {
        setUploadProgress(prev => ({ ...prev, [key]: prog }));
      }
    }, 120);
  };

  const handleDeleteFile = (key: string) => {
    setUploadedFiles(prev => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
    setUploadProgress(prev => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const handleKycSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if required files are uploaded in step 2
    if (!uploadedFiles.incorp || !uploadedFiles.tax || !uploadedFiles.address) {
      alert('Please upload all required business documents in Step 2.');
      setKycStep(2);
      return;
    }
    
    // Check if representative file is uploaded in step 3
    if (!uploadedFiles.repId) {
      alert('Please upload Representative ID Proof in Step 3.');
      setKycStep(3);
      return;
    }

    setSubmittingKyc(true);
    setSubmittingStatus('Encrypting documents using AES-256...');
    
    setTimeout(() => {
      setSubmittingStatus('Uploading files to secure registry...');
      setTimeout(() => {
        setSubmittingStatus('Running automated registry search verification...');
        setTimeout(() => {
          setSubmittingKyc(false);
          setMode('kyc_success');
        }, 1200);
      }, 1000);
    }, 1000);
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
  };

  return (
    <motion.div 
      className="auth-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="auth-container">
        {/* LEFT PANE (Dark Purple / KYC Progress tracker) */}
        <div className="auth-left">
          <div className="auth-left-orb" />

          {/* Logo */}
          <div className="auth-logo">
            <div className="auth-logo-icon">
              <Sparkles size={20} />
            </div>
            <div className="auth-logo-text">
              <span className="auth-logo-name">AI-BOS J</span>
              <span className="auth-logo-sub">AI Business Operating System</span>
            </div>
          </div>

          {/* Conditional Left Sidebar UI */}
          {mode === 'kyc' ? (
            /* KYC SIDEBAR PROGRESS */
            <div className="kyc-sidebar">
              <div className="kyc-sidebar-header">
                <h3>KYC VERIFICATION</h3>
                <p>Verify your company to activate your dashboard.</p>
              </div>

              <div className="kyc-steps-tracker">
                <div className={`kyc-tracker-step ${kycStep === 1 ? 'active' : kycStep > 1 ? 'completed' : ''}`}>
                  <div className="kyc-step-num">
                    {kycStep > 1 ? <CheckCircle2 size={16} /> : '1'}
                  </div>
                  <div className="kyc-step-info">
                    <h4>Company Profile</h4>
                    <p>Legal identity and registration</p>
                  </div>
                </div>

                <div className={`kyc-tracker-step ${kycStep === 2 ? 'active' : kycStep > 2 ? 'completed' : ''}`}>
                  <div className="kyc-step-num">
                    {kycStep > 2 ? <CheckCircle2 size={16} /> : '2'}
                  </div>
                  <div className="kyc-step-info">
                    <h4>Document Evidence</h4>
                    <p>Upload registration certificate & tax IDs</p>
                  </div>
                </div>

                <div className={`kyc-tracker-step ${kycStep === 3 ? 'active' : ''}`}>
                  <div className="kyc-step-num">3</div>
                  <div className="kyc-step-info">
                    <h4>Beneficial Owner</h4>
                    <p>UBO details & identification proof</p>
                  </div>
                </div>
              </div>

              {/* Compliance checklist */}
              <div className="kyc-security-checks">
                <h5>Security & Compliance Standards</h5>
                <ul>
                  <li>
                    <ShieldCheck size={14} className="green-icon" />
                    <span>ISO/IEC 27001 Certified Vaults</span>
                  </li>
                  <li>
                    <ShieldCheck size={14} className="green-icon" />
                    <span>SOC 2 Type II Audited Storage</span>
                  </li>
                  <li>
                    <ShieldCheck size={14} className="green-icon" />
                    <span>AES-256 Bit Encryption at Rest</span>
                  </li>
                </ul>
              </div>

              <div className="kyc-help-box">
                <p>Questions? Contact compliance support at <strong>verification@aibosj.com</strong></p>
              </div>
            </div>
          ) : mode === 'kyc_success' ? (
            /* KYC SUCCESS LEFT SIDEBAR */
            <div className="kyc-sidebar success-state">
              <div className="kyc-success-hero">
                <div className="kyc-success-medal">✨</div>
                <h3>Almost There!</h3>
                <p>Your business verification profile has been securely compiled and locked.</p>
              </div>
              
              <div className="kyc-success-points">
                <div className="kyc-success-point">
                  <div className="point-icon">📋</div>
                  <div>
                    <h5>Automated Auditing</h5>
                    <p>Validating documents with national company registries.</p>
                  </div>
                </div>
                <div className="kyc-success-point">
                  <div className="point-icon">⌛</div>
                  <div>
                    <h5>5-10 Minute Review</h5>
                    <p>Our audit team finishes review within minutes.</p>
                  </div>
                </div>
              </div>

              <div className="kyc-help-box">
                <p>Support ref: <strong>#KYC-{Math.floor(100000 + Math.random() * 900000)}</strong></p>
              </div>
            </div>
          ) : (
            /* ORIGINAL LOGIN/SIGNUP LEFT BAR */
            <>
              {/* Welcome Text */}
              <div className="auth-welcome-content">
                <h2 className="auth-left-title">
                  {mode === 'login' ? 'Welcome Back!' : 'Start Your Journey'}
                </h2>
                <p className="auth-left-subtitle">
                  Smart Businesses Use AI to Grow Faster.
                </p>
                <p className="auth-left-desc">
                  {mode === 'login' 
                    ? 'Login to access your dashboard and manage your entire business in one place.'
                    : 'Create your account to unlock automated workflows, AI assistance, and real-time CRM.'
                  }
                </p>
              </div>

              {/* Triple Highlight Boxes */}
              <div className="auth-highlights">
                <div className="auth-highlight-card">
                  <div className="auth-highlight-icon purple">
                    <BarChart3 size={16} />
                  </div>
                  <div className="auth-highlight-info">
                    <h4>Real-time Insights</h4>
                    <p>Make data-driven decisions instantly</p>
                  </div>
                </div>

                <div className="auth-highlight-card">
                  <div className="auth-highlight-icon blue">
                    <Bot size={16} />
                  </div>
                  <div className="auth-highlight-info">
                    <h4>AI Assistant</h4>
                    <p>Get intelligent business support</p>
                  </div>
                </div>

                <div className="auth-highlight-card">
                  <div className="auth-highlight-icon green">
                    <ShieldCheck size={16} />
                  </div>
                  <div className="auth-highlight-info">
                    <h4>Enterprise Security</h4>
                    <p>Your data is safe and encrypted</p>
                  </div>
                </div>
              </div>

              {/* Miniature Dark Dashboard Mockup */}
              <div className="auth-db-mockup">
                <div className="auth-db-sidebar">
                  <div className="auth-db-dot active" />
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="auth-db-dot" />
                  ))}
                </div>
                <div className="auth-db-content">
                  {/* Stat Row */}
                  <div className="auth-db-stats">
                    <div className="auth-db-stat">
                      <span className="auth-db-stat-lbl">Revenue</span>
                      <span className="auth-db-stat-val">₹24,75,000</span>
                      <span className="auth-db-stat-chg up">↑ 12.5%</span>
                    </div>
                    <div className="auth-db-stat">
                      <span className="auth-db-stat-lbl">Customers</span>
                      <span className="auth-db-stat-val">1,248</span>
                      <span className="auth-db-stat-chg up">↑ 8.2%</span>
                    </div>
                    <div className="auth-db-stat">
                      <span className="auth-db-stat-lbl">Orders</span>
                      <span className="auth-db-stat-val">3,875</span>
                      <span className="auth-db-stat-chg up">↑ 3.1%</span>
                    </div>
                  </div>
                  
                  {/* Simple Chart */}
                  <div className="auth-db-chart">
                    <div className="auth-db-chart-header">
                      <span>Revenue Overview</span>
                      <span className="auth-db-chart-legend"><span className="dot" /> Profit</span>
                    </div>
                    <div className="auth-db-chart-graph">
                      <svg viewBox="0 0 180 50" className="auth-db-svg">
                        <path d="M 0 45 L 20 30 L 40 38 L 60 15 L 80 28 L 100 8 L 120 25 L 140 18 L 160 5 L 180 12" fill="none" stroke="#7c3aed" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>

                  {/* Floating Insight Box */}
                  <div className="auth-db-insight">
                    <div className="auth-db-insight-icon">⚡</div>
                    <div className="auth-db-insight-text">
                      <h5>AI Insights</h5>
                      <p>Sales increased by 18% this month</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="auth-testimonial">
                <p className="auth-testimonial-quote">
                  "AI-BOS J has transformed the way we manage our business. The automated reporting and AI help alone save us 20 hours a week."
                </p>
                <div className="auth-testimonial-author">
                  <div className="auth-testimonial-avatar">RS</div>
                  <div className="auth-testimonial-meta">
                    <h5>Rohit Sharma</h5>
                    <p>CEO at TechNova</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* RIGHT PANE (Form & Illustrations) */}
        <div className="auth-right">
          {/* Header Back & Lang Buttons */}
          <div className="auth-right-top">
            <button className="auth-back-btn" onClick={() => {
              if (mode === 'kyc') {
                if (kycStep > 1) {
                  setKycStep((kycStep - 1) as 1 | 2 | 3);
                } else {
                  setMode('signup');
                }
              } else {
                onClose();
              }
            }}>
              <ArrowLeft size={16} />
              <span>{mode === 'kyc' && kycStep > 1 ? `Back to Step ${kycStep - 1}` : 'Back to Home'}</span>
            </button>
            <div className="auth-lang-picker" onClick={() => setLangDropdown(!langDropdown)}>
              <Globe size={14} />
              <span>English</span>
              <ChevronDown size={12} />
              
              {langDropdown && (
                <div className="auth-lang-dropdown">
                  <div className="auth-lang-option active">English</div>
                  <div className="auth-lang-option">Español</div>
                  <div className="auth-lang-option">Français</div>
                  <div className="auth-lang-option">Deutsch</div>
                </div>
              )}
            </div>
          </div>

          <div className="auth-form-wrapper">
            <AnimatePresence mode="wait">
              {/* ==========================================================
                 1. KYC VERIFICATION FLOW
                 ========================================================== */}
              {mode === 'kyc' && (
                <motion.div
                  key="kyc-panel"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="kyc-form-container"
                >
                  <div className="auth-form-header">
                    <span className="kyc-step-badge">STEP {kycStep} OF 3</span>
                    <h1 className="auth-form-title">Company Verification</h1>
                    <p className="auth-form-subtitle">
                      {kycStep === 1 && 'Confirm your business registration profile details.'}
                      {kycStep === 2 && 'Upload scan copy/documents of your business evidence.'}
                      {kycStep === 3 && 'Specify UBO (Ultimate Beneficial Owner) and sign ID proof.'}
                    </p>
                  </div>

                  {submittingKyc ? (
                    /* KYC MOCK SUBMISSION LOADING STATE */
                    <div className="kyc-loading-state">
                      <Loader2 size={42} className="kyc-spin-loader" />
                      <h4>Submitting Profile Documents</h4>
                      <p>{submittingStatus}</p>
                    </div>
                  ) : (
                    /* WIZARD FORMS */
                    <form onSubmit={kycStep === 3 ? handleKycSubmit : (e) => { e.preventDefault(); setKycStep((kycStep + 1) as 1 | 2 | 3); }} className="auth-form">
                      {/* STEP 1: BUSINESS PROFILE */}
                      {kycStep === 1 && (
                        <>
                          <div className="auth-input-group">
                            <label className="auth-label">Legal Business Name</label>
                            <div className="auth-input-wrapper">
                              <Building2 size={16} className="auth-input-icon" />
                              <input 
                                type="text" 
                                placeholder="Enter legal company name" 
                                value={legalName}
                                onChange={(e) => setLegalName(e.target.value)}
                                required
                                className="auth-input"
                              />
                            </div>
                          </div>

                          <div className="auth-input-group">
                            <label className="auth-label">Business Registration Number (EIN / GSTIN / TIN)</label>
                            <div className="auth-input-wrapper">
                              <FileCheck2 size={16} className="auth-input-icon" />
                              <input 
                                type="text" 
                                placeholder="e.g. GSTIN24AAACT1234F1Z8" 
                                value={regNumber}
                                onChange={(e) => setRegNumber(e.target.value)}
                                required
                                className="auth-input"
                              />
                            </div>
                          </div>

                          <div className="auth-input-grid">
                            <div className="auth-input-group">
                              <label className="auth-label">Entity Type</label>
                              <div className="auth-input-wrapper">
                                <select 
                                  className="auth-input select-style"
                                  value={entityType}
                                  onChange={(e) => setEntityType(e.target.value)}
                                >
                                  <option value="Corporation">Corporation (Inc)</option>
                                  <option value="LLC">Limited Liability Company (LLC)</option>
                                  <option value="Partnership">Partnership</option>
                                  <option value="Sole Proprietorship">Sole Proprietorship</option>
                                  <option value="Non-Profit">Non-Profit</option>
                                </select>
                              </div>
                            </div>

                            <div className="auth-input-group">
                              <label className="auth-label">Business Industry</label>
                              <div className="auth-input-wrapper">
                                <select 
                                  className="auth-input select-style"
                                  value={industry}
                                  onChange={(e) => setIndustry(e.target.value)}
                                >
                                  <option value="Technology">Technology & SaaS</option>
                                  <option value="Finance">Finance & Fintech</option>
                                  <option value="E-commerce">E-commerce & Retail</option>
                                  <option value="Healthcare">Healthcare</option>
                                  <option value="Construction">Construction</option>
                                  <option value="Other">Other Category</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          <button type="submit" className="auth-btn-submit kyc-next">
                            <span>Continue to Step 2</span>
                            <ArrowRight size={16} />
                          </button>
                        </>
                      )}

                      {/* STEP 2: DOCUMENTS UPLOADER */}
                      {kycStep === 2 && (
                        <div className="kyc-uploader-panel">
                          
                          {/* DOC 1: Certificate of Incorporation */}
                          <div className="kyc-upload-row">
                            <div className="kyc-upload-meta">
                              <h5>Certificate of Incorporation *</h5>
                              <p>PDF, PNG or JPG (Max 5MB)</p>
                            </div>
                            {uploadedFiles.incorp ? (
                              <div className="kyc-file-badge">
                                <FileText size={16} className="file-icon" />
                                <span className="file-name">{uploadedFiles.incorp}</span>
                                <button type="button" onClick={() => handleDeleteFile('incorp')} className="file-del">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ) : (
                              <button 
                                type="button" 
                                onClick={() => handleMockUpload('incorp')} 
                                className="kyc-upload-zone"
                              >
                                {uploadProgress.incorp ? (
                                  <div className="upload-progress-bar" style={{ width: `${uploadProgress.incorp}%` }}>
                                    <span>Uploading {uploadProgress.incorp}%</span>
                                  </div>
                                ) : (
                                  <>
                                    <Upload size={14} />
                                    <span>Upload Document</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          {/* DOC 2: Tax Registration Document */}
                          <div className="kyc-upload-row">
                            <div className="kyc-upload-meta">
                              <h5>GSTIN / Tax Registration Certificate *</h5>
                              <p>GST/EIN/VAT verification document</p>
                            </div>
                            {uploadedFiles.tax ? (
                              <div className="kyc-file-badge">
                                <FileText size={16} className="file-icon" />
                                <span className="file-name">{uploadedFiles.tax}</span>
                                <button type="button" onClick={() => handleDeleteFile('tax')} className="file-del">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ) : (
                              <button 
                                type="button" 
                                onClick={() => handleMockUpload('tax')} 
                                className="kyc-upload-zone"
                              >
                                {uploadProgress.tax ? (
                                  <div className="upload-progress-bar" style={{ width: `${uploadProgress.tax}%` }}>
                                    <span>Uploading {uploadProgress.tax}%</span>
                                  </div>
                                ) : (
                                  <>
                                    <Upload size={14} />
                                    <span>Upload Document</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          {/* DOC 3: Proof of Business Address */}
                          <div className="kyc-upload-row">
                            <div className="kyc-upload-meta">
                              <h5>Proof of Business Address *</h5>
                              <p>Utility bill, bank letter or lease statement</p>
                            </div>
                            {uploadedFiles.address ? (
                              <div className="kyc-file-badge">
                                <FileText size={16} className="file-icon" />
                                <span className="file-name">{uploadedFiles.address}</span>
                                <button type="button" onClick={() => handleDeleteFile('address')} className="file-del">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ) : (
                              <button 
                                type="button" 
                                onClick={() => handleMockUpload('address')} 
                                className="kyc-upload-zone"
                              >
                                {uploadProgress.address ? (
                                  <div className="upload-progress-bar" style={{ width: `${uploadProgress.address}%` }}>
                                    <span>Uploading {uploadProgress.address}%</span>
                                  </div>
                                ) : (
                                  <>
                                    <Upload size={14} />
                                    <span>Upload Document</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          <button type="submit" className="auth-btn-submit kyc-next">
                            <span>Continue to Step 3</span>
                            <ArrowRight size={16} />
                          </button>
                        </div>
                      )}

                      {/* STEP 3: REPRESENTATIVE DETAILS */}
                      {kycStep === 3 && (
                        <>
                          <div className="auth-input-group">
                            <label className="auth-label">Authorized Representative Full Name</label>
                            <div className="auth-input-wrapper">
                              <User size={16} className="auth-input-icon" />
                              <input 
                                type="text" 
                                placeholder="Enter full name" 
                                value={repName}
                                onChange={(e) => setRepName(e.target.value)}
                                required
                                className="auth-input"
                              />
                            </div>
                          </div>

                          <div className="auth-input-group">
                            <label className="auth-label">Corporate Role / Designation</label>
                            <div className="auth-input-wrapper">
                              <select 
                                className="auth-input select-style"
                                value={repDesignation}
                                onChange={(e) => setRepDesignation(e.target.value)}
                              >
                                <option value="CEO/Founder">CEO / Co-Founder</option>
                                <option value="Director">Managing Director</option>
                                <option value="CFO">Chief Financial Officer (CFO)</option>
                                <option value="Legal Representative">Authorized Agent / Legal Rep</option>
                                <option value="Other">Other Corporate Executive</option>
                              </select>
                            </div>
                          </div>

                          {/* UBO Identity upload */}
                          <div className="kyc-upload-row ubo-id">
                            <div className="kyc-upload-meta">
                              <h5>Representative ID Card or Passport *</h5>
                              <p>Submit scan copy of Passport, Driver License or National ID</p>
                            </div>
                            {uploadedFiles.repId ? (
                              <div className="kyc-file-badge">
                                <FileText size={16} className="file-icon" />
                                <span className="file-name">{uploadedFiles.repId}</span>
                                <button type="button" onClick={() => handleDeleteFile('repId')} className="file-del">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ) : (
                              <button 
                                type="button" 
                                onClick={() => handleMockUpload('repId')} 
                                className="kyc-upload-zone"
                              >
                                {uploadProgress.repId ? (
                                  <div className="upload-progress-bar" style={{ width: `${uploadProgress.repId}%` }}>
                                    <span>Uploading {uploadProgress.repId}%</span>
                                  </div>
                                ) : (
                                  <>
                                    <Upload size={14} />
                                    <span>Upload ID Document</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          <button type="submit" className="auth-btn-submit kyc-submit">
                            <span>Submit Verification Profile</span>
                            <ArrowRight size={16} />
                          </button>
                        </>
                      )}
                    </form>
                  )}
                </motion.div>
              )}

              {/* ==========================================================
                 2. KYC SUCCESS SUBMITTED VIEW
                 ========================================================== */}
              {mode === 'kyc_success' && (
                <motion.div
                  key="kyc-success-panel"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="kyc-success-container"
                >
                  <div className="kyc-success-checkmark">
                    <CheckCircle2 size={64} className="checkmark-icon" />
                  </div>
                  <h2>KYC Documents Submitted</h2>
                  <p className="kyc-success-sub">Verification is currently in progress.</p>
                  
                  <div className="kyc-success-details-card">
                    <div className="kyc-success-detail">
                      <strong>Legal Name:</strong>
                      <span>{legalName || 'Registered Corp'}</span>
                    </div>
                    <div className="kyc-success-detail">
                      <strong>Registry ID:</strong>
                      <span>{regNumber || 'GSTIN24AAACT1234F1Z8'}</span>
                    </div>
                    <div className="kyc-success-detail">
                      <strong>Uploaded Files:</strong>
                      <span>3 Verification Sheets + Representative ID</span>
                    </div>
                    <div className="kyc-success-detail">
                      <strong>Audit Timeline:</strong>
                      <span>Normally under 5-10 minutes</span>
                    </div>
                  </div>

                  <p className="kyc-success-notice">
                    We've started auditing your documents. In the meantime, you've been granted read-only developer dashboard access to start exploring the system.
                  </p>

                  <button onClick={onClose} className="auth-btn-submit success-go">
                    <span>Enter Dashboard Preview</span>
                    <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}

              {/* ==========================================================
                 3. STANDARD LOGIN / SIGNUP FORMS
                 ========================================================== */}
              {(mode === 'login' || mode === 'signup') && (
                <motion.div
                  key="auth-panel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="auth-normal-form"
                >
                  <div className="auth-form-header">
                    <h1 className="auth-form-title">
                      {mode === 'login' ? 'Login to Your Account' : 'Create Your Account'}
                    </h1>
                    <p className="auth-form-subtitle">
                      {mode === 'login' 
                        ? 'Welcome back! Please login to continue.'
                        : 'Welcome! Please enter your details to get started.'
                      }
                    </p>
                  </div>

                  <form onSubmit={handleAuthSubmit} className="auth-form">
                    {mode === 'signup' && (
                      <>
                        <div className="auth-input-group">
                          <label className="auth-label">Full Name</label>
                          <div className="auth-input-wrapper">
                            <User size={16} className="auth-input-icon" />
                            <input 
                              type="text" 
                              placeholder="Enter your full name" 
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              required
                              className="auth-input"
                            />
                          </div>
                        </div>

                        <div className="auth-input-group">
                          <label className="auth-label">Company Name</label>
                          <div className="auth-input-wrapper">
                            <Building size={16} className="auth-input-icon" />
                            <input 
                              type="text" 
                              placeholder="Enter company name (optional)" 
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              className="auth-input"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <div className="auth-input-group">
                      <label className="auth-label">Email Address</label>
                      <div className="auth-input-wrapper">
                        <Mail size={16} className="auth-input-icon" />
                        <input 
                          type="email" 
                          placeholder="Enter your email" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="auth-input"
                        />
                      </div>
                    </div>

                    <div className="auth-input-group">
                      <label className="auth-label">Password</label>
                      <div className="auth-input-wrapper">
                        <Lock size={16} className="auth-input-icon" />
                        <input 
                          type={showPassword ? 'text' : 'password'} 
                          placeholder="Enter your password" 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="auth-input"
                        />
                        <button 
                          type="button" 
                          className="auth-toggle-pwd"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    {/* Extra row: Remember me / Forgot Password or Terms */}
                    <div className="auth-extra-row">
                      {mode === 'login' ? (
                        <>
                          <label className="auth-checkbox-label">
                            <input 
                              type="checkbox" 
                              checked={rememberMe}
                              onChange={(e) => setRememberMe(e.target.checked)}
                              className="auth-checkbox"
                            />
                            <span>Remember me</span>
                          </label>
                          <a href="#forgot" className="auth-forgot-link">Forgot Password?</a>
                        </>
                      ) : (
                        <label className="auth-checkbox-label">
                          <input 
                            type="checkbox" 
                            checked={agreeTerms}
                            onChange={(e) => setAgreeTerms(e.target.checked)}
                            required
                            className="auth-checkbox"
                          />
                          <span>I agree to the <a href="#terms">Terms</a> & <a href="#privacy">Privacy</a></span>
                        </label>
                      )}
                    </div>

                    {/* Action Button */}
                    <button type="submit" className="auth-btn-submit">
                      <span>{mode === 'login' ? 'Login' : 'Sign Up'}</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>

                  {/* Separator */}
                  <div className="auth-separator">
                    <span>or continue with</span>
                  </div>

                  {/* SSO Logins */}
                  <div className="auth-sso-buttons">
                    <button type="button" className="auth-sso-btn">
                      <svg className="auth-sso-logo" viewBox="0 0 24 24" width="16" height="16">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-.14 3.09-1 4.14v3.44h6.5c3.8-3.5 6-8.66 6-9.43z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-6.5-3.44c-1.8.84-3.86 1.34-5.96 1.34-4.57 0-8.45-3.08-9.83-7.23H1.17v3.5C4 21.08 7.76 24 12 24z"/>
                        <path fill="#FBBC05" d="M2.17 11.76a14.28 14.28 0 0 1 0-4.52V3.74H1.17a23.94 23.94 0 0 0 0 16.5l6.5-3.5a14.19 14.19 0 0 1-5.5-5z"/>
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.96 1.19 15.24 0 12 0 7.76 0 4 2.92 1.17 6.24l6.5 3.5c1.38-4.15 5.26-7.24 9.83-7.24z"/>
                      </svg>
                      <span>Continue with Google</span>
                    </button>

                    <button type="button" className="auth-sso-btn">
                      <svg className="auth-sso-logo" viewBox="0 0 23 23" width="16" height="16">
                        <rect x="0" y="0" width="11" height="11" fill="#F25022"/>
                        <rect x="12" y="0" width="11" height="11" fill="#7FBA00"/>
                        <rect x="0" y="12" width="11" height="11" fill="#00A4EF"/>
                        <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
                      </svg>
                      <span>Continue with Microsoft</span>
                    </button>
                  </div>

                  {/* Toggle login/signup link */}
                  <div className="auth-toggle-link">
                    <span>{mode === 'login' ? "Don't have an account? " : "Already have an account? "}</span>
                    <button type="button" onClick={toggleMode} className="auth-toggle-btn">
                      {mode === 'login' ? 'Sign up now' : 'Log in here'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* BOTTOM COMPLIANCE BAR */}
      <div className="auth-compliance-bar">
        <div className="auth-compliance-item">
          <ShieldCheck size={14} className="auth-comp-icon" />
          <span>Secured with enterprise-grade encryption</span>
        </div>
        <div className="auth-compliance-divider" />
        <div className="auth-compliance-item">
          <ShieldAlert size={14} className="auth-comp-icon" />
          <span>SOC 2 Compliant</span>
        </div>
        <div className="auth-compliance-divider" />
        <div className="auth-compliance-item">
          <Lock size={14} className="auth-comp-icon" />
          <span>GDPR Ready</span>
        </div>
        <div className="auth-compliance-divider" />
        <div className="auth-compliance-item">
          <ShieldCheck size={14} className="auth-comp-icon" />
          <span>99.9% Uptime</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Auth;
