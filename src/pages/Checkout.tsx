import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Landmark, Award, ShieldCheck, CheckCircle, Ticket } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, clearCart, setCurrentPage } = useApp();
  const checkoutDetails = { fullName: 'Sample Guest', address: '1 Coffee Lane', city: 'Demo City', email: 'guest@example.com' };
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isFreeExpress = cartTotal >= 50;
  const shippingCharge = isFreeExpress || cart.length === 0 ? 0 : 4.95;
  const totalAmount = cartTotal + shippingCharge;

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2); window.scrollTo(0, 0);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3); window.scrollTo(0, 0);
  };

  const handleFinish = () => {
    clearCart();
    setCurrentPage('home');
  };

  if (!cart.length) return (
    <div className="p-10 text-center">
      <h1 className="font-slab text-2xl">Your sample cart is empty.</h1>
      <button className="underline mt-5" onClick={() => setCurrentPage('shop')}>Explore coffees</button>
    </div>
  );

  return (
    <div className="bg-[#FAF4E8] text-[#2B1810] min-h-screen pb-20 pt-8 px-4 md:px-8 relative overflow-hidden">
      
      {/* Absolute vintage stamp backdrop details */}
      <div className="absolute top-12 left-12 w-20 h-20 border-2 border-[#D4652A]/20 rounded-full flex items-center justify-center -rotate-12 pointer-events-none">
        <span className="text-[6px] font-mono opacity-15">CUSTOMS CLEARED DEPT</span>
      </div>

      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* PROGRESS STEPPER INDICTORS (Vintage Stamps being postmarked) */}
        <div className="flex justify-center space-x-2 md:space-x-12 relative py-4 border-b-2 border-dashed border-[#2B1810]/20 pb-8">
          
          {[
            { s: 1, label: 'POSTCARD', icon: <Mail size={16} /> },
            { s: 2, label: 'REVIEW', icon: <Landmark size={16} /> },
            { s: 3, label: 'CERTIFICATE', icon: <Award size={16} /> }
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
            <div className="hidden lg:flex absolute top-4 right-4 w-16 h-20 bg-amber-100 rounded border-2 border-dashed border-[#2B1810] shadow-sm rotate-[12deg] flex-col items-center justify-center p-1 z-10 pointer-events-none select-none">
              <span className="font-oswald text-[7px] text-[#D4652A] font-bold text-center leading-none">POST COFFEE DEPT</span>
              <div className="text-sm mt-1">☕</div>
              <span className="font-mono text-[8px] font-bold mt-1 text-[#2B1810]">STAGE 1</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column of postcard: Message lines */}
              <div className="md:col-span-7 space-y-4 pr-0 md:pr-6 border-r-0 md:border-r-2 border-dashed border-[#2B1810]/20">
                <h1 className="font-slab text-2xl">A postcard from Grind</h1>
                <p className="font-serif">This is a sample checkout. No payment or delivery will take place.</p>
                <address className="bg-lined-paper border p-6 font-mono not-italic leading-7">
                  {checkoutDetails.fullName}<br />{checkoutDetails.address}<br />{checkoutDetails.city}<br />{checkoutDetails.email}
                </address>
                <button type="button" className="underline" onClick={() => setCurrentPage('shop')}>Continue shopping</button>
              </div>

              {/* Right Column of postcard: Address lines and order summary */}
              <div className="md:col-span-5 flex flex-col justify-between pt-6 md:pt-0 pl-0 md:pl-4 space-y-6 relative">
                
                <div className="space-y-4">
                  <span className="font-marker text-[#C9A227] text-md block rotate-2">YOUR SAMPLE RECEIPT</span>
                  
                  {/* Ledger lines */}
                  <div className="border border-[#2B1810] rounded bg-[#FAF4E8] p-4 text-[#2B1810] text-xs font-mono space-y-1.5 relative">
                    <span className="text-[10px] font-bold text-orange-grind block border-b border-[#2B1810]/20 pb-1">BAG SUMMARY</span>
                    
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
                  REVIEW DEMO →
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
              <span className="font-mono text-[6px] text-red-700/60 font-bold">SAMPLE</span>
            </div>

            <div className="space-y-6">
              <div className="border-b-2 border-[#2B1810] pb-2 flex justify-between items-baseline">
                <div>
                  <span className="font-marker text-[#D4652A] text-lg block">GRIND COFFEE CO.</span>
                  <h2 className="font-slab text-xl tracking-tight text-[#2B1810]">
                    Review your sample order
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

              <div className="space-y-3 bg-white/80 p-5 font-mono">
                {cart.map(({product,grindSize,quantity}) => (
                  <p className="flex justify-between gap-4" key={product.id + grindSize}>
                    <span>{quantity} × {product.name} · {grindSize}</span>
                    <span>${(quantity * product.price).toFixed(2)}</span>
                  </p>
                ))}
                <p>Sample delivery: ${shippingCharge.toFixed(2)}</p>
                <p className="font-bold">Sample total: ${totalAmount.toFixed(2)}</p>
                <p className="flex items-center gap-2"><ShieldCheck size={20}/> No card needed. Nothing will be charged or shipped.</p>
              </div>
              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#D4652A] hover:bg-espresso-grind hover:text-white border-2 border-[#2B1810] font-oswald text-xs font-bold px-8 py-3.5 tracking-widest uppercase transition-all shadow-[4px_4px_0px_#2B1810] cursor-pointer"
                >
                  COMPLETE DEMO →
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
              You finished the demo! No order was placed, no payment was taken and no email was sent.
            </p>

            {/* Order summary coordinates list */}
            <div className="max-w-md mx-auto bg-white/70 p-4 border border-[#2B1810]/20 rounded font-mono text-[11px] text-left space-y-1.5 shadow-inner">
              <div className="font-bold text-[#D4652A] border-b border-[#2B1810]/15 pb-1.5 uppercase flex justify-between">
                <span>SAMPLE RECEIPT</span>
                <span>DEMO ONLY</span>
              </div>
              <div>OWNER: <span className="font-bold">{checkoutDetails.fullName || 'leon'}</span></div>
              <div>COORDINATES: <span className="font-bold">{checkoutDetails.address}, {checkoutDetails.city}</span></div>
              <div>EMAIL PORT: <span className="font-bold">{checkoutDetails.email}</span></div>
              <div className="border-t border-dashed border-[#2B1810]/20 pt-1.5 mt-2 flex justify-between font-bold text-[#2B1810]">
                <span>SAMPLE TOTAL:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Tickets */}
            <div className="max-w-xs mx-auto border-2 border-[#2B1810] bg-[#FFFBF9] p-2 rotate-[1deg] shadow flex items-center justify-between font-mono text-xs">
              <Ticket className="text-[#D4652A] rotate-[-12deg]" size={20} />
              <span className="font-bold tracking-widest text-[#2B1810]">TICKET ID: GR-DEMO</span>
              <div className="h-4 w-[1px] bg-gray-400 border-r border-[#2B1810]/20" />
            </div>

            <div className="pt-4">
              <button
                onClick={handleFinish}
                className="bg-[#D4652A] hover:bg-[#2B1810] text-[#FAF4E8] transition-all py-3.5 px-8 outline-2 outline-[#2B1810] font-slab text-sm font-bold tracking-widest uppercase rotate-[-1deg] shadow-[4px_4px_0px_#2B1810] active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
              >
                FINISH DEMO & RETURN HOME
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
