"use client";

import { motion } from "framer-motion";
import TrustBadges from "./TrustBadges";
import PhoneMockup from "./PhoneMockup";

export default function HeroSection() {
  return (
    <section className="relative pt-12 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Trust Badges */}
        <div className="flex justify-center mb-8">
          <TrustBadges />
        </div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-medium leading-[1.05] tracking-[-0.04em] text-[#253612] mb-6"
        >
          The Safest Way to{" "}
          <br className="hidden sm:block" />
          Shop for Groceries
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-base sm:text-lg text-olive-600 max-w-[460px] mx-auto mb-8 leading-relaxed"
        >
          Use the Olive Food Scanner App to Instantly Eliminate Harmful
          Ingredients from Your Family&apos;s Diet and Get Expert-Backed Food
          Insights
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-16 sm:mb-20"
        >
          {/* Download for iOS button */}
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#253612] text-white text-sm font-medium rounded-full hover:bg-[#253612]/90 transition-all hover:shadow-lg hover:shadow-[#253612]/20 btn-press group"
          >
            {/* Apple icon */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="currentColor"
              className="opacity-90"
            >
              <path d="M13.35 9.44c-.02-2.08 1.7-3.08 1.78-3.13-0.97-1.42-2.48-1.61-3.01-1.63-1.28-.13-2.5.75-3.15.75-.65 0-1.66-.73-2.73-.71-1.4.02-2.7.82-3.42 2.07-1.46 2.53-.37 6.28 1.05 8.34.7 1.01 1.53 2.14 2.62 2.1 1.05-.04 1.45-.68 2.72-.68 1.27 0 1.63.68 2.74.66 1.13-.02 1.84-.103 2.55-2.08-.05-.02-2.15-.83-2.17-3.28zM11.31 3.51c.58-.7 .97-1.68.86-2.65-.83.03-1.84.55-2.44 1.25-.54.62-1.01 1.62-.88 2.57.93.07 1.88-.47 2.46-1.17z" />
            </svg>
            Download for iOS
          </a>


        </motion.div>

        {/* Phone Mockup */}
        <PhoneMockup />
      </div>
    </section>
  );
}
