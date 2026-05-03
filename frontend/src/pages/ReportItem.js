import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { MapPin, Tag, FileText, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ReportItem = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    type: 'lost',
    location: '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [similarItems, setSimilarItems] = useState([]);

  // Handle live search for matches
  const handleTitleChange = async (e) => {
    const val = e.target.value;
    setFormData({ ...formData, title: val });
    
    if (val.length > 3) {
      try {
        const { data } = await api.get(`/items?search=${val}`);
        // Filter for the OPPOSITE type to find matches
        const matches = data.filter(item => item.type !== formData.type).slice(0, 3);
        setSimilarItems(matches);
      } catch (err) {
        console.error('Error fetching matches:', err);
      }
    } else {
      setSimilarItems([]);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('type', formData.type);
    data.append('location', formData.location);
    if (imageFile) data.append('image', imageFile);

    try {
      await api.post('/items', data);
      setSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      console.error('Error reporting item:', error);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="card" 
          style={{ padding: '4rem', textAlign: 'center' }}
        >
          <CheckCircle size={64} style={{ color: '#10b981', marginBottom: '1.5rem' }} />
          <h1 className="text-gradient">Report Successful!</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Your item has been posted. Redirecting to dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '1rem' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>Report An Item</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Provide details about the lost or found item.</p>
      </header>

      <form onSubmit={handleSubmit} className="card" style={{ padding: '2.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Item Title</label>
          <div style={{ position: 'relative' }}>
            <FileText style={{ position: 'absolute', left: '1rem', top: '1.1rem', color: 'var(--text-muted)' }} size={18} />
            <input 
              required
              style={{ paddingLeft: '3rem' }}
              placeholder="e.g., iPhone 13 with Blue Cover"
              value={formData.title}
              onChange={handleTitleChange}
            />
          </div>

          {/* Real-time Match Suggestions */}
          {similarItems.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ 
                marginTop: '1rem', padding: '1rem', borderRadius: '12px', 
                background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)' 
              }}
            >
              <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                Is this your item? Someone already reported a {formData.type === 'lost' ? 'found' : 'lost'} item similar to yours:
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {similarItems.map(item => (
                  <div 
                    key={item._id} 
                    onClick={() => navigate(`/item/${item._id}`)}
                    style={{ 
                      flex: 1, fontSize: '0.8rem', padding: '0.5rem', borderRadius: '8px', 
                      background: 'var(--card-bg)', cursor: 'pointer', border: '1px solid var(--border)' 
                    }}
                  >
                    <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.location}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Description</label>
          <textarea 
            required
            rows="4"
            placeholder="Describe the item, including unique marks, brands, or contents..."
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />
        </div>

        <div>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Category</label>
          <div style={{ position: 'relative' }}>
            <Tag style={{ position: 'absolute', left: '1rem', top: '1.1rem', color: 'var(--text-muted)' }} size={18} />
            <select 
              style={{ paddingLeft: '3rem' }}
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option>Electronics</option>
              <option>Documents</option>
              <option>Clothing</option>
              <option>Accessories</option>
              <option>Others</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Report Type</label>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              type="button" 
              className="btn"
              style={{ flex: 1, backgroundColor: formData.type === 'lost' ? 'var(--accent)' : 'var(--footer-bg)', color: formData.type === 'lost' ? 'white' : 'var(--text-main)' }}
              onClick={() => setFormData({...formData, type: 'lost'})}
            >
              Lost Item
            </button>
            <button 
              type="button" 
              className="btn"
              style={{ flex: 1, backgroundColor: formData.type === 'found' ? 'var(--secondary)' : 'var(--footer-bg)', color: formData.type === 'found' ? 'white' : 'var(--text-main)' }}
              onClick={() => setFormData({...formData, type: 'found'})}
            >
              Found Item
            </button>
          </div>
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Last Seen / Found Location</label>
          <div style={{ position: 'relative' }}>
            <MapPin style={{ position: 'absolute', left: '1rem', top: '1.1rem', color: 'var(--text-muted)' }} size={18} />
            <input 
              required
              style={{ paddingLeft: '3rem' }}
              placeholder="e.g., Central Library, Level 2"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Upload Photo</label>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginTop: '0.5rem' }}>
            <div style={{ flex: 1 }}>
              <input 
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ padding: '0.5rem' }}
              />
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Uploading a clear photo helps owners identify their items faster.
              </p>
            </div>
            <div style={{ width: '120px', height: '80px', borderRadius: '12px', overflow: 'hidden', background: 'var(--footer-bg)', border: '1px solid var(--border)' }}>
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>No Image</div>
              )}
            </div>
          </div>
        </div>

        <div style={{ gridColumn: 'span 2', textAlign: 'right', marginTop: '1rem' }}>
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            disabled={loading}
          >
            {loading ? 'Uploading...' : <><Send size={18} /> Post Report</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReportItem;
