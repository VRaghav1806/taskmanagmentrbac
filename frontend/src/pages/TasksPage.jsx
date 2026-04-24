import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Edit3, History, CheckCircle, Clock, List } from 'lucide-react';

const TasksPage = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'todo' });
  const [selectedHistory, setSelectedHistory] = useState(null);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
    }
  };

  useEffect(() => { 
    fetchTasks();
  }, []);

  useEffect(() => {
    let result = tasks.filter(task => 
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    if (statusFilter !== 'all') {
      result = result.filter(task => task.status === statusFilter);
    }
    setFilteredTasks(result);
  }, [searchTerm, statusFilter, tasks]);

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    const taskData = {
      title: newTask.title,
      description: newTask.description,
      status: newTask.status
    };
    
    try {
      if (editingTask) {
        await api.patch(`/tasks/${editingTask._id}`, taskData);
      } else {
        await api.post('/tasks', taskData);
      }
      setShowTaskModal(false);
      setEditingTask(null);
      setNewTask({ title: '', description: '', status: 'todo' });
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to save task');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <CheckCircle size={14} />;
      case 'in-progress': return <Clock size={14} />;
      default: return <List size={14} />;
    }
  };

  return (
    <div style={{ padding: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Task Board</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your organization's workload</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingTask(null); setShowTaskModal(true); }}>
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '2.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <input 
          placeholder="Search tasks..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          style={{ marginBottom: 0, flex: 1 }}
        />
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ marginBottom: 0, width: '200px' }}
        >
          <option value="all">All Status</option>
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filteredTasks.map((task) => (
          <div key={task._id} className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span className={`badge badge-${task.status}`}>
                {getStatusIcon(task.status)} {task.status.replace('-', ' ')}
              </span>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {(user.role === 'admin' || task.createdBy._id === user._id) && (
                  <>
                    <Edit3 size={18} onClick={() => { setEditingTask(task); setNewTask(task); setShowTaskModal(true); }} style={{ cursor: 'pointer', opacity: 0.6 }} />
                    <Trash2 size={18} onClick={() => handleDelete(task._id)} style={{ cursor: 'pointer', color: 'var(--error)', opacity: 0.6 }} />
                  </>
                )}
                <History size={18} onClick={() => setSelectedHistory(task.history)} style={{ cursor: 'pointer', color: 'var(--primary)', opacity: 0.6 }} />
              </div>
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.75rem' }}>{task.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{task.description}</p>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>Created by {task.createdBy?.email.split('@')[0]}</span>
              <span>{new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>

      {showTaskModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '500px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{editingTask ? 'Edit Task' : 'Create Task'}</h2>
            <form onSubmit={handleCreateOrUpdate} style={{ marginTop: '1.5rem' }}>
              <input placeholder="Task Title" value={newTask.title || ''} onChange={(e) => setNewTask({...newTask, title: e.target.value})} required />
              <textarea placeholder="Description" value={newTask.description || ''} onChange={(e) => setNewTask({...newTask, description: e.target.value})} style={{ height: '100px' }} />
              <select value={newTask.status} onChange={(e) => setNewTask({...newTask, status: e.target.value})}>
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Task</button>
                <button type="button" className="btn" onClick={() => setShowTaskModal(false)} style={{ flex: 1, background: '#f1f5f9' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedHistory && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Activity history</h2>
              <button className="btn" onClick={() => setSelectedHistory(null)} style={{ background: '#f1f5f9' }}>Close</button>
            </div>
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {selectedHistory.map((h, i) => (
                <div key={i} style={{ borderLeft: '2px solid var(--primary)', paddingLeft: '1rem', marginBottom: '1.25rem' }}>
                  <div style={{ fontWeight: '700', textTransform: 'capitalize' }}>{h.action}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(h.timestamp).toLocaleString()}</div>
                  <div style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>{h.details}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
