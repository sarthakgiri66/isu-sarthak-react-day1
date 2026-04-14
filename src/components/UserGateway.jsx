import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, AlertOctagon, CheckCircle } from 'lucide-react';
import Button from './common/Button';
import { useUser } from '../context/UserContext';

function AdminPanel({ user }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="card" 
      style={{ border: '1px solid var(--primary-color)', position: 'relative', overflow: 'hidden' }}
    >
      <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.1, color: 'var(--primary-color)' }}>
        <ShieldAlert size={150} />
      </div>
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldAlert size={20} />
            Admin Panel System
          </h3>
          <span className="badge admin">Superuser Access</span>
        </div>
        <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
          Welcome Admin <strong style={{ color: 'var(--text-main)' }}>{user.name}</strong>. You have unrestricted access to all system configurations and user management functions. Proceed with caution.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Button>Manage System Config</Button>
          <Button className="btn-secondary" style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'var(--text-main)' }}>
            Audit Logs
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function UserGateway() {
  const { user, scenario, setScenario } = useUser();

  return (
    <div>
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <CheckCircle size={20} color="var(--success-color)" /> User Gateway Simulator
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>Select a condition to see conditional UI rendering</p>
        </div>
        <select 
          className="input-field" 
          value={scenario} 
          onChange={(e) => setScenario(e.target.value)}
          style={{ width: 'auto', padding: '0.5rem 1rem', backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}
        >
          <option value="user">Regular User View</option>
          <option value="admin">Admin Panel View</option>
          <option value="suspended">Suspended View</option>
        </select>
      </div>

      <AnimatePresence mode="wait">
        {user.status === "suspended" ? (
          <motion.div 
            key="suspended"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="warning-box"
          >
            <AlertOctagon size={40} style={{ margin: '0 auto 1rem', opacity: 0.8 }} />
            <h3 style={{ color: 'inherit', marginBottom: '0.5rem' }}>Account Suspended</h3>
            <p>Your account "{user.name}" has been suspended due to unexpected platform activity.</p>
            <Button style={{ marginTop: '1.5rem', backgroundColor: 'var(--danger-color)', width: '100%', maxWidth: '200px' }}>
              Contact Support
            </Button>
          </motion.div>
        ) : user.role === "admin" ? (
          <motion.div key="admin">
            <AdminPanel user={user} />
          </motion.div>
        ) : (
          <motion.div 
            key="user"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="card" 
            style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0 }}>Standard User Platform</h3>
              <span className="badge active">Active License</span>
            </div>
            <p style={{ color: 'var(--text-muted)' }}>Welcome, <strong style={{ color: 'var(--text-main)' }}>{user.name}</strong>. Enjoy your secure browsing experience.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
