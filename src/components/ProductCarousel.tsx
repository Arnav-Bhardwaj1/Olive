"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

const CYCLE_INTERVAL = 4000;

/**
 * ProductCarousel renders two layers inside the phone screen:
 * 1. TOP: A horizontal strip of 3 visible images (prev, current, next)
 *    that slides RIGHT → LEFT. Adjacent product images peek from the edges.
 * 2. BOTTOM: A content card that slides UP from below, synced with images.
 */
export default function ProductCarousel({
  onIndexChange,
}: {
  onIndexChange?: (index: number) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const advance = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % products.length);
  }, []);

  useEffect(() => {
    onIndexChange?.(activeIndex);
  }, [activeIndex, onIndexChange]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(advance, CYCLE_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, advance]);

  // Get indices for the visible 3-image strip (prev, current, next)
  const getWrappedIndex = (offset: number) =>
    (activeIndex + offset + products.length) % products.length;

  return (
    <div
      className="relative w-full h-full flex flex-col overflow-hidden bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── TOP: Horizontal image strip (3 images visible) ── */}
      <div className="relative w-full h-[42%] overflow-hidden bg-gray-50/50">
        {/*
          We show a 3-image strip. The container is 300% wide.
          We always position so the CENTER image (index 1) is visible,
          then animate the whole strip to slide left on advance.
        */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="absolute inset-0 flex"
            initial={{ x: "33.33%" }}
            animate={{ x: "0%" }}
            exit={{ x: "-33.33%" }}
            transition={{
              duration: 0.7,
              ease: [0.4, 0, 0.2, 1],
            }}
            style={{ width: "300%" }}
          >
            {/* Previous product image */}
            <div className="relative h-full flex-1 overflow-hidden">
              <Image
                src={products[getWrappedIndex(-1)].image}
                alt={products[getWrappedIndex(-1)].name}
                fill
                className="object-cover scale-95 rounded-lg opacity-60"
                sizes="320px"
              />
            </div>
            {/* Current product image */}
            <div className="relative h-full flex-1 overflow-hidden">
              <Image
                src={products[activeIndex].image}
                alt={products[activeIndex].name}
                fill
                className="object-cover"
                sizes="320px"
                priority
              />
            </div>
            {/* Next product image */}
            <div className="relative h-full flex-1 overflow-hidden">
              <Image
                src={products[getWrappedIndex(1)].image}
                alt={products[getWrappedIndex(1)].name}
                fill
                className="object-cover scale-95 rounded-lg opacity-60"
                sizes="320px"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Soft vignette edges */}
        <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white/30 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white/30 to-transparent z-10 pointer-events-none" />
      </div>

      {/* ── BOTTOM: Content card sliding up, synced with image ── */}
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{
              duration: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: 0.1,
            }}
            className="absolute inset-0 overflow-y-auto hide-scrollbar"
          >
            <ProductCard product={products[activeIndex]} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
