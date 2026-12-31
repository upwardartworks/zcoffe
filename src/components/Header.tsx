import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Page } from '../types';
import { ShoppingCart, Menu, X, Flame } from 'lucide-react';

export const Header: React.FC<{ onOpenCart: () => void }> = ({ onOpenCart }) => {
  const { currentPage, setCurrentPage, cart } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navigationItems: { label: string; page: Page }[] = [
    { label: 'SCRAPBOOK HOME', page: 'home' },
    { label: 'COFFEE SHOP', page: 'shop' },
    { label: 'ABOUT ETHOS', page: 'about' },
    { label: 'THE JOURNAL', page: 'journal' },
  ];

  return (
    <header className="relative z-40 bg-[#2B1810] border-b-4 border-[#D4652A] text-[#F5E6C8] px-4 md:px-8 py-4 shadow-xl overflow-visible">
      {/* Visual background details resembling coffee sack prints */}
      <div className="absolute top-0 right-0 left-0 bottom-0 pointer-events-none opacity-5 mix-blend-color-dodge bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22 viewBox=%220%22%3E%3Cpath d=%22M0 0h20v20H0z%22 fill=%22%23000%22/%3E%3C/svg%3E')] bg-repeat" />

      {/* Overlapping Postal Stamp in upper corners */}
      <div className="absolute top-2 left-1/4 hidden lg:flex items-center space-x-1 rotate-[-4deg] bg-[#F5E6C8] text-[#2B1810] px-2 py-1 text-[10px] font-mono border border-dashed border-[#D4652A] rounded shadow-sm opacity-80 animate-perpetual-2 pointer-events-none">
        <Flame size={10} className="text-[#D4652A]" />
        <span>POSTAGE SEEN: 18.50c</span>
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Dynamic Logo with stamp layout and wax seal */}
        <div 
          onClick={() => setCurrentPage('home')} 
          className="relative cursor-pointer group flex items-center"
        >
          {/* Postmark circle overlay */}
          <div className="absolute -left-3 -top-3 w-16 h-16 border border-dashed border-[#C9A227]/30 rounded-full flex items-center justify-center rotate-12 pointer-events-none">
            <span className="text-[7px] font-mono text-[#C9A227]/40 tracking-wider">ROASTED * 2026 * SEED</span>
          </div>

          <div className="bg-[#D4652A] text-[#F5E6C8] px-4 py-2 border-2 border-[#F5E6C8] shadow-[3px_3px_0px_#2B1810] font-slab text-2xl tracking-widest uppercase relative rotate-[-2deg] hover:rotate-[1deg] transition-transform duration-300">
            GRIND
            <span className="absolute -bottom-1 -right-2 bg-[#C9A227] text-[#2B1810] text-[8px] font-mono px-1 py-0.5 font-bold rotate-6 border border-[#2B1810]">
              CO.
            </span>
          </div>

          <span className="hidden xl:inline-block font-marker text-[#C9A227] text-md ml-4 rotate-3 drop-shadow">
            Maximalist Roast!
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navigationItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className="relative py-2 px-1 font-oswald text-sm tracking-widest uppercase font-bold focus:outline-none transition-colors duration-300 hover:text-[#D4652A] text-left"
              >
                {item.label}

                {/* Animated SVG Wavy Underline */}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1 h-3 block overflow-hidden pointer-events-none">
                    <svg
                      viewBox="0 0 100 10"
                      preserveAspectRatio="none"
                      className="w-full h-full text-[#D4652A] stroke-current"
                    >
                      <path
                        d="M0,5 Q12.5,1 25,5 T50,5 T75,5 T100,5"
                        fill="none"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        style={{
                          strokeDasharray: 100,
                          animation: 'wave-draw 1.2s ease-out forwards',
                        }}
                      />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Actions Zone: Cart Trigger adorned with Coffee tags */}
        <div className="flex items-center space-x-4">
          <button
            aria-label={`Open cart, ${cartItemCount} items`} onClick={onOpenCart}
            className="group relative bg-[#F5E6C8] text-[#2B1810] px-4 py-2 flex items-center space-x-2 border-2 border-[#D4652A] shadow-[4px_4px_0px_#C9A227] hover:shadow-[1px_1px_0px_#C9A227] hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-300 rotate-[1.5deg]"
          >
            {/* Ink postmark details */}
            <div className="absolute -top-3.5 -right-3 bg-[#C9A227] text-[#2B1810] rounded-full w-5 h-5 flex items-center justify-center font-mono text-[10px] font-bold border-2 border-[#2B1810] shadow animate-bounce-short">
              {cartItemCount}
            </div>
            
            <ShoppingCart size={18} className="text-[#D4652A]" />
            <span className="font-mono text-xs font-bold tracking-tighter">CART</span>
          </button>

          {/* Mobile hamburger menu */}
          <button
            aria-label="Toggle navigation" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden bg-[#D4652A] text-[#F5E6C8] p-2 border-2 border-[#F5E6C8] rounded focus:outline-none"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-[100%] left-0 right-0 bg-[#2B1810] border-b-4 border-[#C9A227] text-[#F5E6C8] p-6 z-40 lg:hidden flex flex-col space-y-4 shadow-2xl animate-fade-in-down">
          {navigationItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => {
                  setCurrentPage(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 px-4 font-oswald text-left tracking-widest uppercase font-bold border-l-4 ${
                  isActive ? 'border-[#D4652A] bg-[#2B1810]/80 text-[#D4652A]' : 'border-transparent text-[#F5E6C8]/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Styled inline animations for draw timing */}
      <style>{`
        @keyframes wave-draw {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-bounce-short {
          animation: bounce-short 2s ease-in-out infinite;
        }
      `}</style>
    </header>
  );
};
