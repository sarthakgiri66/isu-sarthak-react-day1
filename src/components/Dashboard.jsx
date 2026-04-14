import React, { useState } from 'react';
import Sidebar from './layout/Sidebar';
import MainContent from './layout/MainContent';
import StatusFooter from './layout/StatusFooter';

export default function Dashboard() {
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
