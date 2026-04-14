import React from 'react';
import Sidebar from '../components/layout/Sidebar';

export default function SettingsPage() {
  return (
    <div className="dashboard-wrapper">
      <Sidebar />
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '2rem' }}>
        <div className="main-content">
          <h2>Application Settings</h2>
          <p style={{ color: 'var(--text-muted)' }}>Configure your dashboard preferences here.</p>
          <div className="card">
            <h3>Coming Soon</h3>
            <p>Settings panel is under construction.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
