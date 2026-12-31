import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Plus, Minus, Trash2, Thermometer } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, updateCartQuantity, removeFromCart, setCurrentPage } = useApp();

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isFreeShipping = subtotal >= 50;
  const shippingProgress = Math.min((subtotal / 50) * 100, 100);

  const handleCheckoutClick = () => {
    onClose();
    setCurrentPage('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#2B1810]/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-kraft-paper text-[#2B1810] flex flex-col shadow-2xl relative border-l-4 border-[#D4652A]">
          
          {/* Aesthetic Clip graphics holding the receipt in place */}
          <div className="absolute top-1 right-20 w-8 h-4 bg-slate-500 rounded-t-sm border border-slate-700 opacity-90 shadow rotate-12 flex items-center justify-center font-mono text-[6px] text-white">
            CL-1
          </div>

          {/* Drawer Header */}
          <div className="p-6 border-b-2 border-dashed border-[#2B1810]/30 flex justify-between items-center bg-[#D4652A]/10">
            <div className="rotate-[-1deg]">
              <h2 className="font-slab text-xl text-[#2B1810] tracking-wide">YOUR ROAST LEDGER</h2>
              <p className="font-mono text-xs text-[#2B1810]/70">RECEIPT ID: #GR-{Math.floor(subtotal * 123)}</p>
            </div>
            <button 
              aria-label="Close cart" onClick={onClose}
              className="p-1 hover:bg-[#2B1810]/10 rounded border border-[#2B1810]/30 mr-2"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* Thermo Progress Bar (Coffee Thermometer) */}
            <div className="bg-[#FAF4E8] p-4 border-2 border-[#2B1810] shadow-[3px_3px_0px_#2B1810] relative overflow-hidden rotate-[1deg]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-1.5">
                  <Thermometer size={18} className="text-[#D4652A]" />
                  <span className="font-oswald text-xs tracking-wider uppercase font-bold text-[#D4652A]">
                    SHIPPING TEMPERATURE
                  </span>
                </div>
                <span className="font-mono text-xs font-bold">
                  {isFreeShipping ? 'BOILING (FREE SERVICE)' : `$${(50 - subtotal).toFixed(2)} AWAY`}
                </span>
              </div>
              
              {/* Coffee Thermometer Tube */}
              <div className="h-6 w-full bg-[#E5D7BF] rounded-full border border-[#2B1810] overflow-hidden relative">
                <div 
                  className="h-full bg-gradient-to-r from-[#2B1810] via-[#D4652A] to-[#C9A227] transition-all duration-500 relative"
                  style={{ width: `${shippingProgress}%` }}
                >
                  {/* Floating heat waves in fluid */}
                  <span className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%2210%22%3E%3Cpath d=%22M0 10 Q2.5 5 0 0 T0-10%22 fill=%22none%22 stroke=%22rgba(255,255,255,0.2)%22 stroke-width=%221%22/%3E%3C/svg%3E')] opacity-30 animate-drift-bg" />
                </div>
              </div>
              <p className="font-serif text-[11px] mt-1 text-[#2B1810]/70 italic">
                Free shipping unlocks at $50.00. Keep pouring the beans.
              </p>
            </div>

            {cart.length === 0 ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-orange-grind/10 flex items-center justify-center border-2 border-dashed border-[#D4652A] rotate-6 animate-perpetual-2">
                  <div className="text-xl">☕</div>
                </div>
                <div>
                  <h3 className="font-slab text-md text-[#2B1810]">YOUR SAC HAS NO BEANS</h3>
                  <p className="font-mono text-xs text-[#2B1810]/60 max-w-[200px] mx-auto mt-1">Explore our roasts and pick a rebellion to bag.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item, i) => {
                  const itemPrice = item.product.price * item.quantity;
                  return (
                    <div 
                      key={`${item.product.id}-${item.grindSize}`}
                      className="bg-[#FFFDF9] border-b-4 border-r-2 border-[#2B1810] shadow-[2px_2px_0px_rgba(43,24,16,0.15)] flex flex-col p-4 relative overflow-hidden rotate-[-0.5deg]"
                      style={{
                        transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 0.8}deg)`
                      }}
                    >
                      {/* Torn edges receipt bottom styling utilizing pure CSS repeating gradient */}
                      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[linear-gradient(135deg,transparent_3px,#2B1810_3px),linear-gradient(225deg,transparent_3px,#2B1810_3px)] bg-[size:6px_6px]" />

                      {/* Top vintage stamp annotation */}
                      <span className="absolute top-2 right-2 font-mono text-[9px] px-1 bg-[#C9A227]/20 border border-[#C9A227]/50 rounded text-[#C9A227] tracking-wider uppercase">
                        {item.grindSize}
                      </span>

                      {/* Product Name in Typewriter font */}
                      <h4 className="font-mono font-bold text-sm tracking-tight text-[#2B1810] pr-16">
                        {item.product.name}
                      </h4>
                      <p className="font-serif text-[11px] text-[#2B1810]/70 italic mt-0.5">{item.product.origin}</p>

                      <div className="mt-3 flex items-center justify-between">
                        
                        {/* Mechanical Counter quantities layout */}
                        <div className="flex items-center border border-[#2B1810] bg-[#FAF4E8] rounded overflow-hidden shadow-sm">
                          <button
                            aria-label="Decrease quantity" onClick={() => updateCartQuantity(item.product.id, item.grindSize, item.quantity - 1)}
                            className="bg-[#2B1810]/5 hover:bg-[#2B1810]/15 px-2 py-1 text-xs font-bold transition-colors"
                          >
                            <Minus size={11} />
                          </button>
                          
                          {/* Vintage Dial Cell */}
                          <div className="px-2.5 py-1 font-mono font-bold text-xs bg-[#2B1810] text-[#F5E6C8] border-x border-[#2B1810] text-center min-w-[24px]">
                            {item.quantity}
                          </div>

                          <button
                            aria-label="Increase quantity" onClick={() => updateCartQuantity(item.product.id, item.grindSize, item.quantity + 1)}
                            className="bg-[#2B1810]/5 hover:bg-[#2B1810]/15 px-2 py-1 text-xs font-bold transition-colors"
                          >
                            <Plus size={11} />
                          </button>
                        </div>

                        {/* Price Details */}
                        <div className="flex items-center space-x-2.5">
                          <span className="font-mono text-xs text-[#2B1810]/60 mr-2">
                            ${item.product.price.toFixed(2)} ea
                          </span>
                          <span className="font-mono text-sm tracking-widest font-black bg-[#D4652A]/10 px-1.5 py-0.5 border border-[#D4652A] rounded">
                            ${itemPrice.toFixed(2)}
                          </span>

                          <button
                            aria-label="Remove from cart" onClick={() => removeFromCart(item.product.id, item.grindSize)}
                            className="text-red-700 hover:text-red-900 duration-150 p-1"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      
                    </div>
                  );
                })}
              </div>
            )}

            {/* Simulated Stamp details */}
            <div className="border border-dashed border-[#2B1810]/20 p-4 text-center text-xs font-mono text-[#2B1810]/40 flex flex-col items-center justify-center rotate-[2deg] rounded-sm">
              <div>STAMP CERTIFIED DIRECT TRADE</div>
              <div className="text-[10px] mt-0.5">ROASTED IN THE EAST WITH OPEN WOODFIRES</div>
            </div>

          </div>

          {/* Drawer Footer with calculation receipts */}
          <div className="p-6 bg-[#2B1810] text-[#F5E6C8] border-t-4 border-[#C9A227] space-y-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#F5E6C8]/70">
                <span>SUBTOTAL RECEIPTS</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#F5E6C8]/70">
                <span>ESTIMATED FREIGHT</span>
                <span>{!cart.length ? '$0.00' : isFreeShipping ? 'FREE EXPRESS' : '$4.95'}</span>
              </div>
              <div className="border-t border-[#F5E6C8]/20 my-2 pt-2 flex justify-between text-base font-bold text-[#C9A227]">
                <span>DEMO TOTAL</span>
                <span>${(subtotal + (isFreeShipping || cart.length === 0 ? 0 : 4.95)).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckoutClick}
              disabled={cart.length === 0}
              className="w-full bg-[#D4652A] text-white disabled:bg-gray-500 hover:bg-[#c3501a] transition-all py-3 border-2 border-[#F5E6C8] uppercase font-oswald text-sm font-bold tracking-widest relative group cursor-pointer disabled:cursor-not-allowed shadow-[0px_0px_15px_rgba(212,101,42,0.4)] hover:shadow-[0px_0px_25px_rgba(212,101,42,0.7)] animate-pulse-slow"
            >
              DEMO CHECKOUT →
            </button>
          </div>

        </div>
      </div>
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { box-shadow: 0 0 10px rgba(212, 101, 42, 0.4); }
          50% { box-shadow: 0 0 20px rgba(212, 101, 42, 0.8); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s infinite;
        }
      `}</style>
    </div>
  );
};
