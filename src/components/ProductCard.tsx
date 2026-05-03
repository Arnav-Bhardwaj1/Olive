"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Product } from "@/data/products";

function getScoreColor(score: number): string {
  if (score >= 75) return "#27ae60";
  if (score >= 50) return "#f39c12";
  return "#e74c3c";
}

function getScoreBg(score: number): string {
  if (score >= 75) return "bg-green-50";
  if (score >= 50) return "bg-yellow-50";
  return "bg-red-50";
}

/**
 * The content card portion that appears below the image strip.
 * Slides up from below when the active product changes.
 */
export default function ProductCard({ product }: { product: Product }) {
  const scoreColor = getScoreColor(product.score);
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (product.score / 100) * circumference;

  return (
    <div className="w-full flex flex-col bg-white">
      {/* Product name + brand + thumbnail */}
      <div className="flex items-start gap-3 px-4 pt-4 pb-3">
        {/* Small thumbnail */}
        <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 relative">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-olive-900 leading-tight">
            {product.name}
          </h3>
          <p className="text-xs text-olive-500 mt-0.5">{product.brand}</p>
        </div>
      </div>

      {/* Score Section */}
      <div className="px-4 pb-3 flex items-center gap-3">
        <div
          className={`relative w-14 h-14 flex-shrink-0 rounded-full ${getScoreBg(product.score)} flex items-center justify-center`}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 100 100"
            className="absolute -rotate-90"
          >
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#e5e7eb"
              strokeWidth="6"
              fill="none"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              stroke={scoreColor}
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            />
          </svg>
          <div className="relative z-10 text-center">
            <span
              className="text-base font-bold leading-none"
              style={{ color: scoreColor }}
            >
              {product.score}
            </span>
            <span className="text-[9px] text-olive-500 block">/100</span>
          </div>
        </div>
        <span
          className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold text-white"
          style={{ backgroundColor: scoreColor }}
        >
          {product.scoreLabel}
        </span>
      </div>

      {/* Oliver Says Section */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-1.5 mb-1.5">
          <div className="w-4 h-4 rounded-full bg-olive-600 flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <circle cx="5" cy="5" r="3.5" fill="#8a9468" />
              <circle cx="4.2" cy="4.5" r="1.2" fill="#6b7a42" opacity="0.6" />
            </svg>
          </div>
          <span className="text-xs font-bold text-olive-900">
            Oliver Says:
          </span>
        </div>
        <p className="text-[11px] text-olive-600 leading-relaxed line-clamp-5">
          &quot;{product.analysis}&quot;
        </p>
      </div>

      {/* Breakdown teaser */}
      <div className="mx-4 pt-2.5 pb-3 border-t border-olive-100">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-olive-900">Breakdown</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            className="text-olive-400"
          >
            <path
              d="M6 4L10 8L6 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
