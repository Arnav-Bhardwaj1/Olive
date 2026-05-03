"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const avatars = [
  { src: "/images/avatars/avatar-1.png", alt: "Happy parent" },
  { src: "/images/avatars/avatar-2.png", alt: "Satisfied user" },
  { src: "/images/avatars/avatar-3.png", alt: "Healthy family member" },
  { src: "/images/avatars/avatar-4.png", alt: "Olive community member" },
];

export default function TrustBadges() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="flex items-center gap-3"
    >
      <div className="flex items-center">
        {avatars.map((avatar, i) => (
          <div
            key={i}
            className="relative w-9 h-9 rounded-full border-2 border-white overflow-hidden shadow-sm"
            style={{
              marginLeft: i > 0 ? "-8px" : "0",
              zIndex: 10 - i,
            }}
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              fill
              className="object-cover"
              sizes="36px"
            />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 text-sm text-olive-600">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-olive-500 flex-shrink-0"
        >
          <path
            d="M8 1L10.1 5.3L15 6L11.5 9.4L12.3 14.3L8 12L3.7 14.3L4.5 9.4L1 6L5.9 5.3L8 1Z"
            fill="currentColor"
          />
        </svg>
        <span className="text-olive-600/80">
          Trusted by thousands of healthy families
        </span>
      </div>
    </motion.div>
  );
}
