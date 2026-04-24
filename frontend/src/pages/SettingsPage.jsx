import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Building, Lock } from 'lucide-react';

const SettingsPage = () => {
  const { user } = useAuth();

  return (
    <div style={{ padding: '3rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Account Settings</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your profile and organization preferences</p>
      </div>

      <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px' }}>
        <div className="glass-card" style={{ background: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <User style={{ color: 'var(--primary)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Profile Information</h2>
          </div>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Email Address</label>
              <input value={user.email} disabled style={{ background: '#f8fafc', color: 'var(--text-muted)', cursor: 'not-allowed' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Role</label>
              <input value={user.role} disabled style={{ background: '#f8fafc', color: 'var(--text-muted)', cursor: 'not-allowed', textTransform: 'capitalize' }} />
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ background: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <Building style={{ color: 'var(--primary)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Organization</h2>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Organization Name</label>
            <input value={user.organizationName} disabled style={{ background: '#f8fafc', color: 'var(--text-muted)', cursor: 'not-allowed' }} />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Only organization administrators can change the name.</p>
          </div>
        </div>

        <div className="glass-card" style={{ background: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <Lock style={{ color: 'var(--primary)' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Security</h2>
          </div>
          <button className="btn" style={{ border: '1px solid var(--border)', background: 'white' }}>Change Password</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
