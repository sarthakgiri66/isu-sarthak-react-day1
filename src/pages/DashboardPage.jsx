import React from 'react';
import Sidebar from '../components/layout/Sidebar';
import MainContent from '../components/layout/MainContent';
import StatusFooter from '../components/layout/StatusFooter';

export default function DashboardPage() {
  return (
    <div className="dashboard-wrapper">
      <Sidebar />
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '2rem' }}>
        <MainContent />
        <StatusFooter />
      </div>
    </div>
  );
}
