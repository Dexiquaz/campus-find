import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, PlusCircle, Filter } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const actions = [
    { title: 'Lost Items', icon: Filter, className: 'card-lost', path: '/dashboard?type=lost', desc: 'Browse reported lost items' },
    { title: 'Find Items', icon: Search, className: 'card-found', path: '/dashboard?type=found', desc: 'See what people have found' },
    { title: 'Report Items', icon: PlusCircle, className: 'card-report', path: '/report', desc: 'Post a new lost/found item' },
  ];

  return (
    <div style={{ minHeight: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      <main style={{ flex: 1, padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '6rem', textAlign: 'center' }}
        >
          <h1 style={{ fontSize: '3.75rem', fontWeight: 900, color: '#0f172a', margin: 0, letterSpacing: '-0.025em', lineHeight: 1.2 }}>
            Lost something? Found something?
          </h1>
          <h1 style={{ fontSize: '3.75rem', fontWeight: 900, color: 'var(--primary)', marginTop: '0.25rem' }}>
            We are here to help.
          </h1>
          <p style={{ maxWidth: '650px', margin: '2rem auto', color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.7 }}>
            CampusFind is the central hub for all lost and found items on campus. 
            Connecting the community to recover belongings quickly and safely.
          </p>
        </motion.div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2.5rem',
        }}>
          {actions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(action.path)}
              className={`action-card ${action.className}`}
              style={{ 
                height: '240px', 
                flexDirection: 'column', 
                borderRadius: '24px', 
                gap: '1rem',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
                border: 'none',
                padding: '2rem',
                textAlign: 'center'
              }}
            >
              <div style={{ background: 'white', padding: '1rem', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <action.icon size={32} />
              </div>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{action.title}</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '0.5rem', fontWeight: 500 }}>{action.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <footer style={{ 
        backgroundColor: 'white', 
        padding: '3rem', 
        textAlign: 'center', 
        borderTop: '1px solid var(--border)',
        marginTop: '6rem'
      }}>
        <p style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.9rem' }}>
          © 2026 CampusFind Portal. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
