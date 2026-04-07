import React from 'react';
import { useAuctions } from '../context/AuctionContext';
import { Clock, Hammer, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const { auctions, loading } = useAuctions();

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container fade-in">
      {/* Hero Section */}
      <section style={{ 
        padding: '2rem 0 4rem 0', 
        textAlign: 'center',
        background: 'radial-gradient(circle at center, rgba(197, 160, 89, 0.15), transparent 70%)',
        borderRadius: '32px',
        marginBottom: '4rem'
      }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', color: 'var(--primary-gold)' }}>The Global Vault</h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'var(--text-muted)', 
          maxWidth: '600px', 
          margin: '0 auto 2.5rem auto' 
        }}>
          Bid on the world's rarest treasures. From legendary sports memorabilia to precious ancient artifacts.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn-gold">Explore Collection</button>
          <Link to="/sell"><button className="btn-outline">List Your Item</button></Link>
        </div>
      </section>

      {/* Featured Auctions */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '2.5rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Live Auctions</h2>
            <p style={{ color: 'var(--text-muted)' }}>Don't miss out on these exclusive items.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--primary-gold)' }}>
            <TrendingUp size={18} />
            <span style={{ fontWeight: 600 }}>Active Now</span>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', 
          gap: '2.5rem' 
        }}>
          {auctions.map(auction => (
            <div key={auction.id} className="glass auction-card" style={{ 
              overflow: 'hidden', 
              display: 'flex', 
              flexDirection: 'column',
              background: 'rgba(28, 28, 28, 0.6)'
            }}>
              <div style={{ 
                height: '280px', 
                overflow: 'hidden',
                position: 'relative'
              }}>
                <img 
                  src={auction.image} 
                  alt={auction.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ 
                  position: 'absolute', 
                  top: '1rem', 
                  left: '1rem', 
                  background: 'rgba(0,0,0,0.7)',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  color: 'var(--primary-gold)',
                  fontWeight: 600,
                  border: '1px solid var(--primary-gold)'
                }}>
                  {auction.category}
                </div>
              </div>
              
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--text-white)' }}>{auction.title}</h3>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Current Bid</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-gold)' }}>
                      ${auction.currentBid.toLocaleString()}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Time Remaining</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '1.1rem', fontWeight: 600 }}>
                      <Clock size={16} />
                      <span>{calculateTimeLeft(auction.endTime)}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Link to={`/auction/${auction.id}`} style={{ flex: 1 }}>
                    <button className="btn-gold" style={{ width: '100%', padding: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <Hammer size={18} />
                        Place Bid
                      </div>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ marginTop: '8rem', padding: '4rem 0', borderTop: '1px solid var(--glass-border)', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>&copy; 2026 VaultCase Auctions. Authenticity Guaranteed.</p>
      </footer>
    </div>
  );
};

// Simple utility for countdown (not reactive for simplicity, but helps visual)
function calculateTimeLeft(endTime) {
  const difference = new Date(endTime) - new Date();
  if (difference <= 0) return "Ended";
  
  const h = Math.floor(difference / (1000 * 60 * 60));
  const m = Math.floor((difference / 1000 / 60) % 60);
  
  if (h > 24) return `${Math.floor(h/24)}d left`;
  return `${h}h ${m}m left`;
}

export default Home;
