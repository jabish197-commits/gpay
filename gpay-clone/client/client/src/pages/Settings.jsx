import { useState } from "react";
import "./Settings.css";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(true);

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h1>⚙ Settings</h1>
        <p>Manage your account and application preferences</p>
      </div>

      {/* Account */}

      <div className="settings-card">

        <h3>👤 Account</h3>

        <div className="setting-item">
          <span>Edit Profile</span>
          <button>Open</button>
        </div>

        <div className="setting-item">
          <span>Change Password</span>
          <button>Change</button>
        </div>

        <div className="setting-item">
          <span>Linked Bank Accounts</span>
          <button>Manage</button>
        </div>

      </div>

      {/* Security */}

      <div className="settings-card">

        <h3>🔒 Security</h3>

        <div className="setting-item">
          <span>Biometric Authentication</span>

          <label className="switch">
            <input
              type="checkbox"
              checked={biometric}
              onChange={() =>
                setBiometric(!biometric)
              }
            />
            <span className="slider"></span>
          </label>

        </div>

        <div className="setting-item">
          <span>2-Step Verification</span>
          <button>Enable</button>
        </div>

      </div>

      {/* Notifications */}

      <div className="settings-card">

        <h3>🔔 Notifications</h3>

        <div className="setting-item">

          <span>Push Notifications</span>

          <label className="switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />
            <span className="slider"></span>
          </label>

        </div>

      </div>

      {/* Appearance */}

      <div className="settings-card">

        <h3>🎨 Appearance</h3>

        <div className="setting-item">

          <span>Dark Mode</span>

          <label className="switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() =>
                setDarkMode(!darkMode)
              }
            />
            <span className="slider"></span>
          </label>

        </div>

      </div>

      {/* Support */}

      <div className="settings-card">

        <h3>❓ Support</h3>

        <div className="setting-item">
          <span>Privacy Policy</span>
          <button>View</button>
        </div>

        <div className="setting-item">
          <span>Terms & Conditions</span>
          <button>View</button>
        </div>

        <div className="setting-item">
          <span>Contact Support</span>
          <button>Open</button>
        </div>

      </div>

      {/* App */}

      <div className="settings-card">

        <h3>📱 App Info</h3>

        <div className="app-version">
          Version 1.0.0
        </div>

      </div>

    </div>
  );
}

export default Settings;