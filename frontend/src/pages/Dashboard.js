import React, { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { Search, MapPin, Calendar, Tag, AlertCircle, Loader } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Get initial filter from URL if present
  const queryType = new URLSearchParams(location.search).get('type');
  const [filter, setFilter] = useState(queryType || 'all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Update filter if URL changes
    if (queryType) setFilter(queryType);
  }, [queryType]);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/items?search=${searchTerm}`);
        setItems(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching items:', error);
        setLoading(false);
      }
    };

    const debounceFetch = setTimeout(() => {
      fetchItems();
    }, 500); // Debounce delay

    return () => clearTimeout(debounceFetch);
  }, [searchTerm]);

  const filteredItems = filter === 'all' 
    ? items 
    : items.filter(item => item.type === filter);

  return (
    <div style={{ paddingTop: '1rem' }}>
      <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>Campus Feed</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Welcome back, <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{user?.name}</span>. Here's what's happening on campus.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="card" style={{ position: 'relative', width: '250px' }}>
            <Search style={{ position: 'absolute', left: '1rem', top: '0.8rem', color: 'var(--text-muted)' }} size={16} />
            <input 
              type="text" 
              placeholder="Search items..." 
              style={{ paddingLeft: '2.5rem', margin: 0, height: '40px', border: 'none', background: 'transparent' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="card" style={{ display: 'flex', padding: '0.25rem', gap: '0.25rem' }}>
          {['all', 'lost', 'found'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="btn"
              style={{ 
                padding: '0.5rem 1.25rem',
                fontSize: '0.9rem',
                textTransform: 'capitalize',
                background: filter === f ? 'var(--primary)' : 'transparent',
                color: filter === f ? 'white' : 'var(--text-muted)'
              }}
            >
              {f}
            </button>
          ))}
          </div>
        </div>
      </header>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
          <Loader className="text-gradient" size={40} style={{ animation: 'spin 2s linear infinite' }} />
        </div>
      ) : (
        <>
          {filteredItems.length === 0 ? (
            <div className="card" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <AlertCircle size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <h3>No items reported yet.</h3>
              <p>Be the first to help someone by reporting a found item!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
              {filteredItems.map((item, index) => (
                <motion.div 
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card" 
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ height: '200px', background: `url(${item.image}) center/cover no-repeat`, position: 'relative' }}>
                    <div style={{ 
                      position: 'absolute', top: '1rem', right: '1rem', 
                      padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700,
                      background: item.type === 'lost' ? 'var(--accent)' : 'var(--secondary)',
                      color: 'white', textTransform: 'uppercase'
                    }}>
                      {item.type}
                    </div>
                  </div>
                  
                  <div style={{ padding: '1.5rem', flex: 1 }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.description}
                    </p>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MapPin size={16} className="text-gradient" /> {item.location}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={16} className="text-gradient" /> {new Date(item.date).toLocaleDateString()}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Tag size={16} className="text-gradient" /> {item.category}
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem' }}>By <span style={{ color: 'var(--primary)' }}>{item.user?.name || 'Anonymous'}</span></span>
                    <button 
                      onClick={() => navigate(`/item/${item._id}`)}
                      className="btn btn-primary" 
                      style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                    >
                      View Details
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </>
      )}

      <style>
        {`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}
      </style>
    </div>
  );
};

export default Dashboard;
