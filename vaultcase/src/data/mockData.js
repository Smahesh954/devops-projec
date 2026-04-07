export const mockAuctions = [
  {
    id: "1",
    title: "1986 Maradona 'Hand of God' Final Jersey",
    description: "The legendary jersey worn by Diego Maradona during the 1986 World Cup Final against West Germany. Includes a certificate of authenticity signed by FIFA officials.",
    image: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&q=80&w=1200",
    category: "Sports Memorabilia",
    startingBid: 500000,
    currentBid: 950000,
    endTime: new Date(Date.now() + 86400000 * 2).toISOString(),
    bids: 14,
    creator: "EliteVault Auctions",
    history: [
      { user: "GlobalCollector", amount: 950000, date: "2026-04-07T10:00:00Z" },
      { user: "SportsArchiver", amount: 920000, date: "2026-04-07T08:30:00Z" }
    ]
  },


  {
    id: "4",
    title: "Patek Philippe 1943 Rare Chronograph",
    description: "One of only three known steel chronographs from this era. Features a perfectly original dial and original movement in pristine condition.",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=1200",
    category: "Fine Watches",
    startingBid: 850000,
    currentBid: 1100000,
    endTime: new Date(Date.now() + 86400000 * 1).toISOString(),
    bids: 12,
    creator: "TimekeepersUnion",
    history: [
      { user: "WatchGod", amount: 1100000, date: "2026-04-07T18:00:00Z" }
    ]
  },
  {
    id: "5",
    title: "Vintage 1970 Pelé Signed Jersey",
    description: "A match-worn Brazil home jersey signed by 'The King' Pelé after the 1970 World Cup Final victory. A cornerstone of football history.",
    image: "https://images.unsplash.com/photo-1580087433295-ab2600c1030e?auto=format&fit=crop&q=80&w=1200",
    category: "Sports Memorabilia",
    startingBid: 300000,
    currentBid: 425000,
    endTime: new Date(Date.now() + 86400000 * 4).toISOString(),
    bids: 31,
    creator: "EliteVault Auctions",
    history: [
      { user: "Brazil99", amount: 425000, date: "2026-04-07T19:00:00Z" }
    ]
  },

  {
    id: "7",
    title: "Don Bradman 1948 'Invincibles' Match-Used Bat",
    description: "A legendary Sykes cricket bat used by Sir Donald Bradman during the monumental 1948 Invincibles tour of England. Verified and signed by the entire squad.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1200",
    category: "Sports Memorabilia",
    startingBid: 400000,
    currentBid: 560000,
    endTime: new Date(Date.now() + 86400000 * 3).toISOString(),
    bids: 41,
    creator: "CricketVault",
    history: [
      { user: "AussieLegend", amount: 560000, date: "2026-04-07T16:00:00Z" }
    ]
  }
];
