import React, { useState } from 'react';
import './App.css';
import { DashboardView, CanteensView, AnalyticsView } from './Components';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeView, setActiveView] = useState('dashboard'); // dashboard, canteens, analytics

  // --- LOGIN PAGE ---
  if (!isLoggedIn) {
    return (
      <div className="page page-center active">
        <div className="login-card glass-panel">
          
          <h1 className="login-title">Log in</h1>

          {/* GOOGLE BUTTON WITH LOGO */}
          <button className="btn-social-google" onClick={() => setIsLoggedIn(true)}>
            <img 
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" 
              alt="Google" 
            />
            <span>Sign in with Google</span>
          </button>

          <div className="login-divider">
            <span>or</span>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <label className="login-label">
              Email address
              <input type="email" placeholder="e.g. admin@noq.com" required />
            </label>

            <label className="login-label">
              Password
              <input type="password" placeholder="••••••••" required />
            </label>

            <div className="login-actions">
              <a href="#forgot" className="link-forgot">Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-primary-full">
              Log in
            </button>
          </form>

          {/* Sign Up option removed as requested */}

        </div>
      </div>
    );
  }

  // --- MAIN APP ---
  return (
    <div className="page active">
      {/* HEADER */}
      <header className="main-header">
        <div className="header-left">
          <span className="header-logo">NoQ-EATS</span>
          <span className="header-tag">&nbsp;Control&nbsp;Tower</span>
        </div>
        <div className="header-right">
          <span className="header-email">admin@noq.com</span>
          <button 
            className="btn btn-outline"
            onClick={() => setIsLoggedIn(false)}
          >
            LOG OUT
          </button>
        </div>
      </header>

      <div className="main-layout">
        {/* SIDE NAV */}
        <nav className="side-nav">
          <div className="nav-section">
            <button 
              className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`} 
              onClick={() => setActiveView('dashboard')}
            >
              Dashboard
            </button>
            <button 
              className={`nav-item ${activeView === 'canteens' ? 'active' : ''}`} 
              onClick={() => setActiveView('canteens')}
            >
              Canteens
            </button>
            <button 
              className={`nav-item ${activeView === 'analytics' ? 'active' : ''}`} 
              onClick={() => setActiveView('analytics')}
            >
              Analytics
            </button>
          </div>
        </nav>

        {/* MAIN CONTENT AREA */}
        <main className="main-content">
          {activeView === 'dashboard' && <DashboardView changeView={setActiveView} />}
          {activeView === 'canteens' && <CanteensView />}
          {activeView === 'analytics' && <AnalyticsView />}
        </main>
      </div>

      {/* TOAST PLACEHOLDER */}
      <div id="toast" className="toast"></div>
    </div>
  );
}

export default App;