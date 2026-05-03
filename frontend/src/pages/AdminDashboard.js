import React, { useState, useEffect } from 'react';
import api from '../api';
import { Shield, Package, CheckCircle, AlertTriangle, Users, Trash2, Loader } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, itemsRes] = await Promise.all([
          api.get('/items/stats'),
          api.get('/items')
        ]);
        setStats(statsRes.data);
        setItems(itemsRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching admin data:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('ADMIN ACTION: Are you sure you want to delete this item?')) {
      try {
        await api.delete(`/items/${id}`);
        setItems(items.filter(item => item._id !== id));
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Loader className="text-gradient" size={40} style={{ animation: 'spin 2s linear infinite' }} />
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '1rem' }}>
      <header style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
          <Shield size={24} />
        </div>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>Admin Panel</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>System-wide oversight and management.</p>
        </div>
      </header>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {[
          { label: 'Total Reports', value: stats?.totalItems, icon: Package, color: 'var(--primary)' },
          { label: 'Lost Items', value: stats?.lostItems, icon: AlertTriangle, color: 'var(--accent)' },
          { label: 'Found Items', value: stats?.foundItems, icon: CheckCircle, color: 'var(--secondary)' },
          { label: 'Resolved Cases', value: stats?.resolvedItems, icon: Users, color: '#10b981' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card" 
            style={{ padding: '1.5rem', textAlign: 'center' }}
          >
            <stat.icon size={32} style={{ color: stat.color, marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '2rem', margin: 0 }}>{stat.value}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <h2 style={{ marginBottom: '1.5rem' }}>Recent Reports</h2>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--footer-bg)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <th style={{ padding: '1rem 1.5rem' }}>Item</th>
              <th style={{ padding: '1rem 1.5rem' }}>Type</th>
              <th style={{ padding: '1rem 1.5rem' }}>Reporter</th>
              <th style={{ padding: '1rem 1.5rem' }}>Date</th>
              <th style={{ padding: '1rem 1.5rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <div style={{ fontWeight: 600 }}>{item.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.location}</div>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ 
                    padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700,
                    background: item.type === 'lost' ? 'var(--accent)' : 'var(--secondary)', color: 'white', textTransform: 'uppercase'
                  }}>
                    {item.type}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{item.user?.name}</td>
                <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{new Date(item.date).toLocaleDateString()}</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <button 
                    onClick={() => handleDelete(item._id)}
                    style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.5rem' }}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>
        {`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}
      </style>
    </div>
  );
};

export default AdminDashboard;
