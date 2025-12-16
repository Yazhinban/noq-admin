import React, { useState } from 'react';

// --- DASHBOARD VIEW ---
export const DashboardView = ({ changeView }) => {
  return (
    <section className="view active">
      <h2 className="view-title">Platform Overview</h2>

      <div className="stat-grid">
        <div className="stat-card glass-panel">
          <p>ORDERS TODAY</p>
          <h3>124</h3>
        </div>
        <div className="stat-card glass-panel">
          <p>ACTIVE ORDERS</p>
          <h3>12</h3>
        </div>
        <div className="stat-card glass-panel">
          <p>TOTAL USERS</p>
          <h3>4,200</h3>
        </div>
        <div className="stat-card glass-panel">
          <p>TOTAL CANTEENS</p>
          <h3>8</h3>
        </div>
        <div className="stat-card glass-panel">
          <p>DATE</p>
          <h3>{new Date().toLocaleDateString()}</h3>
        </div>
      </div>

      <div className="section-row">
        <div className="section-card glass-panel">
          <h3>Quick Links</h3>
          <div className="quick-links">
            <button className="btn btn-sm" onClick={() => changeView('canteens')}>
              Manage Canteens
            </button>
            <a href="https://dashboard.razorpay.com/" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">
              Cashflow (Razorpay)
            </a>
            <a href="https://forms.google.com" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">
              Feedbacks
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- CANTEENS VIEW ---
export const CanteensView = () => {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const canteens = [
    { id: 1, name: "Main Canteen", location: "Block A", status: "open" },
    { id: 2, name: "Coffee House", location: "Library", status: "paused" }
  ];

  if (isEditorOpen) {
    return (
      <section className="view active">
        <div className="view-header">
          <button className="btn btn-outline" onClick={() => setIsEditorOpen(false)}>
            ← Back
          </button>
          <h2 className="view-title">New Canteen</h2>
          <button className="btn btn-danger btn-sm hidden">Delete Canteen</button>
        </div>

        <div className="two-column">
          <div className="panel glass-panel">
            <h3>Canteen Details</h3>
            <label className="form-label">
              Name
              <input type="text" />
            </label>
            <label className="form-label">
              Image URL
              <input type="url" />
            </label>
            <label className="form-label">
              Location (display to students)
              <input type="text" />
            </label>

            <div className="form-row">
              <label className="toggle-label">
                <input type="checkbox" />
                <span className="toggle-slider"></span>
                <span>Featured in FT. (max 5)</span>
              </label>
            </div>
            <div className="form-row">
              <label className="toggle-label">
                <input type="checkbox" />
                <span className="toggle-slider"></span>
                <span>Open (visible to students)</span>
              </label>
            </div>
            <div className="form-row">
              <label className="toggle-label">
                <input type="checkbox" />
                <span className="toggle-slider"></span>
                <span>Accepting new orders</span>
              </label>
            </div>

            <div className="button-row">
              <button className="btn btn-gold">Save Canteen</button>
              <button className="btn btn-outline">Owner Emails</button>
              <button className="btn btn-outline">Payment Settings</button>
            </div>
          </div>

          <div className="panel glass-panel">
            <div className="panel-header">
              <h3>Dishes</h3>
              <button className="btn btn-sm btn-gold">+ Add Dish</button>
            </div>
            <div className="dish-list">
              <div style={{ padding: '1rem', color: '#888', fontSize: '0.9rem' }}>No dishes added yet.</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="view active">
      <div className="view-header">
        <h2 className="view-title">Canteen Controls</h2>
        <button className="btn btn-gold" onClick={() => setIsEditorOpen(true)}>
          + Add Canteen
        </button>
      </div>
      <div className="card-grid">
        {canteens.map((canteen) => (
          <div key={canteen.id} className="canteen-card" onClick={() => setIsEditorOpen(true)}>
            <div className="canteen-img-wrap">
              <div style={{width:'100%', height:'100%', background:'#333'}}></div>
              <span className={`canteen-badge ${canteen.status}`}>{canteen.status}</span>
            </div>
            <div className="canteen-card-body">
              <div className="canteen-name">{canteen.name}</div>
              <div className="canteen-location">{canteen.location}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- ANALYTICS VIEW ---
export const AnalyticsView = () => {
  return (
    <section className="view active">
      <div className="view-header">
        <h2 className="view-title">Analytics & Transactions</h2>
      </div>

      <div className="analytics-controls glass-panel">
        <div className="analytics-inputs">
            <div className="control-item">
                <label>Canteen</label>
                <select>
                    <option>All Canteens</option>
                </select>
            </div>
            <div className="control-item">
                <label>Range</label>
                <select defaultValue="today">
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                </select>
            </div>
        </div>
        
        <div className="analytics-actions">
          <button className="btn btn-outline btn-sm">Refresh</button>
          <button className="btn btn-danger btn-sm">Delete Data in Range</button>
        </div>
      </div>

      {/* Added 'analytics-card' class for specific styling */}
      <div className="analytics-summary-grid">
        <div className="stat-card analytics-card glass-panel">
          <p>ORDERS</p>
          <h3>0</h3>
        </div>
        <div className="stat-card analytics-card glass-panel">
          <p>REVENUE (ITEMS)</p>
          <h3>₹0</h3>
        </div>
        <div className="stat-card analytics-card glass-panel">
          <p>AVG VALUE</p>
          <h3>₹0</h3>
        </div>
        <div className="stat-card analytics-card glass-panel">
          <p>TOP DISHES</p>
          <h3 className="summary-top-dishes">--</h3>
        </div>
      </div>

      <div className="transactions-panel glass-panel">
        <div className="transactions-header">
          <h3>Transactions</h3>
          <p className="transactions-meta">Select a canteen and range to see orders.</p>
        </div>

        <div className="transactions-table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Order</th>
                <th>User</th>
                <th>Items</th>
                <th>Total (₹)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', fontSize: '0.85rem', color: '#888' }}>
                  No data loaded.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};