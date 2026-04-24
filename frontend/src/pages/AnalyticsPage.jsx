import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { PieChart, ListChecks, Clock, ShieldCheck } from 'lucide-react';

const AnalyticsPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const { data } = await api.get('/tasks');
      setTasks(data);
    };
    fetchTasks();
  }, []);

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    todo: tasks.filter(t => t.status === 'todo').length,
  };

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div style={{ padding: '3rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Organization Analytics</h1>
        <p style={{ color: 'var(--text-muted)' }}>Real-time performance metrics your team</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {[
          { label: 'Total Tasks', value: stats.total, color: 'var(--primary)', icon: ListChecks, bg: '#eef2ff' },
          { label: 'Completion Rate', value: `${completionRate}%`, color: 'var(--success)', icon: ShieldCheck, bg: '#ecfdf5' },
          { label: 'In Progress', value: stats.inProgress, color: 'var(--warning)', icon: Clock, bg: '#fffbeb' },
          { label: 'Tasks Left', value: stats.todo, color: 'var(--text-muted)', icon: PieChart, bg: '#f1f5f9' }
        ].map((s, i) => (
          <div key={i} className="glass-card" style={{ background: 'white', padding: '1.5rem', border: 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ padding: '0.75rem', borderRadius: '1rem', background: s.bg, color: s.color }}>
                <s.icon size={24} />
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{s.label}</p>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800' }}>{s.value}</h2>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ background: 'white', padding: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '2rem' }}>Task Distribution</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            { label: 'Completed', count: stats.completed, color: 'var(--success)', total: stats.total },
            { label: 'In Progress', count: stats.inProgress, color: 'var(--warning)', total: stats.total },
            { label: 'To Do', count: stats.todo, color: 'var(--text-muted)', total: stats.total }
          ].map((item, i) => {
            const percent = item.total > 0 ? (item.count / item.total) * 100 : 0;
            return (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  <span style={{ fontWeight: '600' }}>{item.label}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{item.count} tasks ({Math.round(percent)}%)</span>
                </div>
                <div style={{ height: '12px', background: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                  <div style={{ width: `${percent}%`, height: '100%', background: item.color, borderRadius: '999px', transition: 'width 0.5s ease' }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
