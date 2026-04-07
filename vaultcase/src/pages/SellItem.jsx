import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuctions } from '../context/AuctionContext';
import { PlusCircle, ShoppingBag, Info, AlertCircle } from 'lucide-react';

const SellItem = () => {
  const { addAuction } = useAuctions();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General Collectibles',
    startingBid: '',
    endTime: new Date(Date.now() + 86400000 * 7).toISOString().substr(0, 16), // Default 7 days
    image: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&q=80&w=1200'
  });

  const categories = [
    "Sports Memorabilia",
    "Ancient Weapons",
    "Antiques",
    "Rare Coins",
    "Fine Art",
    "General Collectibles"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    addAuction({
      ...formData,
      startingBid: Number(formData.startingBid)
    });
    navigate('/');
  };

  return (
    <div className="container fade-in" style={{ paddingBottom: '4rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--primary-gold)' }}>List Your Treasure</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.2rem' }}>
          Connect with the world's most sophisticated collectors. Provide details about your unique item below.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 280px', gap: '3rem' }}>
          <form onSubmit={handleSubmit} className="glass" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600 }}>Item Title</label>
              <input 
                type="text" 
                required
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                placeholder="e.g. 1970 Pele World Cup Final Jersey"
                style={inputStyle}
              />
            </div>

            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 600 }}>Category</label>
                <select 
                  style={inputStyle}
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                >
                  {categories.map(c => <option key={c} value={c} style={{ background: '#222' }}>{c}</option>)}
                </select>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 600 }}>Starting Bid (USD)</label>
                <input 
                  type="number" 
                  required
                  value={formData.startingBid}
                  onChange={e => setFormData({...formData, startingBid: e.target.value})}
                  placeholder="e.g. 50000"
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600 }}>Item Description</label>
              <textarea 
                required
                rows="5"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                placeholder="Detail the history, provenance, and condition of your item..."
                style={{ ...inputStyle, resize: 'none' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600 }}>Auction End Date</label>
              <input 
                type="datetime-local" 
                required
                value={formData.endTime}
                onChange={e => setFormData({...formData, endTime: e.target.value})}
                style={inputStyle}
              />
            </div>

            <button type="submit" className="btn-gold" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.7rem', fontSize: '1.1rem', marginTop: '1rem', padding: '15px' }}>
              <PlusCircle size={22} />
              Open Auction
            </button>
          </form>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass" style={{ padding: '1.5rem', background: 'rgba(197, 160, 89, 0.05)', borderColor: 'var(--primary-gold)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary-gold)' }}>
                <Info size={18} />
                <span style={{ fontWeight: 600 }}>Pro-Tip</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                Detailed provenances (history of ownership) increase final bid values by up to 40%. Upload clear, high-resolution original document scans.
              </p>
            </div>

            <div className="glass" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#ffb347' }}>
                <AlertCircle size={18} />
                <span style={{ fontWeight: 600 }}>Fees</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                VaultCase takes a 5% commission on all completed auctions to cover global shipping and insurance.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid var(--glass-border)',
  color: 'white',
  padding: '12px 16px',
  borderRadius: '8px',
  fontSize: '1rem',
  outline: 'none',
  width: '100%'
};

export default SellItem;
