import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Settings() {
  const [username, setUsername] = useState("Sunil Prajapat");
  const [emailNotif, setEmailNotif] = useState(true);
  const [inventoryAlert, setInventoryAlert] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Custom Inline Styles for that "Premium" Look
  const inputStyle = {
    padding: '12px 15px',
    borderRadius: '10px',
    border: '1px solid #e0e0e0',
    backgroundColor: '#f9f9f9',
    fontSize: '15px',
    transition: 'all 0.3s ease',
    width: '100%'
  };

  const cardStyle = {
    maxWidth: "700px",
    margin: "40px auto",
    background: "#ffffff",
    padding: "40px",
    borderRadius: "24px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    border: "none"
  };

  return (
    <div>
      
      <div style={cardStyle}>
        <div className="mb-5 text-center">
          <h2 style={{ fontWeight: '800', color: '#1b2559', letterSpacing: '-0.5px' }}>Settings</h2>
          <p style={{ color: '#a3aed0', fontWeight: '500' }}>Manage your profile and system preferences</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>
          
          {/* SECTION: Account */}
          <div className="mb-5">
            <h6 style={{ color: '#1b2559', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
               User Profile
            </h6>
            
            <div className="row g-4">
              <div className="col-md-6">
                <label className="small fw-bold mb-2 text-secondary">DISPLAY NAME</label>
                <input
                  type="text"
                  style={inputStyle}
                  className="form-control-custom"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="small fw-bold mb-2 text-secondary">LANGUAGE</label>
                <select style={inputStyle} className="form-select border-0 shadow-none">
                  <option>English (US)</option>
                  <option>Hindi (IN)</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION: Preferences */}
          <div className="mb-5">
            <h6 style={{ color: '#1b2559', fontWeight: '700', marginBottom: '20px' }}>System Preferences</h6>
            
            <div className="d-grid gap-3">
              {/* Dark Mode */}
              <div className="d-flex justify-content-between align-items-center p-3 rounded-4" style={{ backgroundColor: '#f7f9ff' }}>
                <div>
                  <div style={{ fontWeight: '700', color: '#1b2559' }}>Dark Mode</div>
                  <small className="text-muted">Adjust the interface for night use.</small>
                </div>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    style={{ width: '45px', height: '22px', cursor: 'pointer' }}
                    checked={darkMode}
                    onChange={() => setDarkMode(!darkMode)}
                  />
                </div>
              </div>

              {/* Notifications */}
              <div className="d-flex justify-content-between align-items-center p-3 rounded-4" style={{ backgroundColor: '#f7f9ff' }}>
                <div>
                  <div style={{ fontWeight: '700', color: '#1b2559' }}>Push Notifications</div>
                  <small className="text-muted">Get real-time alerts on desktop.</small>
                </div>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    style={{ width: '45px', height: '22px', cursor: 'pointer' }}
                    checked={emailNotif}
                    onChange={() => setEmailNotif(!emailNotif)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="d-flex gap-3 pt-3">
            <button type="button" className="btn w-100 py-3 rounded-4 fw-bold" style={{ backgroundColor: '#f4f7fe', color: '#1b2559', border: 'none' }}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary w-100 py-3 rounded-4 fw-bold shadow-primary" style={{ backgroundColor: '#4318FF', border: 'none' }}>
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}