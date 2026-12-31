import React, { useEffect, useState, useRef } from "react";

interface TileWipeProps {
  triggerToggle: boolean; // Flips state each time we trigger a page transition
  onMidpoint: () => void;
  onComplete: () => void;
}

export const TileWipe: React.FC<TileWipeProps> = ({ triggerToggle, onMidpoint, onComplete }) => {
  const [phase, setPhase] = useState<"idle" | "covering" | "uncovering">("idle");
  const isMounted = useRef(false);

  useEffect(() => {
    // Prevent firing on initial component mounting
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }

    // 1. Kickoff Covering phase
    setPhase("covering");

    // 2. Midpoint callback exactly when panels fully occupy the viewport
    const midpointTimer = setTimeout(() => {
      onMidpoint();
      setPhase("uncovering");
    }, 220); // Extemely snappy 220ms covering sweep

    // 3. Clear phase on complete
    const completionTimer = setTimeout(() => {
      setPhase("idle");
      onComplete();
    }, 440); // 440ms total loop for immediate response

    return () => {
      clearTimeout(midpointTimer);
      clearTimeout(completionTimer);
    };
  }, [triggerToggle]);

  if (phase === "idle") return null;

  // Staggered vertical screen covers
  const panels = [
    { id: 1, delay: "0ms", color: "#2B1810" },
    { id: 2, delay: "20ms", color: "#1F0F0A" },
    { id: 3, delay: "40ms", color: "#2B1810" },
    { id: 4, delay: "60ms", color: "#1F0F0A" },
  ];

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none flex">
      {panels.map((panel) => {
        let transformY = "-100%";
        if (phase === "covering") {
          transformY = "0%";
        } else if (phase === "uncovering") {
          transformY = "100%";
        }

        return (
          <div
            key={panel.id}
            className="h-full flex-1 relative transition-transform duration-[185ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              backgroundColor: panel.color,
              transform: `translateY(${transformY})`,
              transitionDelay: panel.delay,
              // Smooth high-fidelity edges
              borderLeft: panel.id > 1 ? "1px solid rgba(212, 101, 42, 0.08)" : "none",
            }}
          >
            {/* Velvet trailing stroke highlight */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#D4652A]/5 to-transparent w-[30px] opacity-20 pointer-events-none" />
          </div>
        );
      })}

      {/* Pulsing center gold coffee badge during transition sweep */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-[160ms] ease-out"
        style={{
          opacity: phase === "covering" ? 1 : 0,
          transform: phase === "covering" ? "scale(1.05)" : "scale(0.8)",
          transitionDelay: phase === "covering" ? "50ms" : "0ms",
        }}
      >
        <div className="bg-[#FAF4E8] text-[#2B1810] p-4 rounded-full border-4 border-double border-[#D4652A] shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center w-20 h-20 select-none">
          <span className="font-mono text-[6px] text-[#D4652A] font-black tracking-widest text-center">
            ZCOFFE
          </span>
          <span className="text-lg my-0.5">☕</span>
          <span className="font-mono text-[5px] text-gray-500 font-bold leading-none uppercase">
            ZAMBIA
          </span>
        </div>
      </div>
    </div>
  );
};
