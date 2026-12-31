import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data';
import { ShoppingCart, Star, RotateCcw, AlertTriangle, Coffee, Map, Compass } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  emoji?: string;
  color: string;
  alpha: number;
  spin: number;
  spinSpeed: number;
  life: number;
  maxLife: number;
}

export const ProductDetail: React.FC = () => {
  const { activeProductId, addToCart, setCurrentPage } = useApp();
  const product = useMemo(() => {
    return PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];
  }, [activeProductId]);

  const [grindSize, setGrindSize] = useState('Whole Bean');
  const [quantity, setQuantity] = useState(1);
  const [hoveredFlavor, setHoveredFlavor] = useState<string | null>(null);

  // States for 3D packaging rotater
  const rotationRef = useRef<number>(0.2); // Current angle in radians (bypasses React render overhead for 60fps)
  const isDragging = useRef(false);
  const startX = useRef(0);
  const modelCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync ref reset on active product swap
  useEffect(() => {
    rotationRef.current = 0.2;
  }, [product]);

  // Particle Canvas Ref for Add to Cart splash
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particles = useRef<Particle[]>([]);
  const particleAnimId = useRef<number | null>(null);

  // -----------------------------------------------------
  // 3D Rotator Bag rendering with HTML5 Canvas
  // -----------------------------------------------------
  useEffect(() => {
    const canvas = modelCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw Wooden surface table with perspective deck lines
      ctx.save();
      ctx.fillStyle = '#3E2A20'; // Base wood brown
      ctx.beginPath();
      ctx.moveTo(0, canvas.height * 0.6);
      ctx.lineTo(canvas.width, canvas.height * 0.6);
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();
      ctx.fill();

      // Planks grain lines
      ctx.strokeStyle = '#2B1810';
      ctx.lineWidth = 2.5;
      for (let offset = -150; offset <= 450; offset += 100) {
        ctx.beginPath();
        // Perspective converging lines
        ctx.moveTo(canvas.width / 2 + offset / 3, canvas.height * 0.6);
        ctx.lineTo(canvas.width / 2 + offset * 1.5, canvas.height);
        ctx.stroke();
      }

      // Wooden sheen & shadows highlight
      const woodGrad = ctx.createLinearGradient(0, canvas.height * 0.6, 0, canvas.height);
      woodGrad.addColorStop(0, 'rgba(0, 0, 0, 0.4)');
      woodGrad.addColorStop(0.3, 'rgba(255, 255, 255, 0.05)');
      woodGrad.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
      ctx.fillStyle = woodGrad;
      ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height - canvas.height * 0.6);
      ctx.restore();

      // Scattered beans on the desk
      const beanCoords = [
        { x: 60, y: 310, r: 8, rot: 0.5 },
        { x: 90, y: 340, r: 6.5, rot: 1.4 },
        { x: 120, y: 320, r: 7.5, rot: -0.8 },
        { x: 310, y: 320, r: 9, rot: 2.2 },
        { x: 340, y: 345, r: 7, rot: -1.2 },
        { x: 280, y: 350, r: 8.5, rot: 0.3 },
      ];
      ctx.save();
      beanCoords.forEach((bc) => {
        ctx.fillStyle = '#1D0E08'; // Roasted espresso beans
        ctx.save();
        ctx.translate(bc.x, bc.y);
        ctx.rotate(bc.rot);
        ctx.shadowColor = 'rgba(0,0,0,0.4)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        // Oval bean
        ctx.beginPath();
        ctx.ellipse(0, 0, bc.r, bc.r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        // Crimp line on bean
        ctx.strokeStyle = '#3E2419';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-bc.r, 0);
        ctx.bezierCurveTo(-bc.r/2, 1, bc.r/2, -1, bc.r, 0);
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();

      // -----------------------------------------------------
      // 3D Coffee packaging box perspective model projecting
      // -----------------------------------------------------
      const centerX = canvas.width / 2;
      const centerY = canvas.height * 0.5;
      const baseW = 100;
      const baseH = 175;
      const angle = rotationRef.current;

      // Projecting points for front, side flaps based on rotation angle (around Y-axis)
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      // Points of package bottom
      const xLeft = centerX - baseW * cosA;
      const xRight = centerX + baseW * cosA;
      const zDepth = baseW * sinA;

      // Base shadow of bag
      ctx.save();
      ctx.fillStyle = 'rgba(10, 5, 2, 0.55)';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#0a0502';
      ctx.beginPath();
      ctx.ellipse(centerX + zDepth * 0.3, centerY + baseH/2 + 5, baseW * Math.abs(cosA) + 15, 12, 0, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();

      // Main Bag Block rendering
      ctx.save();
      
      // We render solid colors with gradients mapping to directional lights
      const gradientLight = ctx.createLinearGradient(centerX - 100, 0, centerX + 100, 0);
      gradientLight.addColorStop(0, '#000000');
      gradientLight.addColorStop(0.3, 'rgba(255,255,255,0.15)');
      gradientLight.addColorStop(0.5, 'rgba(255,255,255,0.3)');
      gradientLight.addColorStop(0.8, 'rgba(0,0,0,0.25)');
      gradientLight.addColorStop(1, '#000000');

      // Setup colors
      ctx.fillStyle = product.bagColor;
      
      // Let's render the Front Face or side face depending on cosA
      ctx.beginPath();
      ctx.moveTo(xLeft, centerY - baseH/2);
      ctx.lineTo(xRight, centerY - baseH/2);
      ctx.lineTo(xRight + zDepth * 0.1, centerY + baseH/2);
      ctx.lineTo(xLeft - zDepth * 0.1, centerY + baseH/2);
      ctx.closePath();
      ctx.fill();

      // Overlay directional lighting
      ctx.fillStyle = gradientLight;
      ctx.beginPath();
      ctx.moveTo(xLeft, centerY - baseH/2);
      ctx.lineTo(xRight, centerY - baseH/2);
      ctx.lineTo(xRight + zDepth * 0.1, centerY + baseH/2);
      ctx.lineTo(xLeft - zDepth * 0.1, centerY + baseH/2);
      ctx.closePath();
      ctx.fill();

      // Top crimp tape seal (Gold/Espresso)
      ctx.fillStyle = '#2B1810';
      ctx.fillRect(centerX - baseW*cosA - 5, centerY - baseH/2 - 4, baseW * cosA * 2 + 10, 8);
      // Embossed crimp teeth patterns
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let tx = centerX - baseW*cosA; tx < centerX + baseW*cosA; tx += 6) {
        ctx.moveTo(tx, centerY - baseH/2 - 3);
        ctx.lineTo(tx, centerY - baseH/2 + 3);
      }
      ctx.stroke();

      // -----------------------------------------------------
      // Label Emboss Overlay rendering
      // -----------------------------------------------------
      const labelW = baseW * 0.7 * Math.abs(cosA);
      const labelH = baseH * 0.55;
      
      if (Math.abs(cosA) > 0.15) {
        ctx.save();
        ctx.fillStyle = product.labelColor;
        ctx.shadowBlur = 4;
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowOffsetY = 1;
        ctx.strokeRect(centerX - labelW - 0.5, centerY - labelH/2 - 0.5, labelW * 2 + 1, labelH + 1);
        ctx.fillRect(centerX - labelW, centerY - labelH/2, labelW * 2, labelH);
        
        // Inner borders for vintage stamp effect
        ctx.strokeStyle = '#2B1810';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(centerX - labelW + 4, centerY - labelH/2 + 4, labelW * 2 - 8, labelH - 8);

        // Stamp text
        ctx.fillStyle = '#2B1810';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        
        // Render texts squeezed based on horizontal rotation scaling (cosA)
        const textScale = Math.abs(cosA);
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.scale(textScale, 1);
        
        ctx.fillText('GRIND COFFEE', 0, -25);
        
        ctx.font = '900 13px serif';
        ctx.fillText(product.name, 0, -2);
        
        ctx.fillStyle = '#D4652A';
        ctx.font = 'bold 7px monospace';
        ctx.fillText(product.origin.toUpperCase(), 0, 16);
        
        ctx.fillStyle = '#2B1810';
        ctx.font = 'italic 7px serif';
        ctx.fillText(product.process, 0, 26);
        
        ctx.restore();
        ctx.restore();
      }

      ctx.restore();

      // Floating particles drifting in background
      ctx.fillStyle = 'rgba(201, 162, 39, 0.15)'; // floating golden sparks
      for (let spark = 0; spark < 4; spark++) {
        const time = Date.now() * 0.001;
        const sx = centerX - 120 + ((spark * 80 + time * 20) % 240);
        const sy = centerY - 140 + Math.sin(time + spark) * 30;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(frameId);
  }, [product]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - startX.current;
    startX.current = e.clientX;
    // Mutate rotation directly via ref to bypass standard slow CPU React Virtual DOM triggers
    rotationRef.current += deltaX * 0.015;
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  // -----------------------------------------------------
  // Spark / Emoji Burst Particle Engine
  // -----------------------------------------------------
  const launchParticles = (e: React.MouseEvent) => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const startXVal = e.clientX;
    const startYVal = e.clientY;

    const arr: Particle[] = [];
    const emojis = ['☕', '💥', '🍂', '🤎', '🔥'];

    // Instigate 45 bursting elements
    for (let i = 0; i < 50; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 12;
      const isEmoji = Math.random() > 0.45;
      
      arr.push({
        x: startXVal,
        y: startYVal,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2, // upwards bias
        r: isEmoji ? 16 : 3 + Math.random() * 5,
        emoji: isEmoji ? emojis[Math.floor(Math.random() * emojis.length)] : undefined,
        color: Math.random() > 0.5 ? '#D4652A' : '#C9A227',
        alpha: 1.0,
        spin: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 0.3,
        life: 0,
        maxLife: 45 + Math.random() * 45,
      });
    }

    particles.current = arr;

    // Trigger loop execution
    if (particleAnimId.current) cancelAnimationFrame(particleAnimId.current);
    
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const activeArr = particles.current.filter((p) => p.life < p.maxLife);

      activeArr.forEach((p) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.25; // gravity pulls sparks down
        p.alpha = 1.0 - p.life / p.maxLife;
        p.spin += p.spinSpeed;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);

        if (p.emoji) {
          ctx.font = `${p.r}px Arial`;
          ctx.fillText(p.emoji, -p.r/2, p.r/2);
        } else {
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      particles.current = activeArr;

      if (activeArr.length > 0) {
        particleAnimId.current = requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    particleAnimId.current = requestAnimationFrame(loop);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    addToCart(product, quantity, grindSize);
    launchParticles(e);
  };

  // -----------------------------------------------------
  // Flavor Wheel Segment Hover Callbacks
  // -----------------------------------------------------
  const RADIAL_SEGMENTS = [
    { key: 'acid', title: 'ACID SHARPNESS', value: product.tasteProfile.acid, color: '#D4652A', desc: 'Tangy stone fruit acid level, reminiscent of wild citrus.' },
    { key: 'sweet', title: 'MOLASSES SWEET', value: product.tasteProfile.sweet, color: '#E3BC87', desc: 'White honey extract and heavy raw molasses caramelisation.' },
    { key: 'fruit', title: 'FRUIT ESTERS', value: product.tasteProfile.fruit, color: '#C9A227', desc: 'Anaerobic wine-like peach and dried harvest raisins.' },
    { key: 'spice', title: 'WOOD SPICING', value: product.tasteProfile.spice, color: '#BC8F8F', desc: 'Spiced plum, wild cardamom, and damp cedar aroma keys.' },
    { key: 'roast', title: 'BURN DEPTH', value: product.tasteProfile.roast, color: '#2B1810', desc: 'Plumwood charcoal heat level of the drum cylinder.' },
    { key: 'floral', title: 'HERBAL FLOWER', value: product.tasteProfile.floral, color: '#CD5C5C', desc: 'Fine jasmine nectar extracts and lemon-verbena notes.' },
    { key: 'earth', title: 'CLAY EARTH', value: product.tasteProfile.earth, color: '#556B2F', desc: 'Volcanic mineral soils and rich organic garden mulch essence.' },
    { key: 'body', title: 'HEAVY BODY', value: product.tasteProfile.body, color: '#8B4513', desc: 'Mouth coating oil viscosity, velvety structure.' }
  ];

  return (
    <div className="bg-[#FAF4E8] text-[#2B1810] min-h-screen pb-20 relative overflow-hidden">
      
      {/* Particle overlay canvas */}
      <canvas 
        ref={particleCanvasRef}
        className="fixed inset-0 pointer-events-none z-50 mix-blend-screen"
      />

      {/* Enormous typography title stretching viewport width */}
      <div className="bg-[#2B1810] text-[#F5E6C8] py-8 text-center border-b-4 border-[#D4652A] shadow-lg relative select-none">
        <h1 className="font-slab text-4xl sm:text-6xl md:text-8xl tracking-tight uppercase leading-none px-4 distressed-white-shadow">
          {product.name}
        </h1>
        <div className="absolute bottom-1 right-8 font-mono text-[10px] tracking-widest text-[#C9A227]">
          [ ORIGIN: {product.origin.toUpperCase()} ]
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: 360-Degree Woodgrain Counter Model Viewport */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-[#FFFDF9] p-4 border-2 border-[#2B1810] shadow-[5px_5px_0px_#2B1810] relative rotate-[-1deg]">
            
            {/* Folder-tab bookmark decoration */}
            <div className="absolute -top-3.5 left-8 bg-[#3F4E3F] text-[#F5E6C8] border-2 border-[#2B1810] px-3 py-1 font-mono text-[9px] tracking-wider uppercase rotate-[2deg]">
              ROTATABLE 3D DECK MODEL
            </div>

            <div className="w-full relative flex justify-center bg-[#EADCC2]/40 rounded overflow-hidden">
              {/* Custom CSS for the organic steam rising animation and lines */}
              <style>{`
                @keyframes steam-rise-1 {
                  0% {
                    stroke-dashoffset: 0;
                    opacity: 0;
                    transform: translateY(20px) scaleX(0.7) translateX(0);
                  }
                  15% {
                    opacity: 0.55;
                  }
                  75% {
                    opacity: 0.35;
                  }
                  100% {
                    stroke-dashoffset: -180;
                    opacity: 0;
                    transform: translateY(-90px) scaleX(1.4) translateX(25px);
                  }
                }
                @keyframes steam-rise-2 {
                  0% {
                    stroke-dashoffset: 0;
                    opacity: 0;
                    transform: translateY(15px) scaleX(0.85) translateX(0);
                  }
                  20% {
                    opacity: 0.6;
                  }
                  70% {
                    opacity: 0.3;
                  }
                  100% {
                    stroke-dashoffset: -220;
                    opacity: 0;
                    transform: translateY(-110px) scaleX(1.6) translateX(-30px);
                  }
                }
                @keyframes steam-rise-3 {
                  0% {
                    stroke-dashoffset: 0;
                    opacity: 0;
                    transform: translateY(25px) scaleX(0.65) translateX(0);
                  }
                  25% {
                    opacity: 0.5;
                  }
                  65% {
                    opacity: 0.25;
                  }
                  100% {
                    stroke-dashoffset: -140;
                    opacity: 0;
                    transform: translateY(-70px) scaleX(1.2) translateX(15px);
                  }
                }

                .steam-line-path {
                  stroke-dasharray: 120, 240;
                  transform-origin: bottom center;
                  filter: blur(4px);
                  will-change: transform, opacity, stroke-dashoffset;
                }
                .steam-1 {
                  animation: steam-rise-1 5.5s infinite linear;
                }
                .steam-2 {
                  animation: steam-rise-2 7s infinite linear;
                }
                .steam-3 {
                  animation: steam-rise-3 4.2s infinite linear;
                }
              `}</style>

              {/* Animated Steam Rising Vector Layer with organic morphing filter */}
              <svg 
                width="400" 
                height="350" 
                viewBox="0 0 400 350" 
                className="absolute inset-0 pointer-events-none z-10 w-full max-w-[400px] h-full"
              >
                <defs>
                  {/* High performance, hardware-accelerated Gaussian Blur replaces the CPU-heavy displacement fractal noise */}
                  <filter id="organic-steam-filter" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="7" />
                  </filter>
                </defs>
                <g filter="url(#organic-steam-filter)" className="opacity-45">
                  {/* Triple steam paths rising dynamically up from the packaging bag */}
                  <path 
                    d="M 190,195 Q 175,130 200,80 T 185,15" 
                    fill="none" 
                    stroke="#FAF4E8" 
                    strokeWidth="8" 
                    strokeLinecap="round" 
                    className="steam-line-path steam-1" 
                  />
                  <path 
                    d="M 200,195 Q 215,135 190,85 T 210,20" 
                    fill="none" 
                    stroke="#FAF4E8" 
                    strokeWidth="11" 
                    strokeLinecap="round" 
                    className="steam-line-path steam-2" 
                  />
                  <path 
                    d="M 210,195 Q 195,140 215,90 T 195,25" 
                    fill="none" 
                    stroke="#F5E6C8" 
                    strokeWidth="6" 
                    strokeLinecap="round" 
                    className="steam-line-path steam-3" 
                  />
                </g>
              </svg>

              <canvas
                ref={modelCanvasRef}
                width={400}
                height={350}
                onPointerDown={handleMouseDown}
                onPointerMove={handleMouseMove}
                onPointerUp={handleMouseUpOrLeave}
                onPointerLeave={handleMouseUpOrLeave} onPointerCancel={handleMouseUpOrLeave}
                className="touch-pan-y cursor-grab active:cursor-grabbing w-full max-w-[400px]"
              />

              <div className="absolute bottom-3 right-3 bg-white/90 border border-[#2B1810] px-2.5 py-1 flex items-center space-x-1.5 font-mono text-[9px] text-[#2B1810] shadow-sm select-none">
                <RotateCcw size={10} className="animate-spin text-orange-grind" style={{ animationDuration: '3s' }} />
                <span>DRAG TO DISCOVER (360°)</span>
              </div>
            </div>

            <p className="font-serif text-xs italic text-[#2B1810]/70 text-center mt-3">
              "Touch-drag to rotate the packaging. Feel the kraft texture fibers and gold embossed wax closures."
            </p>
          </div>

          {/* Tasting Descriptions on torn paper notes */}
          <div className="bg-kraft-paper p-6 border-b-8 border-r-4 border-[#2B1810] relative rotate-[1deg] space-y-4 shadow-xl">
            {/* Paper clip */}
            <div className="absolute -top-3 right-16 w-5 h-10 border border-slate-400 rounded-full z-10 bg-slate-300 pointer-events-none" />

            <span className="font-marker text-lg text-[#D4652A]">CUP STORY & GENESIS:</span>
            <p className="font-serif text-sm leading-relaxed text-[#2B1815]">
              {product.narrative}
            </p>

            <div className="grid grid-cols-2 gap-4 border-t border-dashed border-[#2B1810]/30 pt-4 font-mono text-[11px] text-[#2B1810]/80">
              <div className="space-y-1">
                <div>FARMSTEAD: <span className="font-bold text-[#2B1810]">{product.farm}</span></div>
                <div>ALTITUDE: <span className="font-bold text-[#2B1810]">{product.elevation}</span></div>
              </div>
              <div className="space-y-1">
                <div>HARVEST PLAN: <span className="font-bold text-[#2B1810]">{product.harvest}</span></div>
                <div>CHEMISTRY: <span className="font-bold text-[#2B1810]">{product.process}</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Origin Routes Mapping & Add To Cart Box */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Purchase Controls & Particle Burst Trigger */}
          <div className="bg-[#FAF4E8] border-2 border-[#2B1810] p-6 shadow-[6px_6px_0px_#D4652A]">
            <div className="border-b-2 border-dashed border-[#2B1810]/20 pb-4 mb-4">
              <span className="font-marker text-sm text-[#C9A227] tracking-wider block">PREMIUM SECTOR PRODUCT</span>
              <div className="flex justify-between items-baseline mt-1">
                <span className="font-oswald text-2xl font-bold">{product.name}</span>
                <span className="font-mono text-xl font-black text-[#D4652A]">${product.price.toFixed(2)}</span>
              </div>
            </div>

            {/* Grind selector */}
            <div className="space-y-3 mb-6">
              <span className="font-oswald text-xs tracking-widest font-bold text-[#2B1810] block">
                CHOOSE GRIND SIZE:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Whole Bean', 'Espresso', 'Filter', 'French Press'].map((size) => {
                  const isSel = grindSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setGrindSize(size)}
                      className={`py-2 px-1 font-mono text-[11px] font-bold border-2 border-[#2B1810] uppercase tracking-tighter ${
                        isSel 
                          ? 'bg-[#2B1810] text-[#F5E6C8] shadow-transparent' 
                          : 'bg-white text-[#2B1810] shadow-[2px_2px_0px_#2B1810] hover:bg-[#FAF4E8]'
                      } transition-all`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity select */}
            <div className="flex items-center space-x-4 mb-6">
              <span className="font-oswald text-xs tracking-widest font-bold text-[#2B1810]">
                QUANTITY:
              </span>
              <div className="flex items-center border-2 border-[#2B1810] bg-white rounded overflow-hidden">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors font-bold"
                >
                  -
                </button>
                <span className="px-4 py-1 font-mono font-bold text-sm min-w-[35px] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Massive ADD TO CART rectangle */}
            <button
              onClick={handleAddToCartClick}
              className="w-full bg-[#D4652A] text-white py-4 border-2 border-[#FAF4E8] outline-2 outline-[#2B1810] shadow-[4px_4px_0px_#2B1810] transition-all hover:bg-espresso-grind font-slab text-base tracking-widest uppercase flex items-center justify-center space-x-3 cursor-pointer group active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <Coffee className="text-white group-hover:scale-125 duration-150 animate-bounce" />
              <span>ADD TO CART</span>
            </button>
          </div>

          {/* Interactive Radar coordinate Flavor Wheel - built using SVG */}
          <div className="bg-[#FFFDF9] p-6 border-2 border-[#2B1810] shadow-[4px_4px_0px_#2B1810] relative rotate-[-0.5deg]">
            <span className="font-marker text-[#C9A227] text-md block mb-1">RADIAL COORDINATE SPECTRUM:</span>
            <h3 className="font-oswald text-lg font-bold text-[#2B1810] mb-4">FLAVOR METRIC WHEEL</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              
              {/* Interactive SVG Wheel */}
              <div className="relative w-full max-w-[200px] mx-auto aspect-square">
                
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90 select-none">
                  {/* Grid concentric circles */}
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#2B1810" strokeWidth="0.5" strokeDasharray="2,2" />
                  <circle cx="50" cy="50" r="30" fill="none" stroke="#2B1810" strokeWidth="0.5" strokeDasharray="2,2" />
                  <circle cx="50" cy="50" r="15" fill="none" stroke="#2B1810" strokeWidth="0.5" strokeDasharray="2,2" />

                  {/* Grid diagonal lines */}
                  {RADIAL_SEGMENTS.map((seg, idx) => {
                    const angleRad = (idx / RADIAL_SEGMENTS.length) * Math.PI * 2;
                    const gx = 50 + 45 * Math.cos(angleRad);
                    const gy = 50 + 45 * Math.sin(angleRad);
                    return (
                      <line key={idx} x1="50" y1="50" x2={gx} y2={gy} stroke="rgba(43,24,16,0.15)" strokeWidth="0.5" />
                    );
                  })}

                  {/* Dynamic Custom filled radial polygon */}
                  {(() => {
                    const points = RADIAL_SEGMENTS.map((seg, idx) => {
                      const angleRad = (idx / RADIAL_SEGMENTS.length) * Math.PI * 2;
                      const radDist = (seg.value / 100) * 45;
                      const tx = 50 + radDist * Math.cos(angleRad);
                      const ty = 50 + radDist * Math.sin(angleRad);
                      return `${tx},${ty}`;
                    }).join(' ');

                    return (
                      <polygon 
                        points={points} 
                        fill="rgba(212, 101, 42, 0.35)" 
                        stroke="#D4652A" 
                        strokeWidth="1.5" 
                        className="transition-all duration-300" 
                      />
                    );
                  })()}

                  {/* Interactive touch targets for slice hovers */}
                  {RADIAL_SEGMENTS.map((seg, idx) => {
                    const angleRad = (idx / RADIAL_SEGMENTS.length) * Math.PI * 2;
                    const radDist = (seg.value / 100) * 45;
                    const px = 50 + radDist * Math.cos(angleRad);
                    const py = 50 + radDist * Math.sin(angleRad);
                    const isHovered = hoveredFlavor === seg.key;

                    return (
                      <g 
                        key={seg.key}
                        className="cursor-pointer"
                        onClick={() => setHoveredFlavor(seg.key)} onMouseEnter={() => setHoveredFlavor(seg.key)}
                        onMouseLeave={() => setHoveredFlavor(null)}
                      >
                        <circle 
                          cx={px} 
                          cy={py} 
                          r={isHovered ? 5 : 3.5} 
                          fill={seg.color} 
                          stroke="#2B1810" 
                          strokeWidth="1" 
                          className="transition-all duration-150"
                        />
                        {/* Radar node indicators */}
                        {isHovered && (
                          <line x1="50" y1="50" x2={px} y2={py} stroke={seg.color} strokeWidth="1.5" />
                        )}
                      </g>
                    );
                  })}

                  {/* Center Core node */}
                  <circle cx="50" cy="50" r="3" fill="#2B1810" />
                </svg>
              </div>

              {/* Tooltip detail drawers list */}
              <div className="space-y-2.5">
                {RADIAL_SEGMENTS.map((seg) => {
                  const isHovered = hoveredFlavor === seg.key;
                  return (
                    <div 
                      key={seg.key}
                      onClick={() => setHoveredFlavor(seg.key)} onMouseEnter={() => setHoveredFlavor(seg.key)}
                      onMouseLeave={() => setHoveredFlavor(null)}
                      className={`p-2 border rounded transition-all duration-200 cursor-pointer ${
                        isHovered 
                          ? 'bg-[#2B1810] text-[#F5E6C8] border-[#2B1810] p-3' 
                          : 'bg-[#FAF4E8] text-[#2B1810]/80 border-[#2B1810]/20'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[10px] font-bold tracking-tight">{seg.title}</span>
                        <span className="font-mono text-xs font-black" style={{ color: isHovered ? '#C9A227' : seg.color }}>{seg.value}%</span>
                      </div>
                      {isHovered && (
                        <p className="font-serif text-[11px] mt-1 text-[#F5E6C8]/90 leading-tight">
                          {seg.desc}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Dotted drawing routing map */}
          <div className="bg-[#EADCC2]/30 p-4 border border-dashed border-[#2B1810]/30 rounded flex items-center space-x-4">
            <Compass className="text-[#D4652A]" size={28} />
            <div className="font-mono text-[11px]">
              <span className="font-bold uppercase text-[#2B1810]">TRACKED PORT ROUTE:</span>
              <p className="text-[#2B1810]/70 mt-0.5">Farm {product.farm} (Elev {product.elevation}) → Port {product.origin.split(',')[0]} → GRIND London Roastery [Open Roasted]</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
