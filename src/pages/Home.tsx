import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { PRODUCTS } from "../data";
import { Sparkles, Calendar, Coffee, MapPin, Heart } from "lucide-react";

export const Home: React.FC = () => {
  const { setCurrentPage, setActiveProductId } = useApp();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax tracking on mouse movement
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      // Normalize position to -0.5 to 0.5
      const rx = (e.clientX - rect.left) / rect.width - 0.5;
      const ry = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x: rx, y: ry });
    };

    const element = heroRef.current;
    if (element) {
      element.addEventListener("mousemove", handleMouseMove);
    }
    return () => {
      if (element) {
        element.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  const handleProductSelect = (id: string) => {
    setActiveProductId(id);
    setCurrentPage("detail");
  };

  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="bg-[#FAF4E8] text-[#2B1810] overflow-hidden min-h-screen">
      {/* FULLSCREEN COllAGE HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[90vh] flex flex-col justify-center items-center px-5 pt-40 pb-24 lg:py-28 bg-orange-grind overflow-hidden border-b-8 border-espresso-grind"
        style={{
          backgroundColor: "#D4652A",
          backgroundImage: `
            radial-gradient(rgba(43, 24, 16, 0.15) 1.5px, transparent 0),
            linear-gradient(to right, rgba(43, 24, 16, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px, 120px 100%",
        }}
      >
        {/* Parallax Layer 1: Aged paper drift overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20 bg-repeat"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)'/%3E%3C/svg%3E\")",
            transform: `translate3d(${mousePos.x * 12}px, ${mousePos.y * 12}px, 0)`,
          }}
        />

        {/* Parallax Layer 2: Large torn-edge photograph of coffee cherries top-right */}
        <div
          className="absolute top-3 right-4 md:right-16 w-32 h-32 sm:w-36 sm:h-36 lg:w-56 lg:h-56 xl:w-72 xl:h-72 z-10 select-none shadow-[10px_10px_35px_rgba(43,24,16,0.5)] rotate-[6deg] transition-all duration-300"
          style={{
            transform: `translate3d(${mousePos.x * -25}px, ${mousePos.y * -25}px, 0) rotate(6deg)`,
          }}
        >
          {/* Paperclip asset on top */}
          <div className="absolute -top-3 left-12 w-6 h-10 border-2 border-slate-400 rounded-full z-30 opacity-90 transform -rotate-12 pointer-events-none bg-slate-300/30" />

          {/* Masked torn-edge picture frame */}
          <div className="bg-[#FAF4E8] p-3 pb-8 h-full border border-[#2B1810]/20 flex flex-col justify-between">
            <div className="flex-1 bg-[#D4652A] overflow-hidden relative border-2 border-[#2B1810]">
              <img
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=800"
                alt="Roasted coffee beans"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter contrast-125 saturate-75"
              />
              <div className="absolute inset-0 bg-[#D4652A]/10 mix-blend-color" />
            </div>
            <div className="text-center font-marker text-[11px] mt-2 tracking-wide text-[#2B1810]/80">
              COFFEE NOTES
            </div>
          </div>
          {/* Green Sticker Accent */}
          <div className="absolute -bottom-2 -left-4 bg-[#3F4E3F] text-[#F5E6C8] px-3 py-1 text-[9px] font-mono border border-white rotate-[-12deg]">
            STATION #4B
          </div>
        </div>

        {/* Parallax Layer 3: Vintage postal stamps scattered decoratively */}
        <div
          className="hidden lg:block absolute bottom-16 left-8 md:left-24 w-28 md:w-36 z-10 pointer-events-none"
          style={{
            transform: `translate3d(${mousePos.x * 35}px, ${mousePos.y * 35}px, 0) rotate(-15deg)`,
          }}
        >
          <div className="bg-[#F5E6C8] p-2 border-2 border-dashed border-[#D4652A] rounded-sm shadow-md flex flex-col items-center">
            <div className="w-full h-16 bg-[#2B1810] flex items-center justify-center p-1">
              <span className="font-oswald text-[11px] text-[#C9A227] tracking-widest leading-none text-center">
                FIELD NOTES
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#D4652A] mt-1 tracking-widest font-bold">
              ZAMBIA
            </span>
          </div>
        </div>

        {/* Floating Stamp 2 (Top Left) */}
        <div
          className="absolute top-12 left-10 md:left-32 w-16 h-20 bg-amber-50 rounded border-2 border-dashed border-espresso-grind flex flex-col items-center justify-center p-1 shadow rotate-[8deg] pointer-events-none z-10"
          style={{
            transform: `translate3d(${mousePos.x * -15}px, ${mousePos.y * -15}px, 0) rotate(8deg)`,
          }}
        >
          <div className="w-full h-10 bg-[#D4652A] text-[7px] text-[#F5E6C8] font-mono p-0.5 text-center leading-none">
            ZCOFFE
          </div>
          <span className="text-xs mt-1 font-bold">ZM</span>
        </div>

        {/* Parallax Layer 4: Massive Headline "COFFEE FOR THE BOLD" */}
        <div
          className="relative max-w-4xl text-center select-none z-20 flex flex-col items-center"
          style={{
            transform: `translate3d(${mousePos.x * 20}px, ${mousePos.y * 20}px, 0)`,
          }}
        >
          {/* Postmark stamp overlaying headline */}
          <div className="absolute top-[-40px] left-[-30px] w-24 h-24 border-3 border-[#C9A227]/40 rounded-full flex flex-col items-center justify-center -rotate-12 pointer-events-none">
            <span className="text-[7px] font-mono text-[#C9A227]/70 font-bold">ZCOFFE</span>
            <span className="text-[7px] font-mono text-[#C9A227]/70 font-bold">STATION 9</span>
          </div>

          {/* Yellow tape holding heading */}
          <div className="bg-[#C9A227]/80 text-[#2B1810] text-[10px] font-mono py-1 px-4 border border-[#2B1810] rotate-[-2deg] mb-6 shadow-sm tracking-widest">
            A FIELD GUIDE TO ZAMBIAN COFFEE
          </div>

          <h1 className="font-slab text-5xl sm:text-7xl md:text-8xl flex flex-col items-center leading-none tracking-tighter">
            <span className="text-[#2B1810] distressed-white-shadow">COFFEE</span>

            <span className="flex items-center space-x-3 my-1">
              <span className="font-marker text-2xl sm:text-4xl text-[#2B1810] rotate-[-5deg] block translate-y-[-5px]">
                grown
              </span>
              <span className="bg-[#FAF4E8] text-[#2B1810] px-4 py-1.5 font-mono text-base md:text-2xl border-2 border-[#2B1810] shadow-[3px_3px_0px_#2B1810] rotate-[1.5deg]">
                IN
              </span>
            </span>

            <span className="text-[#FAF4E8] distressed-shadow mt-2 text-[clamp(40px,12vw,92px)] uppercase font-black tracking-tight flex items-center">
              ZAMBIA{" "}
              <Sparkles
                className="inline ml-2 text-[#C9A227] h-8 w-8 sm:h-12 sm:w-12 animate-spin"
                style={{ animationDuration: "6s" }}
              />
            </span>
          </h1>

          <p className="max-w-md font-serif text-sm md:text-base text-[#25130d] italic mt-6 font-medium leading-relaxed rotate-[-1deg]">
            Meet the growers and estates behind Zambia’s coffee, from the northern highlands to
            Munali Pass.
          </p>

          {/* Red Stamp Accent */}
          <button
            className="mt-8 bg-red-700 text-white font-mono font-black border-2 border-white px-5 py-2 uppercase text-xs rotate-[3deg] shadow-[4px_4px_0px_#2B1810] tracking-widest hover:bg-red-800 transition-all cursor-pointer"
            onClick={() => setCurrentPage("estates")}
          >
            EXPLORE THE ESTATES →
          </button>
        </div>

        {/* Parallax Layer 5: Wax-seal badge bottom right */}
        <div
          className="hidden lg:block absolute bottom-10 right-4 md:right-24 z-30 cursor-pointer animate-perpetual-1 hover:scale-110 active:scale-95 transition-transform"
          onClick={() => setCurrentPage("about")}
          style={{
            transform: `translate3d(${mousePos.x * -40}px, ${mousePos.y * -40}px, 0)`,
          }}
        >
          {/* Seal circle */}
          <div className="w-20 h-20 md:w-28 md:h-28 bg-[#9E201B] border-4 border-double border-[#F5E6C8]/40 rounded-full flex flex-col justify-center items-center shadow-lg relative select-none rotate-12">
            <div className="absolute inset-2 border border-dashed border-[#F5E6C8]/20 rounded-full" />
            <Coffee size={24} className="text-[#F5E6C8]/80 mb-1" />
            <span className="font-oswald text-[7px] md:text-[9px] text-[#FAF4E8] font-bold text-center tracking-widest leading-none max-w-[50px] md:max-w-[70px]">
              COFFEE MAP
            </span>
            <span className="font-marker text-[8px] md:text-[10px] text-[#C9A227] mt-0.5">
              EXPLORE
            </span>
          </div>
        </div>

        {/* Torn-paper Strip Banner */}
        <div className="absolute bottom-0 left-0 right-0 z-30 h-10 md:h-14 bg-[#F5E6C8] border-y-2 border-[#2B1810] flex items-center justify-center overflow-hidden rotate-[-1deg] translate-y-2">
          {/* Left/right jagged trim */}
          <div className="whitespace-nowrap font-oswald text-xs md:text-sm font-bold tracking-[0.3em] uppercase text-[#2B1810]/90 animate-sub-scroller flex items-center space-x-12">
            <span>KASAMA · MBALA · MUNALI PASS · ZAMBIA</span>
            <span>KASAMA · MBALA · MUNALI PASS · ZAMBIA</span>
            <span>KASAMA · MBALA · MUNALI PASS · ZAMBIA</span>
            <span>KASAMA · MBALA · MUNALI PASS · ZAMBIA</span>
          </div>
        </div>
      </section>

      {/* DISCOVER OUR ROASTS SECTION */}
      <section className="bg-espresso-grind text-[#F5E6C8] py-20 px-6 relative border-b-8 border-orange-grind">
        <div className="absolute top-0 left-0 right-0 h-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 border-b-2 border-[#FAF4E8]/20 pb-6 relative">
            <div className="rotate-[-1.5deg]">
              <span className="font-marker text-[#C9A227] text-lg block mb-1">FIELD NOTES:</span>
              <h2 className="font-slab text-4xl md:text-5xl text-[#FAF4E8] tracking-tight">
                THREE ESTATES TO KNOW
              </h2>
            </div>
            <button
              onClick={() => setCurrentPage("estates")}
              className="mt-4 md:mt-0 font-oswald text-xs font-bold tracking-widest uppercase border-2 border-[#C9A227] px-4 py-2 hover:bg-[#C9A227] hover:text-[#2B1810] transition-colors"
            >
              VIEW ALL ESTATES →
            </button>
          </div>

          {/* Core grid of 3 featured polaroids */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredProducts.map((product, idx) => {
              // Alternate tilt rotations
              const rot = idx === 0 ? "-3deg" : idx === 1 ? "1.5deg" : "-1.5deg";
              return (
                <div
                  key={product.id}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleProductSelect(product.id);
                    }
                  }}
                  onClick={() => handleProductSelect(product.id)}
                  className="bg-[#FFFDF9] text-[#2B1810] p-4 pb-8 shadow-2xl hover:translate-y-[-8px] cursor-pointer hover:rotate-0 duration-300 transform rounded-xs flex flex-col justify-between"
                  style={{ transform: `rotate(${rot})` }}
                >
                  {/* Outer paper wrapper border */}
                  <div className="relative border-2 border-[#2B1810] bg-[#FAF4E8] p-3 flex flex-col justify-center items-center overflow-hidden min-h-[300px]">
                    {/* Badge Stamp on the bag corner */}
                    <div className="absolute top-2 right-2 bg-[#D4652A] text-[#FAF4E8] text-[9px] font-mono px-2 py-0.5 border border-[#2B1810] rotate-[8deg] z-10 font-bold shadow-sm">
                      {product.badge}
                    </div>

                    {/* Vector representation of 3D coffee packaging */}
                    <div className="w-32 h-44 relative flex flex-col justify-end mt-4 group">
                      {/* Shadows of the structural bag */}
                      <div className="absolute inset-0 bg-[#2B1810]/20 blur-sm rounded-t transform scale-95 translate-y-2 translate-x-2" />

                      {/* Bag body */}
                      <div
                        className="absolute inset-0 rounded-t-lg shadow-inner border-2 border-[#2B1810]/70 flex flex-col justify-between p-3"
                        style={{ backgroundColor: product.bagColor }}
                      >
                        {/* Top crimp strip detail */}
                        <div className="h-4 bg-[#2B1810]/45 absolute top-0 left-0 right-0 border-b border-[#2B1810] flex items-center justify-center">
                          <div className="w-full h-[1px] bg-white/20" />
                        </div>

                        {/* Label sticker */}
                        <div
                          className="mt-4 flex-1 rounded border border-[#2B1810] p-2 flex flex-col justify-between relative overflow-hidden"
                          style={{ backgroundColor: product.labelColor }}
                        >
                          <span className="font-oswald text-[7px] text-[#2B1810]/50 tracking-wider">
                            ZCOFFE
                          </span>
                          <span className="font-slab text-[11px] leading-tight text-[#2B1810] text-center mt-1">
                            {product.name}
                          </span>
                          <div className="w-full h-1 bg-[#2B1810] mt-1" />
                          <span className="font-mono text-[6px] text-[#2B1810] text-center mt-1">
                            {product.origin}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="mt-6 font-serif text-[11px] text-[#2B1810]/80 tracking-tight text-center leading-relaxed italic max-w-[200px]">
                      "{product.description}"
                    </p>
                  </div>

                  {/* Polaroid text below border */}
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between items-baseline border-b border-dashed border-[#2B1810]/40 pb-1">
                      <span className="font-oswald tracking-widest font-bold text-sm text-[#2B1815]">
                        {product.name}
                      </span>
                      <span className="font-mono text-sm font-black text-orange-grind">READ →</span>
                    </div>

                    <p className="font-mono text-xs">{product.origin} · Zambia</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* THE GROWERS OF NAKONDE SECTION */}
      <section className="bg-orange-grind text-[#FAF4E8] py-20 px-6 relative overflow-hidden">
        {/* Grungy backdrop */}
        <div className="absolute inset-0 bg-[#2B1810] opacity-15 mix-blend-multiply" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Photo overlaid with translucent orange layout */}
          <div className="lg:col-span-7 relative rotate-[-1deg] select-none shadow-2xl">
            {/* Scrapbook pin decoration */}
            <div
              className="absolute -top-4 left-1/2 w-14 h-8 bg-amber-100/50 border border-amber-200/80 rounded opacity-80 z-20 shadow-sm"
              style={{ transform: "translateX(-50%) rotate(5deg)" }}
            />

            <div className="bg-[#FAF4E8] p-4 border-2 border-[#2B1810]">
              <div className="relative bg-[#2B1810] h-64 md:h-96 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=800"
                  alt="Coffee illustration"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-90 contrast-125 saturate-50"
                />
                {/* Orange glowing overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-grind via-orange-grind/20 to-transparent mix-blend-color" />
                <div className="absolute bottom-4 left-4 right-4 bg-[#2B1810] border-2 border-[#C9A227] p-3 shadow">
                  <p className="font-mono text-xs text-[#FAF4E8]">
                    From cherry to cup · Illustrative photograph
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bold callouts */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-marker text-[#C9A227] text-2xl rotate-2 block tracking-wide">
              AN EARLY CHAPTER:
            </span>
            <h2 className="font-slab text-3xl md:text-5xl tracking-tight leading-none distressed-white-shadow text-[#2B1810]">
              FUEL YOUR PASSION
            </h2>

            <p className="font-serif text-sm md:text-base leading-relaxed text-[#2B1810]/90">
              In 1958, small-scale growers at Nakonde formed the Ikumi coffee cooperative. By 1960,
              80 growers in the area had planted 16 hectares.
            </p>

            <div className="border-l-4 border-[#2B1810] pl-4 italic font-serif text-sm text-[#2B1814] space-y-1">
              <p>
                <a
                  className="underline"
                  href="https://prospero.co.zm/app/uploads/2024/06/Growing-Coffee-In-Zambia.pdf"
                >
                  Source: Growing Coffee in Zambia ↗
                </a>
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentPage("about")}
                className="bg-[#2B1810] hover:bg-[#3d2419] text-[#FAF4E8] font-oswald text-xs font-bold tracking-widest uppercase border-2 border-[#2B1810] px-6 py-3 shadow-[4px_4px_0px_#C9A227] transition-all"
              >
                EXPLORE THE MAP
              </button>
              <button
                onClick={() => setCurrentPage("journal")}
                className="bg--transparent hover:bg-[#2B1810]/15 text-[#2B1810] font-oswald text-xs font-bold tracking-widest uppercase border-2 border-[#2B1810] px-6 py-3 transition-colors"
              >
                READ THE COFFEE JOURNAL
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2B1810] text-[#F5E6C8]/60 py-12 px-6 border-t-8 border-[#C9A227] text-center font-mono text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <span className="font-slab text-2xl text-orange-grind font-black tracking-widest uppercase">
              ZCOFFE
            </span>
            <p className="mt-1">
              An independent guide. Illustrations and packaging are not producer endorsements.
            </p>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setCurrentPage("estates")} className="hover:text-amber-300">
              ESTATES
            </button>
            <span>•</span>
            <button onClick={() => setCurrentPage("journal")} className="hover:text-amber-300">
              JOURNAL
            </button>
            <span>•</span>
            <button onClick={() => setCurrentPage("about")} className="hover:text-amber-300">
              ABOUT
            </button>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes sub-scroller {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-sub-scroller {
          display: inline-flex;
          animation: sub-scroller 25s linear infinite;
        }
      `}</style>
    </div>
  );
};
