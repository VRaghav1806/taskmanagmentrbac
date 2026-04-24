import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut,
  CheckSquare
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Tasks', path: '/', icon: CheckSquare },
    { name: 'Team', path: '/team', icon: Users, adminOnly: true },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div style={{ 
      width: '280px', 
      height: '100vh', 
      background: 'white', 
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0,
      top: 0
    }}>
      <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ padding: '0.5rem', background: 'var(--primary)', borderRadius: '0.5rem', color: 'white' }}>
          <LayoutDashboard size={24} />
        </div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)' }}>TaskMaster</h2>
      </div>

      <nav style={{ flex: 1, padding: '0 1rem' }}>
        {navItems.map((item) => {
          if (item.adminOnly && user.role !== 'admin') return null;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.875rem 1.25rem',
                borderRadius: '0.75rem',
                textDecoration: 'none',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                background: isActive ? '#f5f7ff' : 'transparent',
                fontWeight: isActive ? '700' : '500',
                marginBottom: '0.5rem',
                transition: 'all 0.2s ease'
              })}
            >
              <item.icon size={20} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div style={{ padding: '2rem', borderTop: '1px solid var(--border)' }}>
        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: 'var(--text-muted)' }}>
            {user.email[0].toUpperCase()}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: '0.875rem', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.organizationName}</div>
          </div>
        </div>
        <button 
          onClick={logout}
          style={{ 
            width: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            padding: '0.75rem', 
            borderRadius: '0.75rem',
            border: 'none',
            background: '#fee2e2',
            color: 'var(--error)',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
};

export const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, marginLeft: '280px', minHeight: '100vh', background: 'var(--bg)' }}>
        {children}
      </main>
    </div>
  );
};
