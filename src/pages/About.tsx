import React, { useState, useEffect } from 'react';
import { Compass, Gift, Coffee, Globe, ArrowRight, Plane, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#FAF4E8] text-[#2B1810] overflow-hidden min-h-screen">
      
      {/* FULL VEWPORT COLLAGE HEAD ZONE */}
      <section className="relative min-h-[60vh] bg-[#2B1810] text-[#F5E6C8] flex flex-col justify-center items-center px-4 py-16 border-b-8 border-[#D4652A] overflow-hidden select-none">
        
        {/* Parallax Stamps */}
        <div 
          className="absolute top-10 left-10 md:left-24 w-24 h-24 border border-[#FAF4E8]/20 rounded-full flex items-center justify-center -rotate-12"
          style={{ transform: `translateY(${scrollY * 0.1}px) rotate(-12deg)` }}
        >
          <span className="font-mono text-[8px] opacity-30">GRIND PASSPORT APPROVED</span>
        </div>

        <div 
          className="absolute bottom-12 right-12 w-28 h-28 bg-[#9E201B] border-4 border-double border-white/20 rounded-full flex flex-col items-center justify-center rotate-[15deg] shadow-lg animate-perpetual-2"
          style={{ transform: `translateY(${scrollY * -0.15}px) rotate(15deg)` }}
        >
          <Compass className="text-[#FAF4E8]/80 mb-1" size={24} />
          <span className="font-oswald text-[9px] text-[#FAF4E8] tracking-widest text-center leading-none">THE ETHOS DIARY</span>
        </div>

        <div className="text-center space-y-4 max-w-2xl relative z-10">
          <span className="font-marker text-[#C9A227] text-xl rotate-[-2deg] block">CULTIVATE REBEL TACTICS</span>
          <h1 className="font-slab text-4xl sm:text-6xl uppercase tracking-tighter leading-none text-[#F5E6C8] distressed-white-shadow">
            WORLD TRAVELING OCCULT OBSTACLE
          </h1>
          <p className="font-serif text-sm md:text-base italic text-[#F5E6C8]/75 max-w-lg mx-auto">
            "We do not buy beans over commercial telephone brokers. We pack our bags, sleep under wire beds, and harvest real elderberry yeasts on location."
          </p>
        </div>

        {/* Torn edge banner */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-[linear-gradient(45deg,transparent_4px,#D4652A_4px),linear-gradient(135deg,transparent_4px,#D4652A_4px)] bg-[size:8px_8px]" />
      </section>

      {/* DETAILED DESTINATIONS COLLAGE */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 space-y-32">
        
        {/* DESTINATION 1: YIRGACHEFFE, ETHIOPIA */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
          
          {/* Parallax graphics floating stamp */}
          <div 
            className="absolute -top-12 -left-6 z-10 w-28 h-20 bg-orange-100 rounded border-2 border-dashed border-[#D4652A] shadow rotate-6 p-2 flex flex-col justify-between hidden md:flex"
            style={{ transform: `translateY(${scrollY * -0.06}px) rotate(6deg)` }}
          >
            <span className="font-mono text-[7px] text-[#D4652A]">AIRPORT PORT ENTRY</span>
            <Plane size={15} className="text-[#D4652A] mx-auto" />
            <span className="font-mono text-[8px] font-bold text-center">ETHIOPIA ADDIS ABABA</span>
          </div>

          <div className="lg:col-span-6 relative z-10">
            {/* Paperclip */}
            <div className="absolute -top-3.5 left-20 w-4 h-10 border border-slate-400 bg-slate-300 rounded-full z-20 pointer-events-none" />
            
            <div className="bg-[#FFFDF9] p-4 border-2 border-[#2B1810] shadow-[5px_5px_0px_#2B1810] rotate-[-1deg]">
              <div className="h-64 sm:h-96 w-full overflow-hidden relative border border-[#2B1810]">
                <img 
                  src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=800"
                  alt="Ethiopia Coffee Fields"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter saturate-50 contrast-125"
                />
                <div className="absolute top-3 right-3 bg-red-700 text-white font-mono text-[8px] font-black tracking-widest px-2.5 py-1 rotate-[8deg]">
                  STATION YIRGA #9
                </div>
              </div>
            </div>
          </div>

          <div 
            className="lg:col-span-6 space-y-4"
            style={{ transform: `translateY(${scrollY * 0.03}px)` }}
          >
            <div className="flex items-center space-x-2 font-mono text-xs text-[#D4652A]">
              <span>PASSPORT EXPEDITION I</span>
              <span>•</span>
              <span>ALTITUDE 2100M</span>
            </div>
            <h2 className="font-slab text-3xl md:text-4xl text-[#2B1810] leading-none">
              THE YEAST HUNTS OF GEDEO
            </h2>
            <p className="font-serif text-sm leading-relaxed text-[#2B1810]/80">
              In 2024, Leon slept in Gedeo, sleeping high under raised mesh drying beds to record temperature micro-deltas. We discovered natural wild elderberries holding native strain molds that triggered phenomenal anaerobic gas reactions.
            </p>
            
            {/* Ticket replica snippet */}
            <div className="bg-kraft-paper p-4 border border-dashed border-[#2B1810]/40 rounded font-mono text-xs rotate-[1deg] space-y-1 shadow-md">
              <div className="flex justify-between border-b border-[#2B1810]/20 pb-1 font-bold">
                <span>BOARDING TICKET</span>
                <span>CLASS B</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] pt-1">
                <div>FLIGHT: GR-902</div>
                <div>DESTINATION: ADDIS ABABA</div>
                <div>CARRIER: COFFEE REBEL</div>
                <div>STATUS: IMMERSIVE</div>
              </div>
            </div>
          </div>

        </section>

        {/* DESTINATION 2: COLOMBIA */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
          
          <div 
            className="lg:col-span-6 lg:order-2 relative z-10"
          >
            {/* Sticker */}
            <div className="absolute top-[-10px] right-8 bg-[#C9A227] text-[#2B1810] py-1 px-3 text-[10px] font-mono border border-white rotate-[15deg] z-20 shadow">
              HUILA SECTOR STAMP
            </div>

            <div className="bg-[#FFFDF9] p-4 border-2 border-[#2B1810] shadow-[5px_5px_0px_#2B1810] rotate-[1.5deg]">
              <div className="h-64 sm:h-96 w-full overflow-hidden relative border border-[#2B1810]">
                <img 
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800"
                  alt="Colombia Roasting"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter contrast-110 sepia-20"
                />
              </div>
            </div>
          </div>

          <div 
            className="lg:col-span-6 lg:order-1 space-y-4"
            style={{ transform: `translateY(${scrollY * -0.02}px)` }}
          >
            <div className="flex items-center space-x-2 font-mono text-xs text-[#D4652A]">
              <span>PASSPORT EXPEDITION II</span>
              <span>•</span>
              <span>ALTITUDE 1850M</span>
            </div>
            <h2 className="font-slab text-3xl md:text-4xl text-[#2B1810] leading-none">
              VOLCANIC DEEP FORGING IN HUILA
            </h2>
            <p className="font-serif text-sm leading-relaxed text-[#2B1810]/80">
              Finca Las Flores sits high on an active Andes mineral plateau. The volcanic soil provides rich sulfur compounds. By double fermenting Caturra berries with cocoa pulp starters, we locked down the Black Majesty molasses thickness.
            </p>

            <div className="border-l-4 border-[#C9A227] pl-4 italic font-serif text-sm text-[#2B1810]/70">
              "When the molten soil feeds the plant, you don't need artificial chemicals. The minerals erupt directly into the espresso pull."
            </div>
          </div>

        </section>

        {/* VECTOR WORLD ROUTING MAP */}
        <section className="bg-espresso-grind text-[#F5E6C8] p-8 md:p-12 border-4 border-[#D4652A] shadow-2xl relative rotate-[-0.5deg]">
          <div className="absolute top-2 right-4 text-[10px] font-mono text-[#FAF4E8]/20">GRID REF CODE: GR-MAP-00</div>
          
          <div className="text-center mb-8">
            <span className="font-marker text-[#C9A227] text-md block rotate-[-1deg]">VEIN MIGRATION NETWORKS:</span>
            <h3 className="font-oswald text-2xl font-bold uppercase text-[#FAF4E8]">ORIGIN ROUTING VECTOR MAP</h3>
          </div>

          {/* Dotted tracer Map */}
          <div className="w-full relative py-2">
            <svg viewBox="0 0 800 350" className="w-full h-full bg-[#1F0F0A]/95 p-4 rounded border border-[#C9A227]/30">
              {/* Background continents placeholder stylized dots */}
              <rect width="800" height="350" fill="none" />
              
              {/* Origin nodes */}
              {/* Brazil Node */}
              <circle cx="280" cy="240" r="6" fill="#C9A227" className="animate-ping" />
              <circle cx="280" cy="240" r="4" fill="#C9A227" />
              <text x="290" y="244" fill="#C9A227" font-family="monospace" font-size="8">BRAZIL (GOLDEN)</text>

              {/* Colombia Node */}
              <circle cx="210" cy="210" r="6" fill="#D4652A" className="animate-ping" />
              <circle cx="210" cy="210" r="4" fill="#D4652A" />
              <text x="220" y="214" fill="#D4652A" font-family="monospace" font-size="8">COLOMBIA (MAJESTY)</text>

              {/* Ethiopia Node */}
              <circle cx="480" cy="190" r="6" fill="#D4652A" className="animate-ping" />
              <circle cx="480" cy="190" r="4" fill="#D4652A" />
              <text x="490" y="194" fill="#D4652A" font-family="monospace" font-size="8">ETHIOPIA (SATORI)</text>

              {/* London Target Node */}
              <circle cx="390" cy="100" r="8" fill="#FFF" className="animate-pulse" />
              <circle cx="390" cy="100" r="5" fill="#C9A227" />
              <text x="402" y="104" fill="#FFF" font-family="monospace" font-size="9" font-weight="bold">LONDON HQ (ROAST)</text>

              {/* Dotted laser routes with animated strokes */}
              <path 
                d="M 280,240 Q 330,170 390,100" 
                fill="none" 
                stroke="#C9A227" 
                strokeWidth="1.5" 
                strokeDasharray="4,4" 
                strokeLinecap="round"
                className="animate-route-dash"
              />
              <path 
                d="M 210,210 Q 300,150 390,100" 
                fill="none" 
                stroke="#D4652A" 
                strokeWidth="1.5" 
                strokeDasharray="4,4" 
                strokeLinecap="round"
                className="animate-route-dash"
              />
              <path 
                d="M 480,190 Q 430,140 390,100" 
                fill="none" 
                stroke="#D4652A" 
                strokeWidth="1.5" 
                strokeDasharray="4,4" 
                strokeLinecap="round"
                className="animate-route-dash"
              />
            </svg>
          </div>

          <p className="font-mono text-[10px] opacity-75 text-center mt-3 tracking-wider">
            SATELLITE SHIPMENT TRACES DETECTED ON SYSTEM BEACONS. TEMPERATURE AND PRESSURE CORRELATED.
          </p>
        </section>

        {/* CLOTHESPINS PHOTO TIMELINE */}
        <section className="space-y-12">
          <div className="text-center">
            <span className="font-marker text-[#D4652A] text-lg block rotate-[1deg]">HISTORICAL LOGFILES:</span>
            <h3 className="font-slab text-3xl text-[#2B1810]">THE SCRAP POLAROID TIMELINE</h3>
          </div>

          {/* Hanging string SVG background with clothes pegs */}
          <div className="relative py-12 px-2 overflow-x-auto select-none">
            
            {/* Hanging string curve */}
            <div className="absolute top-[80px] left-0 right-0 h-1 border-t-2 border-dashed border-[#2B1810]/30 -z-10" />

            {/* Timelines row */}
            <div className="flex space-x-8 pb-4 min-w-[700px] justify-around">
              {[
                { year: '2023', text: 'LEON FLIES TO ADDIS WITH ONE CARGO SAC.', title: 'THE EMBARK' },
                { year: '2024', text: 'WE UNVEIL WOOD ROASTS IN LONDON BLOCK.', title: 'FIRST REBELLION' },
                { year: '2025', text: 'ESTABLISHING DIRECT TEAM AT COLOMBIA HUI.', title: 'VALLE CO-OPS' },
                { year: '2026', text: 'DEVELOPING 3D UNALIGNED RADIAL BLENDS.', title: 'MAXIMAL GRIND' },
              ].map((time, idx) => (
                <div 
                  key={time.year}
                  className="w-52 bg-white border-2 border-[#2B1810] p-3 pb-6 shadow-md relative hover:rotate-3 duration-300 hover:scale-105"
                  style={{
                    transform: `rotate(${(idx % 2 === 0 ? -4 : 4)}deg)`
                  }}
                >
                  {/* Clothespin peg vector */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-3 h-8 bg-amber-800 rounded-sm border border-[#2B1810] flex flex-col justify-between">
                    <div className="w-full h-1 bg-[#2B1810]/50" />
                    <div className="w-full h-2 bg-slate-300 border-y border-[#2B1810]" />
                    <div className="w-full h-1 bg-[#2B1810]/30" />
                  </div>

                  <span className="font-mono font-black text-xs text-[#D4652A] block text-center mt-2 border-b border-[#2B1810]/10 pb-1">
                    {time.year} — {time.title}
                  </span>
                  
                  {/* Polaroid mock photo block */}
                  <div className="w-full h-24 bg-[#EADCC2]/40 rounded-xs mt-2 border border-dashed border-[#2B1810]/20 flex items-center justify-center p-2">
                    <Coffee className="text-[#2B1810]/25 h-10 w-10" />
                  </div>

                  <p className="font-serif text-[11px] leading-tight text-[#2B1810]/80 mt-3 text-center">
                    "{time.text}"
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>

      <style>{`
        @keyframes route-dash {
          to { stroke-dashoffset: -40; }
        }
        .animate-route-dash {
          animation: route-dash 1.5s linear infinite;
        }
      `}</style>
    </div>
  );
};
