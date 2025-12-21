"use client";

import { motion } from "framer-motion";

interface FrontCardProps {
  isOpening: boolean;
}

export default function FrontCard({ isOpening }: FrontCardProps) {
  return (
    <motion.div
      className="card-container w-full"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className={`relative bg-gradient-to-br from-white via-pink-50 to-pink-100 rounded-3xl shadow-2xl overflow-hidden ${
          isOpening ? "card-flip flipped" : ""
        }`}
        style={{
          minHeight: "500px",
          boxShadow:
            "0 25px 50px -12px rgba(236, 72, 153, 0.3), 0 0 0 1px rgba(236, 72, 153, 0.1)",
        }}
        animate={isOpening ? { rotateY: -180 } : { rotateY: 0 }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Front Side of Card */}
        <div className="card-front absolute inset-0 p-8 flex flex-col items-center justify-center">
          {/* Decorative Border */}
          <div className="absolute inset-4 border-4 border-pink-200 rounded-2xl pointer-events-none" />
          <div className="absolute inset-6 border-2 border-pink-100 rounded-xl pointer-events-none" />

          {/* Corner Decorations */}
          <div className="absolute top-6 left-6 text-3xl">🌸</div>
          <div className="absolute top-6 right-6 text-3xl">🌸</div>
          <div className="absolute bottom-6 left-6 text-3xl">🌺</div>
          <div className="absolute bottom-6 right-6 text-3xl">🌺</div>

          {/* Main Content */}
          <motion.div
            className="text-center z-10"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Envelope Emoji */}
            <motion.div
              className="text-7xl mb-6"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💌
            </motion.div>

            {/* Title */}
            <motion.h1
              className="font-cursive text-5xl md:text-6xl text-pink-600 mb-4 text-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              For You,
            </motion.h1>

            <motion.h2
              className="font-display text-4xl md:text-5xl text-pink-700 mb-6 font-bold gradient-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Dear Mom
            </motion.h2>

            {/* Heart Decoration */}
            <motion.div
              className="text-5xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💝
            </motion.div>
          </motion.div>

          {/* Shimmer Effect */}
          <div className="absolute inset-0 shimmer rounded-3xl pointer-events-none" />
        </div>

        {/* Back Side (visible when flipped) */}
        <div className="card-back absolute inset-0 bg-gradient-to-br from-pink-100 to-pink-200 rounded-3xl flex items-center justify-center">
          <motion.div
            className="text-6xl"
            animate={{
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎂
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
