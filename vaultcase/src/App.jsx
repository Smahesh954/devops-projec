import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AuctionItem from './pages/AuctionItem'
import SellItem from './pages/SellItem'

function App() {
  return (
    <div className="App">
      <Navbar />
      <main style={{ paddingBottom: '4rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auction/:id" element={<AuctionItem />} />
          <Route path="/sell" element={<SellItem />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
