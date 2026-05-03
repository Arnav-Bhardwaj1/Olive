"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

const CYCLE_INTERVAL = 4000;
const TOTAL = products.length;

/* Slot visual config: position, size, opacity */
const SLOTS: Record<number, { x: number; scale: number; opacity: number; w: number; h: number }> = {
  [-3]: { x: -380, scale: 0.65, opacity: 0, w: 80, h: 105 },
  [-2]: { x: -280, scale: 0.75, opacity: 0.25, w: 90, h: 120 },
  [-1]: { x: -160, scale: 0.88, opacity: 0.5, w: 110, h: 145 },
  [0]:  { x: 0,    scale: 1,    opacity: 1,   w: 220, h: 190 },
  [1]:  { x: 160,  scale: 0.88, opacity: 0.5, w: 110, h: 145 },
  [2]:  { x: 280,  scale: 0.75, opacity: 0.25, w: 90, h: 120 },
  [3]:  { x: 380,  scale: 0.65, opacity: 0, w: 80, h: 105 },
};

export default function PhoneMockup() {
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const advance = useCallback(() => {
    setStep((s) => s + 1);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(advance, CYCLE_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, advance]);

  const activeIndex = ((step % TOTAL) + TOTAL) % TOTAL;

  /*
   * Build 7 visible items (slots -3 to +3).
   * Each keyed by `productIndex-cycle` so items mount on the right
   * and unmount on the left — no visible wrap-around.
   * Slots ±3 have opacity 0 so mount/unmount is invisible.
   */
  const visibleItems = [];
  for (let slot = -3; slot <= 3; slot++) {
    const linearIdx = step + slot;
    const prodIdx = ((linearIdx % TOTAL) + TOTAL) % TOTAL;
    const cycle = Math.floor(linearIdx / TOTAL);
    visibleItems.push({
      key: `${prodIdx}-${cycle}`,
      product: products[prodIdx],
      slot,
    });
  }

  return (
    <div
      className="relative w-full flex items-center justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── IMAGE CONVEYOR BELT ── */}
      <div
        className="absolute z-20 pointer-events-none"
        style={{ top: "60px", width: "min(90vw, 750px)", height: "200px" }}
      >
        <div className="relative w-full h-full">
          <AnimatePresence initial={false}>
            {visibleItems.map(({ key, product, slot }) => {
              const cfg = SLOTS[slot];
              return (
                <motion.div
                  key={key}
                  className="absolute rounded-xl overflow-hidden shadow-lg"
                  initial={{
                    x: SLOTS[3].x + 100,
                    scale: SLOTS[3].scale,
                    opacity: 0,
                  }}
                  animate={{
                    x: cfg.x,
                    scale: cfg.scale,
                    opacity: cfg.opacity,
                  }}
                  exit={{
                    x: SLOTS[-3].x - 100,
                    scale: SLOTS[-3].scale,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                  style={{
                    width: cfg.w,
                    height: cfg.h,
                    left: "50%",
                    top: "50%",
                    marginLeft: -(cfg.w / 2),
                    marginTop: -(cfg.h / 2),
                  }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="220px"
                    priority={slot === 0}
                  />
                  {slot === 0 && (
                    <div className="absolute inset-0 ring-1 ring-black/5 rounded-xl pointer-events-none" />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* ── PHONE FRAME ── */}
      <motion.div
        initial={mounted ? { opacity: 0, y: 40, scale: 0.95 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 w-[280px] sm:w-[300px] md:w-[320px]"
      >
        <div className="relative bg-[#1a1a1a] rounded-[44px] p-[10px] phone-shadow">
          <div className="phone-notch" />
          <div className="relative bg-white rounded-[36px] overflow-hidden" style={{ aspectRatio: "9/19.2" }}>
            {/* Status bar */}
            <div className="h-12 bg-white flex items-end justify-between px-6 pb-1 relative z-30">
              <span className="text-[10px] font-semibold text-olive-900">9:41</span>
              <div className="flex items-center gap-1">
                <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                  <rect x="0" y="6" width="2" height="4" rx="0.5" fill="#1a1a1a" />
                  <rect x="3" y="4" width="2" height="6" rx="0.5" fill="#1a1a1a" />
                  <rect x="6" y="2" width="2" height="8" rx="0.5" fill="#1a1a1a" />
                  <rect x="9" y="0" width="2" height="10" rx="0.5" fill="#1a1a1a" />
                </svg>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                  <path d="M1 3.5C3.5 1 10.5 1 13 3.5" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                  <path d="M3 5.5C5 3.5 9 3.5 11 5.5" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                  <circle cx="7" cy="8" r="1.2" fill="#1a1a1a" />
                </svg>
                <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
                  <rect x="0.5" y="1" width="14" height="8" rx="2" stroke="#1a1a1a" strokeWidth="1" fill="none" />
                  <rect x="2" y="2.5" width="10" height="5" rx="1" fill="#1a1a1a" />
                  <rect x="15" y="3.5" width="2" height="3" rx="0.5" fill="#1a1a1a" />
                </svg>
              </div>
            </div>

            {/* Image spacer */}
            <div className="h-[38%] bg-gray-50/30" />

            {/* Content card – slides up */}
            <div className="relative flex-1" style={{ height: "calc(62% - 48px)" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ y: 300, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 300, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="absolute inset-0 overflow-y-auto hide-scrollbar"
                >
                  <ProductCard product={products[activeIndex]} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 rounded-[44px] bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none z-30" />
      </motion.div>
    </div>
  );
}
