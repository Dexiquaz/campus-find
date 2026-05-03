import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, PlusCircle, Package } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 101 }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
        <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>CampusFind</h2>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
        {user ? (
          <>
            <Link to="/dashboard?type=lost" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Lost</Link>
            <Link to="/dashboard?type=found" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Found</Link>
            <Link to="/report" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Report</Link>
            <Link to="/my-reports" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>My Reports</Link>
            {user.role === 'admin' && (
              <Link to="/admin" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Admin Panel</Link>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid rgba(255,255,255,0.3)', paddingLeft: '2rem' }}>
              <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>{user.name}</span>
              <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
                <LogOut size={20} />
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Login</Link>
            <Link to="/report" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Report</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
