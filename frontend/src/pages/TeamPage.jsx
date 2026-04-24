import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Mail, Calendar, Shield } from 'lucide-react';

const TeamPage = () => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const { data } = await api.get('/orgs');
        setMembers(data);
      } catch (err) {
        console.error('Failed to fetch members:', err);
      }
    };
    fetchMembers();
  }, []);

  return (
    <div style={{ padding: '3rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Team Directory</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your organization's members and roles</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {members.map(member => (
          <div key={member._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ 
              width: '56px', 
              height: '56px', 
              borderRadius: '1rem', 
              background: '#f1f5f9', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              color: 'var(--primary)',
              fontWeight: 'bold',
              fontSize: '1.25rem'
            }}>
              {member.email[0].toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{member.email.split('@')[0]}</span>
                {member.role === 'admin' && <Shield size={14} style={{ color: 'var(--primary)' }} title="Admin" />}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                <Mail size={14} /> {member.email}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                <Calendar size={14} /> Joined {new Date(member.createdAt).toLocaleDateString()}
              </div>
            </div>
            <span className="badge" style={{ background: member.role === 'admin' ? '#eef2ff' : '#f8fafc', color: member.role === 'admin' ? 'var(--primary)' : 'var(--text-muted)' }}>
              {member.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamPage;
