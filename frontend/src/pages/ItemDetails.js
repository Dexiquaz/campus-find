import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { MapPin, Calendar, Tag, User, ArrowLeft, Loader, MessageCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const { data } = await api.get(`/items/${id}`);
        setItem(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch item details. It might have been removed.');
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Loader className="text-gradient" size={40} style={{ animation: 'spin 2s linear infinite' }} />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div style={{ maxWidth: '600px', margin: '4rem auto', textAlign: 'center' }}>
        <AlertTriangle size={64} style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
        <h2>Something went wrong</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{error}</p>
        <button onClick={() => navigate('/dashboard')} className="btn btn-primary">Back to Feed</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '4rem' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ 
          display: 'flex', alignItems: 'center', gap: '0.5rem', 
          background: 'transparent', border: 'none', color: 'var(--text-muted)',
          cursor: 'pointer', marginBottom: '2rem', padding: 0
        }}
      >
        <ArrowLeft size={18} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
        {/* Left: Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card" 
          style={{ padding: '1rem', borderRadius: '24px', overflow: 'hidden' }}
        >
          <img 
            src={item.image} 
            alt={item.title} 
            style={{ width: '100%', borderRadius: '16px', height: 'auto', display: 'block' }}
          />
        </motion.div>

        {/* Right: Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div style={{ 
            display: 'inline-block', padding: '0.25rem 1rem', borderRadius: '20px', 
            fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem',
            background: item.type === 'lost' ? 'var(--accent)' : 'var(--secondary)',
            color: 'white', textTransform: 'uppercase'
          }}>
            {item.type}
          </div>
          
          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>{item.title}</h1>
          
          <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', background: 'rgba(255,255,255,0.03)' }}>
            <p style={{ lineHeight: 1.6, color: 'var(--text-main)', fontSize: '1.1rem' }}>{item.description}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--footer-bg)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <MapPin size={20} className="text-gradient" />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.1rem' }}>Location</p>
                <p style={{ fontWeight: 600 }}>{item.location}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--footer-bg)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Calendar size={20} className="text-gradient" />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.1rem' }}>Date Reported</p>
                <p style={{ fontWeight: 600 }}>{new Date(item.date).toLocaleDateString()}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--footer-bg)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Tag size={20} className="text-gradient" />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.1rem' }}>Category</p>
                <p style={{ fontWeight: 600 }}>{item.category}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--footer-bg)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <User size={20} className="text-gradient" />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.1rem' }}>Reported By</p>
                <p style={{ fontWeight: 600 }}>{item.user?.name}</p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <a 
              href={`mailto:${item.user?.email}?subject=Regarding your ${item.type} item: ${item.title}`}
              className="btn btn-primary" 
              style={{ flex: 1, height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontSize: '1.1rem', textDecoration: 'none' }}
            >
              <MessageCircle size={22} /> Contact {item.type === 'found' ? 'Finder' : 'Owner'}
            </a>
          </div>
        </motion.div>
      </div>

      <style>
        {`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}
      </style>
    </div>
  );
};

export default ItemDetails;
