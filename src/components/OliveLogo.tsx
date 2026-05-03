import React from 'react';

export default function OliveLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      width="140"
      height="56"
      viewBox="0 0 110 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* The Olive "O" */}
      <g transform="translate(18, 22)">
        {/* Olive Body */}
        <path
          d="M0 -12 C10 -12, 14 -4, 14 4 C14 12, 10 16, 0 16 C-10 16, -14 12, -14 4 C-14 -4, -10 -12, 0 -12 Z"
          fill="#9fba3b"
        />
        {/* Left Eye */}
        <circle cx="-4" cy="2" r="1.5" fill="#333" />
        {/* Right Eye */}
        <circle cx="4" cy="2" r="1.5" fill="#333" />
        {/* Blush Left */}
        <circle cx="-6.5" cy="4" r="2" fill="#ff99aa" opacity="0.6" filter="blur(0.5px)" />
        {/* Blush Right */}
        <circle cx="6.5" cy="4" r="2" fill="#ff99aa" opacity="0.6" filter="blur(0.5px)" />
        {/* Smile */}
        <path d="M-1.5 4 Q0 6, 1.5 4" stroke="#333" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        {/* Stem */}
        <path d="M-1 -12 Q-2 -16, -4 -18" stroke="#a88452" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Leaf */}
        <path d="M-1 -14 C4 -18, 12 -18, 14 -12 C14 -8, 8 -8, -1 -12 Z" fill="#7a9926" />
      </g>
      
      {/* "live" Text using perfectly rounded strokes */}
      <g 
        transform="translate(42, 26)" 
        stroke="#9fba3b" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none"
      >
        {/* l */}
        <path d="M0 -16 L0 8" />
        {/* i */}
        <path d="M8 -16 L8 -15.9" /> {/* dot */}
        <path d="M8 -5 L8 8" /> {/* body */}
        {/* v */}
        <path d="M16 -5 L22 8 L28 -5" />
        {/* e */}
        <path d="M34 0 L43 0 C43 -8, 34 -9, 34 0 C34 7, 41 10, 45 6" />
      </g>
    </svg>
  );
}
