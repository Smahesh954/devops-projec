import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockAuctions } from '../data/mockData';

const AuctionContext = createContext();

export const AuctionProvider = ({ children }) => {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize from localStorage or mock data
  useEffect(() => {
    const saved = localStorage.getItem('vaultcase_auctions_v10');
    if (saved) {
      setAuctions(JSON.parse(saved));
    } else {
      setAuctions(mockAuctions);
    }
    setLoading(false);
  }, []);

  // Save to localStorage when auctions change
  useEffect(() => {
    if (auctions.length > 0) {
      localStorage.setItem('vaultcase_auctions_v10', JSON.stringify(auctions));
    }
  }, [auctions]);

  // Place a new bid
  const placeBid = (id, amount, bidderName = "Anonymous Winner") => {
    setAuctions(prev => prev.map(auc => {
      if (auc.id === id) {
        // Enforce basic bid rule: must be higher than current bid
        if (amount <= auc.currentBid) return auc;
        
        const newBid = {
          user: bidderName,
          amount: amount,
          date: new Date().toISOString()
        };
        
        return {
          ...auc,
          currentBid: amount,
          bids: auc.bids + 1,
          history: [newBid, ...auc.history]
        };
      }
      return auc;
    }));
  };

  // Add a new auction
  const addAuction = (newAuction) => {
    const auctionWithMetadata = {
      ...newAuction,
      id: Math.random().toString(36).substr(2, 9),
      currentBid: newAuction.startingBid,
      bids: 0,
      history: [],
      creator: "VaultCase User"
    };
    setAuctions(prev => [auctionWithMetadata, ...prev]);
  };

  return (
    <AuctionContext.Provider value={{ auctions, placeBid, addAuction, loading }}>
      {children}
    </AuctionContext.Provider>
  );
};

export const useAuctions = () => {
  const context = useContext(AuctionContext);
  if (!context) {
    throw new Error('useAuctions must be used within an AuctionProvider');
  }
  return context;
};
