import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { Wine, Percent, Award, Eye, ShoppingBag, X } from 'lucide-react';

export const Shop: React.FC = () => {
  const { setCurrentPage, setActiveProductId, addToCart, selectedQuickViewProduct, setSelectedQuickViewProduct } = useApp();
  const [activeFilter, setActiveFilter] = useState<'all' | 'light' | 'dark' | 'experimental'>('all');

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'light') return product.tasteProfile.roast < 50;
    if (activeFilter === 'dark') return product.tasteProfile.roast >= 70;
    if (activeFilter === 'experimental') return product.badge === 'EXPERIMENTAL' || product.badge === 'LIMITED RELEASE';
    return true;
  });

  const handleQuickViewAdd = (prod: Product, grind: string) => {
    addToCart(prod, 1, grind);
    setSelectedQuickViewProduct(null);
  };

  return (
    <div className="bg-[#FAF4E8] text-[#2B1810] min-h-screen pb-20 pt-8 px-4 md:px-8 relative overflow-hidden">
      
      {/* Absolute vintage postmarks on backdrop */}
      <div className="absolute top-10 right-10 w-32 h-32 border border-dashed border-[#2B1810]/15 rounded-full flex flex-col justify-center items-center pointer-events-none rotate-12">
        <span className="text-[8px] font-mono opacity-20">ESTABLISHED</span>
        <span className="text-xs font-marker opacity-20 text-[#D4652A]">GRIND COFFEE</span>
        <span className="text-[7px] font-mono opacity-15">OCT 2026</span>
      </div>

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page Head Title */}
        <div className="text-center relative py-8 border-b-4 border-[#2B1810]">
          {/* Paperclip graphic */}
          <div className="absolute -top-4 left-10 w-5 h-12 border border-slate-400 rounded-full bg-slate-100 z-10 hidden sm:block rotate-12" />
          
          <span className="font-marker text-[#D4652A] text-xl rotate-1 block mb-1">REGISTERED CATALOGUE:</span>
          <h1 className="font-slab text-4xl sm:text-6xl tracking-tight text-[#2B1810] leading-none distressed-white-shadow">
            COFFEE FOR THE REBELLIOUS
          </h1>
          <p className="font-serif text-sm italic text-[#2B1810]/70 mt-2 max-w-xl mx-auto">
            "Some are light, floral, and tea-like. Some are deep, dense, syrupy, and forged in active embers. Choose your canvas."
          </p>
        </div>

        {/* Folder tab filters */}
        <div className="flex border-b-2 border-[#2B1810] overflow-x-auto pt-4 scrollbar-thin">
          <div className="flex space-x-1.5">
            {[
              { id: 'all', label: 'ALL ROASTS (6)' },
              { id: 'light', label: 'LIGHT & FRUITY (3)' },
              { id: 'dark', label: 'DARK & SMOKY (2)' },
              { id: 'experimental', label: 'EXPERIMENTAL INSANE (2)' },
            ].map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`px-4 py-2.5 font-oswald text-xs tracking-widest uppercase font-bold relative transition-all rounded-t-lg border-x-2 border-t-2 border-[#2B1810] ${
                    isActive
                      ? 'bg-[#2B1810] text-[#F5E6C8] translate-y-[2px] z-10'
                      : 'bg-[#F2E4CD] text-[#2B1810]/70 hover:bg-[#ebd8bb] hover:text-[#2B1810]'
                  }`}
                  style={{
                    boxShadow: isActive ? 'none' : 'inset 0 -5px 10px rgba(43,24,16,0.05)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Non-uniform grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {filteredProducts.map((product, i) => {
            // Define sizes and layouts using index to produce a gorgeous non-uniform scrap grid
            const isFeatured = i === 1 || i === 4;
            const sizeClass = isFeatured 
              ? 'md:col-span-2 row-span-1 border-4 border-[#D4652A]' 
              : 'col-span-1 border-2 border-[#2B1810]';
            
            // Texture matching
            const texClass = 
              product.patternStyle === 'kraft' ? 'bg-kraft-paper' :
              product.patternStyle === 'graph' ? 'bg-graph-paper' :
              product.patternStyle === 'map' ? 'bg-map-pattern' :
              product.patternStyle === 'newsprint' ? 'bg-newsprint' :
              product.patternStyle === 'parchment' ? 'bg-parchment-paper' : 'bg-vellum-paper';

            return (
              <ShopCard
                key={product.id}
                product={product}
                sizeClass={sizeClass}
                texClass={texClass}
                isFeatured={isFeatured}
                onSelect={() => {
                  setActiveProductId(product.id);
                  setCurrentPage('detail');
                }}
                onQuickView={() => {
                  setSelectedQuickViewProduct(product);
                }}
              />
            );
          })}
        </div>

      </div>

      {/* QUICK VIEW POPUP MODAL */}
      {selectedQuickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1810]/70 backdrop-blur-xs">
          <div 
            className="w-full max-w-2xl bg-kraft-paper text-[#2B1810] p-6 rounded-sm border-4 border-[#2B1810] shadow-[10px_10px_0px_#2B1810] relative animate-bouncy-entrance"
            style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M0 0h80v80H0z' fill='none'/%3E%3Ccircle cx='30' cy='30' r='1.5' fill='rgba(43,24,16,0.05)'/%3E%3C/svg%3E\")"
            }}
          >
            {/* Scrapbook Tape heading */}
            <div className="absolute -top-3.5 left-12 bg-[#C9A227] text-[#2B1810] px-4 py-1 text-xs font-mono border-2 border-[#2B1810] rotate-[-2deg]">
              QUICK ROAST LEDGER SCAN
            </div>

            <button 
              onClick={() => setSelectedQuickViewProduct(null)}
              className="absolute top-4 right-4 p-1.5 border-2 border-[#2B1810] hover:bg-[#D4652A] hover:text-white transition-all bg-[#F5E6C8] shadow-[2px_2px_0px_#2B1810]"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              {/* Product 3D visual mimic */}
              <div 
                className="bg-[#FFFDF9] border-2 border-[#2B1810] p-6 flex flex-col items-center justify-center relative rotate-2 select-none shadow"
              >
                <span className="absolute top-2 left-2 font-mono text-[9px] bg-[#2B1810] text-[#F5E6C8] px-2 py-0.5 rounded rotate-[-5deg]">
                  {selectedQuickViewProduct.origin}
                </span>

                <div 
                  className="w-24 h-36 border-2 border-[#2B1810] rounded-t-md p-3 shadow-md relative"
                  style={{ backgroundColor: selectedQuickViewProduct.bagColor }}
                >
                  <div className="mt-4 bg-white/95 rounded border border-[#2B1810] p-1 text-center font-slab text-xs relative overflow-hidden">
                    {selectedQuickViewProduct.name}
                  </div>
                </div>

                <div className="mt-4 font-marker text-[#C9A227]">
                  {selectedQuickViewProduct.badge}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-slab text-2xl tracking-tighter text-[#2B1810]">
                    {selectedQuickViewProduct.name}
                  </h3>
                  <p className="font-mono text-xs text-[#2B1810]/70 italic translate-y-[-2px]">{selectedQuickViewProduct.origin}</p>
                </div>

                <p className="font-serif text-xs leading-relaxed text-[#2B1810]/80">
                  {selectedQuickViewProduct.description}
                </p>

                <div className="bg-[#FAF4E8] p-3 border border-[#2B1810]/20 rounded space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span className="opacity-70">HARVEST SPECK</span>
                    <span className="font-bold">{selectedQuickViewProduct.harvest}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">ELEVATION</span>
                    <span className="font-bold">{selectedQuickViewProduct.elevation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">FERMENT REACTION</span>
                    <span className="font-bold">{selectedQuickViewProduct.process}</span>
                  </div>
                </div>

                {/* Add To Cart Selector */}
                <div className="pt-2 space-y-2">
                  <span className="font-oswald text-xs font-bold tracking-widest block text-[#2B1810]">CHOOSE WATER ADAPTER SIZE:</span>
                  <div className="grid grid-cols-3 gap-2">
                    {['Whole Bean', 'Espresso', 'Filter'].map((size) => (
                      <button
                        key={size}
                        onClick={() => handleQuickViewAdd(selectedQuickViewProduct, size)}
                        className="py-1.5 px-2 bg-[#FAF4E8] hover:bg-[#D4652A] hover:text-white transition-all text-xs font-mono font-bold border-2 border-[#2B1810] shadow-[2px_2px_0px_#2B1810] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                      >
                        {size.toUpperCase()} →
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* Embedded bouncy popup styles */}
      <style>{`
        @keyframes bouncy-entrance {
          0% { transform: scale(0.6) rotate(-8deg); opacity: 0; }
          70% { transform: scale(1.05) rotate(2deg); opacity: 1; }
          100% { transform: scale(1) rotate(0); }
        }
        .animate-bouncy-entrance {
          animation: bouncy-entrance 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
    </div>
  );
};

/* INTERNAL STYLED COMPONENT WITH PURE-REACT MOUSE MOVING SHADOW TILT PROPERTIES */
interface ShopCardProps {
  product: Product;
  sizeClass: string;
  texClass: string;
  isFeatured: boolean;
  onSelect: () => void;
  onQuickView: () => void;
}

const ShopCard: React.FC<ShopCardProps> = ({ product, sizeClass, texClass, isFeatured, onSelect, onQuickView }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, s: 1, shadow: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert mouse coordinate relative to element center
    const xPct = (x / rect.width - 0.5) * 2; // -1 to 1
    const yPct = (y / rect.height - 0.5) * 2; // -1 to 1

    // Map to 3D rotation degrees
    setTilt({
      rx: yPct * -12, // Rotate around horizontal axis
      ry: xPct * 12,  // Rotate around vertical axis
      s: 1.03,        // Scale up slight
      shadow: 25,     // Heavy shadow depth
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, s: 1, shadow: 15 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative ${sizeClass} ${texClass} p-5 pb-8 overflow-hidden rounded-xs cursor-pointer select-none`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.s})`,
        boxShadow: `0px ${tilt.shadow}px ${tilt.shadow * 1.5}px rgba(43, 24, 16, 0.25)`,
        transition: 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.15s ease',
      }}
    >
      {/* Absolute coffee ring stain on some random cards */}
      {product.id === 'black-majesty' && (
        <div className="absolute inset-0 bg-coffee-rings pointer-events-none" />
      )}

      {/* Decorative vintage postage elements of scrapbook context */}
      <div className="absolute top-1 left-1.5 flex items-center space-x-1 font-mono text-[8px] text-[#2B1810]/55">
        <span>BATCH {product.harvest.split(' ')[0]}</span>
      </div>

      {/* PRICE BADGE */}
      <div className="absolute top-3 right-3 bg-[#D4652A] text-[#FAF4E8] text-xs font-mono font-bold w-12 h-12 rounded-full border-2 border-[#2B1810] flex items-center justify-center rotate-[15deg] shadow-md group-hover:scale-110 duration-200">
        ${product.price.toFixed(0)}
      </div>

      {/* BEST SELLER Stamp label */}
      {isFeatured && (
        <div className="absolute top-1/2 left-2 z-10 select-none pointer-events-none rotate-[-12deg] bg-red-700/85 text-white border-2 border-white text-[10px] font-mono tracking-widest font-black px-4 py-1.5 shadow">
          {product.badge}
        </div>
      )}

      {/* Core card structures */}
      <div className="relative border border-[#2B1810]/20 bg-white/70 p-4 rounded-xs min-h-[220px] flex flex-col justify-between" onClick={onSelect}>
        
        <div className="space-y-1">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#D4652A] block font-bold">
            {product.origin}
          </span>
          <h2 className="font-slab text-xl tracking-tight leading-none text-[#2B1810]">
            {product.name}
          </h2>
          <p className="font-serif text-xs text-[#2B1810]/75 line-clamp-2 italic mt-1 font-medium">
            "{product.description}"
          </p>
        </div>

        {/* High-fidelity Vector Representation of Coffee Bag */}
        <div className="my-4 flex justify-center py-2 h-32 relative">
          <div 
            className="w-20 h-28 border border-[#2B1810] rounded-sm shadow-md transition-all duration-300 relative"
            style={{ backgroundColor: product.bagColor }}
          >
            {/* Stamp label sticker */}
            <div 
              className="mt-3 bg-white border border-[#2B1810] p-1 mx-2 text-center rounded-xs"
              style={{ backgroundColor: product.labelColor }}
            >
              <div className="font-slab text-[8px] leading-none text-[#2B1810] truncate mt-0.5">{product.name}</div>
            </div>
            <div className="absolute bottom-1 left-0 right-0 text-[6px] font-mono text-center text-[#2B1810]/50">
              DIRECT 2026
            </div>
          </div>
        </div>

        {/* Small descriptors block */}
        <div className="space-y-1.5 border-t border-dashed border-[#2B1810]/40 pt-2 font-mono text-[10px] text-[#2B1810]/70">
          <div className="flex justify-between">
            <span>FERMENTATION</span>
            <span className="font-bold text-[#2B1810]">{product.process}</span>
          </div>
          <div className="flex justify-between">
            <span>TASTING KEY</span>
            <span className="font-bold text-[#2B1810] truncate max-w-[120px]">{product.flavorNotes[0]} & {product.flavorNotes[1]}</span>
          </div>
        </div>

      </div>

      {/* QUICK VIEW & DETAILS HOVER COllISION PANEL */}
      <div className="absolute bottom-4 left-6 right-6 flex space-x-2.5 z-10 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onQuickView();
          }}
          className="flex-1 bg-[#FAF4E8] text-[#2B1810] py-2 px-3 hover:bg-[#C9A227] hover:text-[#2B1810] font-oswald text-xs font-bold tracking-wider uppercase border-2 border-[#2B1810] shadow-[2px_2px_0px_#2B1810] flex items-center justify-center space-x-1.5 cursor-pointer"
        >
          <Eye size={12} />
          <span>QUICK SECTOR SCAN</span>
        </button>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="flex-1 bg-[#D4652A] text-white py-2 px-3 hover:bg-[#2B1810] font-oswald text-xs font-bold tracking-wider uppercase border-2 border-[#2B1810] shadow-[2px_2px_0px_#2B1810] flex items-center justify-center space-x-1.5 cursor-pointer"
        >
          <ShoppingBag size={12} />
          <span>STORY DETAIL</span>
        </button>
      </div>

    </div>
  );
};
