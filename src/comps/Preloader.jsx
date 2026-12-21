import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const ASSETS_TO_PRELOAD = [
  "/img/10rs.png",
  "/img/tea_01 (1).png",
  "/img/tea_hero (1).png",
  "/img/tea_shop_outside.png",
];

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const progressObj = useRef({ value: 0 });
  const [percent, setPercent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const total = ASSETS_TO_PRELOAD.length;

    const markLoaded = () => {
      loadedCount += 1;
      const target = Math.round((loadedCount / total) * 100);

      gsap.to(progressObj.current, {
        value: target,
        duration: 0.45,
        ease: "power2.out",
        onUpdate: () => setPercent(Math.round(progressObj.current.value)),
        onComplete: () => {
          if (loadedCount === total) {
            setTimeout(() => setIsLoaded(true), 350);
          }
        },
      });
    };

    ASSETS_TO_PRELOAD.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = markLoaded;
      img.onerror = markLoaded;
    });
  }, []);

  useGSAP(
    () => {
      if (!isLoaded) return;

      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      tl.to(".loader-content", {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
      }).to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
        },
        "-=0.15"
      );
    },
    { scope: containerRef, dependencies: [isLoaded] }
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-tea-dust text-milk overflow-hidden"
    >
      <div
        className="absolute bottom-0 left-0 right-0 bg-chai/20 transition-all duration-300 ease-out pointer-events-none"
        style={{ height: `${percent}%` }}
      />

      <div className="loader-content relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <p className="font-sub text-xs sm:text-sm uppercase tracking-[0.25em] text-gold/90">
          Brewing Fresh Chai
        </p>

        <h1 className="font-hero text-5xl sm:text-7xl tracking-wide text-milk drop-shadow-md">
          சாப்<span className="text-gold">TEA</span>யா
        </h1>

        <div className="w-64 sm:w-80 h-2 bg-milk/15 rounded-full overflow-hidden border border-gold/30">
          <div
            className="h-full bg-linear-to-r from-brick via-chai to-gold transition-all duration-200 ease-out rounded-full"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="font-body text-2xl font-bold text-gold tabular-nums">
          {percent}%
        </div>
      </div>
    </div>
  );
}