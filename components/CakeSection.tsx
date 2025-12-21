'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function CakeSection() {
  const [candlesLit, setCandlesLit] = useState(true)

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div 
        className="relative bg-gradient-to-br from-white via-pink-50 to-yellow-50 rounded-3xl shadow-2xl overflow-hidden p-8"
        style={{
          minHeight: '500px',
          boxShadow: '0 25px 50px -12px rgba(251, 191, 36, 0.3), 0 0 0 1px rgba(251, 191, 36, 0.1)'
        }}
      >
        {/* Decorative Border */}
        <div className="absolute inset-3 border-4 border-yellow-200 rounded-2xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[450px]">
          
          {/* Title */}
          <motion.h2
            className="font-cursive text-4xl md:text-5xl text-pink-600 mb-6 text-center text-shadow"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            🎉 Make a Wish! 🎉
          </motion.h2>

          {/* Animated Cake */}
          <motion.div
            className="relative mt-8"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Cake GIF Container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
              {/* Using CSS animation for cake since we can't load external GIF */}
              <div className="relative">
                {/* Cake Base */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                >
                  {/* Cake Layers */}
                  <div className="relative">
                    {/* Bottom Layer */}
                    {/* <div className="w-48 h-16 bg-gradient-to-b from-pink-300 to-pink-400 rounded-lg mx-auto shadow-lg" /> */}
                    <div className="w-32 h-12 bg-gradient-to-b from-pink-100 to-pink-200 rounded-lg mx-auto -mt-2 shadow-lg" />
                    
                    {/* Middle Layer */}
                    <div className="w-40 h-14 bg-gradient-to-b from-pink-200 to-pink-300 rounded-lg mx-auto -mt-2 shadow-lg" />
                    
                    {/* Top Layer */}
                    <div className="w-48 h-16 bg-gradient-to-b from-pink-300 to-pink-400 rounded-lg mx-auto shadow-lg" />
                    
                    {/* Frosting Drips */}
                    {/* <div className="absolute top-[42px] left-1/2 transform -translate-x-1/2 flex gap-4">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-3 h-6 bg-white rounded-b-full"
                          animate={{ height: [24, 30, 24] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                        />
                      ))}
                    </div> */}

                    {/* Candles */}
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex gap-3">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="relative">
                          {/* Candle Body */}
                          <div className="w-3 h-10 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded-sm" />
                          
                          {/* Flame */}
                          {candlesLit && (
                            <motion.div
                              className="absolute -top-4  transform -translate-x-1/2"
                              animate={{
                                scale: [1, 1.2, 0.9, 1.1, 1],
                                rotate: [-2, 2, -2],
                              }}
                              transition={{ duration: 0.3, repeat: Infinity }}
                            >
                              <div className="w-3 h-5 bg-gradient-to-t from-yellow-400 via-orange-400 to-red-400 rounded-full blur-[1px]" />
                              <div className="absolute inset-0 w-2 h-4 bg-yellow-200 rounded-full mx-auto" />
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Cake Decorations */}
                    {/* <div className="absolute top-2 left-1/2 transform -translate-x-1/2 flex gap-2">
                      {['🍓', '🫐', '🍒'].map((fruit, i) => (
                        <motion.span
                          key={i}
                          className="text-xl"
                          animate={{ y: [0, -3, 0] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                        >
                          {fruit}
                        </motion.span>
                      ))}
                    </div> */}
                  </div>
                </motion.div>
              </div>

              {/* Sparkles Around Cake */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-2xl"
                  style={{
                    left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 8)}%`,
                    top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 8)}%`,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.25,
                  }}
                >
                  ✨
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Birthday Text */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.h3
              className="font-display text-3xl md:text-4xl text-pink-600 font-bold"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Happy Birthday!
            </motion.h3>
            <motion.p
              className="text-lg text-pink-500 mt-6 font-cursive"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎈 To the best Mom ever! 🎈
            </motion.p>
          </motion.div>

          {/* Bottom Tap Hint */}
          {/* <motion.p
            className="absolute bottom-4 text-pink-400 text-sm"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨ Tap to continue ✨
          </motion.p> */}
        </div>

        {/* Floating Balloons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['🎈', '🎈', '🎈', '🎁', '🎀'].map((emoji, i) => (
            <motion.div
              key={i}
              className="absolute text-3xl"
              style={{
                left: `${15 + i * 18}%`,
                bottom: '10%',
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [-5, 5, -5],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {emoji}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}