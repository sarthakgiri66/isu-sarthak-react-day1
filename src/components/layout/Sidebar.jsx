import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3, FileText, Settings, Rocket } from 'lucide-react';

export default function Sidebar() {
  const activeStyle = { backgroundColor: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-main)' };
  
  return (
    <aside className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>
        <Rocket size={24} />
        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>AppSys</h3>
      </div>
      
      <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Menu</h3>
      
      <NavLink to="/" className="sidebar-item" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <LayoutDashboard size={18} />
          <span>Overview</span>
        </div>
      </NavLink>
      
      <div className="sidebar-item">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Users size={18} />
          <span>Users</span>
        </div>
      </div>
      
      <div className="sidebar-item">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <BarChart3 size={18} />
          <span>Analytics</span>
        </div>
      </div>
      
      <div className="sidebar-item">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <FileText size={18} />
          <span>Reports</span>
        </div>
      </div>

      <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginTop: 'auto' }}>System</h3>
      
      <NavLink to="/settings" className="sidebar-item" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Settings size={18} />
          <span>Settings</span>
        </div>
      </NavLink>
    </aside>
  );
}
