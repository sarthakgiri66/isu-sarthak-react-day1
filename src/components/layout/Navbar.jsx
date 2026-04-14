import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, UserCircle } from 'lucide-react';
import { useUser } from '../../context/UserContext';

export default function Navbar() {
  const { user } = useUser();

  return (
    <nav className="navbar">
      <div className="navbar-brand">AppSys</div>
      <div className="navbar-links" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Link to="/" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Home</Link>
        <Link to="/settings" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Settings</Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem', borderLeft: '1px solid var(--border-color)', paddingLeft: '1.5rem' }}>
          <Bell size={20} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UserCircle size={24} style={{ color: 'var(--primary-color)' }} />
            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{user.name}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
