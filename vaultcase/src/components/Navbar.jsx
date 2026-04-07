import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShoppingBag, Star, User, PlusCircle } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: '0',
      zIndex: '100',
      padding: '1rem 0',
      margin: '0 0 2rem 0',
      borderTop:'none',
      borderLeft:'none',
      borderRight:'none',
      borderRadius: '0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShoppingBag size={28} color="var(--primary-gold)" />
          <span style={{ 
            fontSize: '1.5rem', 
            fontWeight: '700', 
            fontFamily: 'var(--font-display)', 
            color: 'var(--primary-gold)',
            letterSpacing: '1px'
          }}>VAULTCASE</span>
        </NavLink>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <NavLink to="/" className={({ isActive }) => isActive ? 'gold-link' : 'nav-link'}>Auctions</NavLink>
          <NavLink to="/sell" className={({ isActive }) => isActive ? 'gold-link' : 'nav-link'}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <PlusCircle size={18} />
              List Item
            </div>
          </NavLink>
          <div style={{ width: '1px', height: '20px', background: 'var(--glass-border)' }}></div>
          <User size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
        </div>
      </div>

      <style>{`
        .nav-link {
          color: var(--text-muted);
          font-weight: 500;
          transition: color 0.3s;
        }
        .nav-link:hover {
          color: var(--text-white);
        }
        .gold-link {
          color: var(--primary-gold);
          font-weight: 600;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
