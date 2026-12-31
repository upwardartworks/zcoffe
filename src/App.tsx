import React, { useState, useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Header } from "./components/Header";

import { TileWipe } from "./components/TileWipe";

// Pages
import { Home } from "./pages/Home";
import { Estates } from "./pages/Estates";
import { ProductDetail } from "./pages/ProductDetail";
import { About } from "./pages/About";
import { Journal } from "./pages/Journal";

export const MainLayout: React.FC = () => {
  const { currentPage, wipeTrigger, handleTileMidpoint, handleTileComplete } = useApp();

  return (
    <div className="relative min-h-screen bg-[#FAF4E8] text-[#2B1810]">
      {/* Dynamic checkerboard Tile-wipe transition */}
      <TileWipe
        triggerToggle={wipeTrigger}
        onMidpoint={handleTileMidpoint}
        onComplete={handleTileComplete}
      />

      <Header />
      {/* Main Body viewports switcher */}
      <main className="min-h-[calc(100vh-80px)]">
        {currentPage === "home" && <Home />}
        {currentPage === "estates" && <Estates />}
        {currentPage === "detail" && <ProductDetail />}
        {currentPage === "about" && <About />}
        {currentPage === "journal" && <Journal />}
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
