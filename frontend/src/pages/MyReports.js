import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Trash2, CheckCircle, Clock, MapPin, Loader, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const MyReports = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMyItems = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/items/me');
      setItems(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching my items:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyItems();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await api.delete(`/items/${id}`);
        setItems(items.filter(item => item._id !== id));
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  return (
    <div style={{ paddingTop: '1rem' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>My Reports</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Manage the items you've posted on the portal.</p>
      </header>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
          <Loader className="text-gradient" size={40} style={{ animation: 'spin 2s linear infinite' }} />
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {items.length === 0 ? (
            <div className="card" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <AlertCircle size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <h3>You haven't reported any items yet.</h3>
              <button onClick={() => navigate('/report')} className="btn btn-primary" style={{ marginTop: '1rem' }}>Report an Item</button>
            </div>
          ) : (
            items.map((item, index) => (
              <motion.div 
                key={item._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card" 
                style={{ display: 'flex', overflow: 'hidden', height: '160px' }}
              >
                <div style={{ width: '200px', background: `url(${item.image}) center/cover no-repeat` }} />
                
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ 
                          padding: '0.1rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700,
                          background: item.type === 'lost' ? 'var(--accent)' : 'var(--secondary)', color: 'white', textTransform: 'uppercase'
                        }}>
                          {item.type}
                        </span>
                        <h3 style={{ margin: 0 }}>{item.title}</h3>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <MapPin size={14} /> {item.location}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Clock size={14} /> {new Date(item.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <button 
                        onClick={() => navigate(`/item/${item._id}`)}
                        className="btn" 
                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                      >
                        View
                      </button>
                      <button 
                        onClick={() => handleDelete(item._id)}
                        className="btn" 
                        style={{ padding: '0.5rem', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      <style>
        {`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}
      </style>
    </div>
  );
};

export default MyReports;
