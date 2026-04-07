import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuctions } from '../context/AuctionContext';
import { Clock, ShieldCheck, History, ArrowLeft, TrendingUp } from 'lucide-react';

const AuctionItem = () => {
  const { id } = useParams();
  const { auctions, placeBid, loading } = useAuctions();
  const [bidAmount, setBidAmount] = useState('');
  const [placed, setPlaced] = useState(false);

  const auction = auctions.find(a => a.id === id);

  if (loading) return <div>Loading...</div>;
  if (!auction) return <div className="container" style={{ padding: '4rem 0' }}>Auction not found. <Link to="/">Return home</Link></div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = Number(bidAmount);
    if (amount > auction.currentBid) {
      placeBid(id, amount, "Elite Collector");
      setPlaced(true);
      setBidAmount('');
      setTimeout(() => setPlaced(false), 3000);
    } else {
      alert("Bid must be higher than current bid.");
    }
  };

  return (
    <div className="container fade-in" style={{ paddingBottom: '4rem' }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
        <ArrowLeft size={16} />
        <span>Back to Auctions</span>
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '3rem', alignItems: 'start' }}>
        {/* Left Column: Image & Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass" style={{ overflow: 'hidden', padding: '10px' }}>
            <img src={auction.image} alt={auction.title} style={{ width: '100%', height: '500px', objectFit: 'cover', borderRadius: '8px' }} />
          </div>

          <div style={{ padding: '0 1rem' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--primary-gold)' }}>{auction.title}</h1>
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: '4px', color: 'var(--primary-gold)' }}>
                {auction.category}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                <Clock size={16} />
                <span>Ends: {new Date(auction.endTime).toLocaleString()}</span>
              </div>
            </div>
            
            <section style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Description</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>{auction.description}</p>
            </section>

            <section>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <History size={20} />
                <h2 style={{ fontSize: '1.8rem' }}>Bid History</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {auction.history && auction.history.map((bid, i) => (
                  <div key={i} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '1rem', 
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '8px',
                    borderLeft: i === 0 ? '4px solid var(--primary-gold)' : 'none'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ fontWeight: 600 }}>{bid.user}</span>
                      {i === 0 && <span style={{ fontSize: '0.7rem', color: 'var(--primary-gold)', fontWeight: 800 }}>HIGHEST BID</span>}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ display: 'block', fontWeight: 600 }}>${bid.amount.toLocaleString()}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(bid.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Right Column: Bidding Pane */}
        <div style={{ 
          position: 'sticky', 
          top: '120px', 
          background: 'var(--dark-card)', 
          padding: '2.5rem', 
          borderRadius: '16px',
          border: '1px solid var(--glass-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}>
          <div>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>Current Bid</span>
            <span style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary-gold)' }}>
              ${auction.currentBid.toLocaleString()}
            </span>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              {auction.bids} bids placed in total
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 500 }}>Your Bid (USD)</label>
              <input 
                type="number" 
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                placeholder={`Min: $${(auction.currentBid + 1000).toLocaleString()}`} 
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--glass-border)',
                  color: 'white',
                  padding: '12px 16px',
                  borderRadius: '6px',
                  fontSize: '1.1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary-gold)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
              />
            </div>
            
            <button type="submit" className="btn-gold" style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}>
              Place Luxury Bid
            </button>
            
            {placed && <div style={{ 
              background: 'rgba(74, 222, 128, 0.1)', 
              color: '#4ade80', 
              padding: '12px', 
              borderRadius: '6px', 
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}>
              <TrendingUp size={16} />
              Congratulations! You are current high bidder.
            </div>}
          </form>

          <div style={{ 
            marginTop: '1rem', 
            padding: '1.5rem', 
            background: 'rgba(197, 160, 89, 0.05)', 
            borderRadius: '12px', 
            border: '1px dashed var(--primary-gold)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-gold)' }}>
              <ShieldCheck size={18} />
              <span style={{ fontWeight: 600 }}>Vault Protection</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Your bid is legally binding. All auction items are verified by our in-house experts for historical significance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionItem;
