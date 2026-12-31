import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { CartDrawer } from './components/CartDrawer';
import { TileWipe } from './components/TileWipe';

// Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { Journal } from './pages/Journal';
import { Checkout } from './pages/Checkout';

export const MainLayout: React.FC = () => {
  const { currentPage, wipeTrigger, handleTileMidpoint, handleTileComplete } = useApp();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#FAF4E8] text-[#2B1810]">
      {/* Dynamic checkerboard Tile-wipe transition */}
      <TileWipe 
        triggerToggle={wipeTrigger}
        onMidpoint={handleTileMidpoint}
        onComplete={handleTileComplete}
      />

      <div className="bg-[#F5E6C8] text-[#2B1810] py-1.5 px-3 text-center font-mono text-xs font-bold">
        Portfolio demo · No real orders or payments
      </div>
      {/* Primary Header */}
      <Header onOpenCart={() => setCartOpen(true)} />

      {/* Sliding Drawer Cart Receipt */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Main Body viewports switcher */}
      <main className="min-h-[calc(100vh-80px)]">
        {currentPage === 'home' && <Home />}
        {currentPage === 'shop' && <Shop />}
        {currentPage === 'detail' && <ProductDetail />}
        {currentPage === 'about' && <About />}
        {currentPage === 'journal' && <Journal />}
        {currentPage === 'checkout' && <Checkout />}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
