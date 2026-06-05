import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Landmark, Award, ShieldCheck, CheckCircle, Ticket } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, checkoutDetails, updateCheckoutDetails, clearCart, setCurrentPage } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isFreeExpress = cartTotal >= 50;
  const shippingCharge = isFreeExpress || cart.length === 0 ? 0 : 4.95;
  const totalAmount = cartTotal + shippingCharge;

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleFinish = () => {
    clearCart();
    setCurrentPage('home');
  };

  return (
    <div className="bg-[#FAF4E8] text-[#2B1810] min-h-screen pb-20 pt-8 px-4 md:px-8 relative overflow-hidden">
      
      {/* Absolute vintage stamp backdrop details */}
      <div className="absolute top-12 left-12 w-20 h-20 border-2 border-[#D4652A]/20 rounded-full flex items-center justify-center -rotate-12 pointer-events-none">
        <span className="text-[6px] font-mono opacity-15">CUSTOMS CLEARED DEPT</span>
      </div>

      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* PROGRESS STEPPER INDICTORS (Vintage Stamps being postmarked) */}
        <div className="flex justify-center space-x-6 md:space-x-12 relative py-4 border-b-2 border-dashed border-[#2B1810]/20 pb-8">
          
          {[
            { s: 1, label: 'POSTCARD DESTINATION', icon: <Mail size={16} /> },
            { s: 2, label: 'LEDGER CREDIT CO.', icon: <Landmark size={16} /> },
            { s: 3, label: 'CONFIRMED APPRECIATION', icon: <Award size={16} /> }
          ].map((item) => {
            const isCompleted = step > item.s;
            const isCurrent = step === item.s;
            
            return (
              <div 
                key={item.s}
                className="flex flex-col items-center relative"
              >
                {/* Physical Postage-stamp edge shape */}
                <div 
                  className={`w-14 h-16 border-2 border-dashed flex items-center justify-center relative transition-all duration-300 ${
                    isCompleted || isCurrent
                      ? 'bg-[#EADCC2] border-[#D4652A] scale-105 shadow-md'
                      : 'bg-white border-gray-300 opacity-50'
                  }`}
                  style={{
                    borderRadius: '4px',
                    // Stamp scalloped perimeter effect
                    outline: '3.5px dashed #2B1810',
                    outlineOffset: '-5px'
                  }}
                >
                  {isCompleted ? (
                    /* Ink postmark Stamp Overlay */
                    <div className="absolute inset-0 bg-[#9E201B]/20 rounded flex items-center justify-center rotate-[-12deg] border border-[#9E201B] border-dashed m-1">
                      <span className="font-mono text-[7px] font-black uppercase text-[#9E201B]/90 tracking-tighter">PASSED</span>
                    </div>
                  ) : null}

                  <div className="text-[#2B1810]">{item.icon}</div>
                  <span className="absolute bottom-1 right-1 font-mono text-[7px] font-bold text-[#D4652A]">
                    {item.s}c
                  </span>
                </div>

                <span className="font-mono text-[9px] font-black text-[#2B1810] mt-2 text-center tracking-tighter max-w-[90px] uppercase">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* STEP 1: POSTCARD FORM shipping */}
        {step === 1 && (
          <form 
            onSubmit={handleNextStep1}
            className="bg-[#FFFDF9] border-2 border-[#2B1810] p-6 md:p-10 shadow-2xl relative rotate-[-0.5deg]"
            style={{
              backgroundImage: "radial-gradient(circle at 100% 100%, #FAF4E8 20%, transparent 20%)"
            }}
          >
            {/* Stamp sticker on the top right of postcard */}
            <div className="absolute top-4 right-4 w-16 h-20 bg-amber-100 rounded border-2 border-dashed border-[#2B1810] shadow-sm rotate-[12deg] flex flex-col items-center justify-center p-1 z-10 pointer-events-none select-none">
              <span className="font-oswald text-[7px] text-[#D4652A] font-bold text-center leading-none">POST COFFEE DEPT</span>
              <div className="text-sm mt-1">☕</div>
              <span className="font-mono text-[8px] font-bold mt-1 text-[#2B1810]">STAGE 1</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column of postcard: Message lines */}
              <div className="md:col-span-7 space-y-4 pr-0 md:pr-6 border-r-0 md:border-r-2 border-dashed border-[#2B1810]/20">
                <span className="font-marker text-[#C9A227] text-lg block rotate-[-1deg]">POSTCARD EXPEDITION TO:</span>
                <p className="font-serif text-xs italic text-[#2B1810]/70 translate-y-[-5px]">
                  "Fill out your direct-trade coordinates in the rows below to direct our dispatchers."
                </p>

                <div className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">Full Name of Recipient</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Leon Skywalker"
                      value={checkoutDetails.fullName}
                      onChange={(e) => updateCheckoutDetails({ fullName: e.target.value })}
                      className="w-full bg-[#FAF4E8] border-2 border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">Street Address Description</label>
                    <input 
                      type="text" 
                      required
                      placeholder="12 Hackney Roastery Lane"
                      value={checkoutDetails.address}
                      onChange={(e) => updateCheckoutDetails({ address: e.target.value })}
                      className="w-full bg-[#FAF4E8] border-2 border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">City</label>
                      <input 
                        type="text" 
                        required
                        placeholder="London"
                        value={checkoutDetails.city}
                        onChange={(e) => updateCheckoutDetails({ city: e.target.value })}
                        className="w-full bg-[#FAF4E8] border-2 border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">Postal Code</label>
                      <input 
                        type="text" 
                        required
                        placeholder="E2 8NS"
                        value={checkoutDetails.postalCode}
                        onChange={(e) => updateCheckoutDetails({ postalCode: e.target.value })}
                        className="w-full bg-[#FAF4E8] border-2 border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">Country</label>
                      <input 
                        type="text" 
                        required
                        placeholder="United Kingdom"
                        value={checkoutDetails.country}
                        onChange={(e) => updateCheckoutDetails({ country: e.target.value })}
                        className="w-full bg-[#FAF4E8] border-2 border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">Email Notification Path</label>
                      <input 
                        type="email" 
                        required
                        placeholder="leon@grind.com"
                        value={checkoutDetails.email}
                        onChange={(e) => updateCheckoutDetails({ email: e.target.value })}
                        className="w-full bg-[#FAF4E8] border-2 border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column of postcard: Address lines and order summary */}
              <div className="md:col-span-5 flex flex-col justify-between pt-6 md:pt-0 pl-0 md:pl-4 space-y-6 relative">
                
                <div className="space-y-4">
                  <span className="font-marker text-[#C9A227] text-md block rotate-2">LEDGER RECEIPT DUE:</span>
                  
                  {/* Ledger lines */}
                  <div className="border border-[#2B1810] rounded bg-[#FAF4E8] p-4 text-[#2B1810] text-xs font-mono space-y-1.5 relative">
                    <span className="text-[10px] font-bold text-orange-grind block border-b border-[#2B1810]/20 pb-1">BILLABLE FREIGHT SPECS</span>
                    
                    {cart.map((item) => (
                      <div key={`${item.product.id}-${item.grindSize}`} className="flex justify-between font-mono text-[10px] opacity-80">
                        <span className="truncate max-w-[120px]">{item.product.name} x {item.quantity}</span>
                        <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}

                    <div className="border-t border-dashed border-[#2B1810]/30 pt-1.5 mt-2 space-y-1 text-[11px] font-bold">
                      <div className="flex justify-between text-[#2B1810]/60">
                        <span>FREIGHT CHARGE:</span>
                        <span>{isFreeExpress ? 'FREE' : `$${shippingCharge.toFixed(2)}`}</span>
                      </div>
                      <div className="flex justify-between text-[#D4652A]">
                        <span>TOTAL DUE:</span>
                        <span>${totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4652A] hover:bg-[#2B1810] text-white transition-all py-3 border-2 border-[#2B1810] uppercase font-oswald text-xs font-bold tracking-widest relative cursor-pointer shadow-[3px_3px_0px_#2B1810] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  SECURE PAYMENT STAMP →
                </button>
              </div>

            </div>
          </form>
        )}

        {/* STEP 2: OLD LEDGER payment */}
        {step === 2 && (
          <form 
            onSubmit={handleNextStep2}
            className="bg-graph-paper border-2 border-[#2B1810] p-6 md:p-10 shadow-2xl relative rotate-[0.5deg]"
          >
            {/* Postmark stamp */}
            <div className="absolute top-4 right-4 w-12 h-12 border border-dashed border-red-700/40 rounded-full flex items-center justify-center pointer-events-none rotate-6">
              <span className="font-mono text-[6px] text-red-700/60 font-bold">CREDIT SECURED</span>
            </div>

            <div className="space-y-6">
              <div className="border-b-2 border-[#2B1810] pb-2 flex justify-between items-baseline">
                <div>
                  <span className="font-marker text-[#D4652A] text-lg block">ACCOUNTING JOURNAL DEPT:</span>
                  <h2 className="font-slab text-xl tracking-tight text-[#2B1810]">
                    LEDGER SPREADCREDIT & INK SIGN
                  </h2>
                </div>
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="font-mono text-[10px] text-red-700 hover:underline cursor-pointer flex items-center"
                >
                  ← RETURN TO STEP 1
                </button>
              </div>

              <p className="font-serif text-xs text-[#2B1810]/80 italic">
                "Enter card numbers exactly into ledger cells below. All transactions are securely routed with end-to-end sandbox locks."
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                
                <div className="sm:col-span-8 space-y-1">
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">CARDHOLDER LEGAL NAME</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Leon S. Kennedy"
                    value={checkoutDetails.cardName}
                    onChange={(e) => updateCheckoutDetails({ cardName: e.target.value })}
                    className="w-full bg-[#FFFDF9] border border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-[#FAF4E8] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">SECURE PIN (CVV)</label>
                  <input 
                    type="password" 
                    maxLength={4}
                    required
                    placeholder="***"
                    value={checkoutDetails.cvv}
                    onChange={(e) => updateCheckoutDetails({ cvv: e.target.value })}
                    className="w-full bg-[#FFFDF9] border border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-[#FAF4E8] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-8 space-y-1">
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">CREDIT CARD NUMBERS</label>
                  <input 
                    type="text" 
                    required
                    maxLength={19}
                    placeholder="4000 1234 5678 9010"
                    value={checkoutDetails.cardNumber}
                    onChange={(e) => updateCheckoutDetails({ cardNumber: e.target.value })}
                    className="w-full bg-[#FFFDF9] border border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-[#FAF4E8] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#2B1810]">EXPIRING DATE</label>
                  <input 
                    type="text" 
                    required
                    placeholder="12/28"
                    value={checkoutDetails.expiry}
                    onChange={(e) => updateCheckoutDetails({ expiry: e.target.value })}
                    className="w-full bg-[#FFFDF9] border border-[#2B1810] px-3 py-2 font-mono text-xs focus:bg-[#FAF4E8] focus:outline-none"
                  />
                </div>

              </div>

              {/* Security seal stamp */}
              <div className="p-4 bg-orange-grind/5 border border-dashed border-[#D4652A] rounded flex items-center space-x-3.5">
                <ShieldCheck className="text-orange-grind flex-shrink-0" size={24} />
                <span className="font-mono text-[10px] text-[#2B1810]/70 italic leading-tight">
                  Secure cryptographic ledger entry. No actual credentials or personal details are persistently written outside local cache memory buffers. Encrypted SSL standard.
                </span>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#D4652A] hover:bg-espresso-grind hover:text-white border-2 border-[#2B1810] font-oswald text-xs font-bold px-8 py-3.5 tracking-widest uppercase transition-all shadow-[4px_4px_0px_#2B1810] cursor-pointer"
                >
                  AUTHORIZE TRANSACTION & SEND COFFEE →
                </button>
              </div>

            </div>
          </form>
        )}

        {/* STEP 3: CERTIFICATE CONFIRMATION award */}
        {step === 3 && (
          <div 
            className="bg-parchment-paper border-8 border-double border-[#C9A227] p-8 md:p-12 shadow-2xl relative text-center space-y-8 select-none"
            style={{
              outline: '4px solid #2B1810',
              outlineOffset: '-12px'
            }}
          >
            {/* Seal Graphic corner */}
            <div className="absolute top-4 right-4 z-10 w-24 h-24 bg-[#9E201B] border-4 border-dashed border-white/20 rounded-full flex flex-col items-center justify-center rotate-12 shadow animate-perpetual-2 pointer-events-none">
              <CheckCircle size={20} className="text-white mb-0.5" />
              <span className="font-mono text-[7px] text-white font-black uppercase text-center leading-none">APPROVED STATION 1</span>
            </div>

            <div className="space-y-3">
              <span className="font-marker text-[#9E201B] text-xl block rotate-[-1deg]">☆ CERTIFICATE OF APPRECIATION ☆</span>
              <h1 className="font-slab text-3xl sm:text-5xl text-[#2B1810] tracking-tight leading-none uppercase">
                COFFEE OBSESSIVE MERIT
              </h1>
              <div className="w-1/3 h-[2px] bg-[#2B1810] mx-auto opacity-30 my-4" />
            </div>

            <p className="font-serif text-sm leading-relaxed text-[#2B1815] max-w-xl mx-auto italic">
              "This document officially honors {checkoutDetails.fullName || 'Citizen Leon'} as a certified coffee obsessive. For choosing raw wild wood-fired blends, unaligned grits, and rejecting the beige minimal dictatorship, you are awarded this dispatch of premium caffeine fuel."
            </p>

            {/* Order summary coordinates list */}
            <div className="max-w-md mx-auto bg-white/70 p-4 border border-[#2B1810]/20 rounded font-mono text-[11px] text-left space-y-1.5 shadow-inner">
              <div className="font-bold text-[#D4652A] border-b border-[#2B1810]/15 pb-1.5 uppercase flex justify-between">
                <span>COORD SHIPPING STATS:</span>
                <span>DESTINATION COMPLETED</span>
              </div>
              <div>OWNER: <span className="font-bold">{checkoutDetails.fullName || 'leon'}</span></div>
              <div>COORDINATES: <span className="font-bold">{checkoutDetails.address}, {checkoutDetails.city}</span></div>
              <div>EMAIL PORT: <span className="font-bold">{checkoutDetails.email}</span></div>
              <div className="border-t border-dashed border-[#2B1810]/20 pt-1.5 mt-2 flex justify-between font-bold text-[#2B1810]">
                <span>TOTAL FREIGHT BILLED:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Tickets */}
            <div className="max-w-xs mx-auto border-2 border-[#2B1810] bg-[#FFFBF9] p-2 rotate-[1deg] shadow flex items-center justify-between font-mono text-xs">
              <Ticket className="text-[#D4652A] rotate-[-12deg]" size={20} />
              <span className="font-bold tracking-widest text-[#2B1810]">TICKET ID: #GR-{Math.floor(Math.random() * 900000 + 100000)}</span>
              <div className="h-4 w-[1px] bg-gray-400 border-r border-[#2B1810]/20" />
            </div>

            <div className="pt-4">
              <button
                onClick={handleFinish}
                className="bg-[#D4652A] hover:bg-[#2B1810] text-[#FAF4E8] transition-all py-3.5 px-8 outline-2 outline-[#2B1810] font-slab text-sm font-bold tracking-widest uppercase rotate-[-1deg] shadow-[4px_4px_0px_#2B1810] active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
              >
                CONFIRM AWARD & RETURN HOME
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
