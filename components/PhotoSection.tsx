'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'

export default function PhotoSection() {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div
        className="relative bg-gradient-to-br from-white via-pink-50 to-rose-100 rounded-3xl shadow-2xl overflow-hidden p-6"
        style={{
          minHeight: '600px',
          boxShadow: '0 25px 50px -12px rgba(236, 72, 153, 0.4), 0 0 0 1px rgba(236, 72, 153, 0.1)'
        }}
      >
        {/* Decorative Frame */}
        <motion.div
          className="absolute inset-2 border-8 border-double border-pink-300 rounded-2xl pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        />

        {/* Inner Decorative Border */}
        <motion.div
          className="absolute inset-6 border-4 border-pink-200 rounded-xl pointer-events-none"
          style={{
            borderStyle: 'dashed',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[550px] py-6">
          
          {/* Title */}
          <motion.h2
            className="font-cursive text-3xl md:text-4xl text-pink-600 mb-4 text-center text-shadow"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            🏠 Our Beautiful Family 🏠
          </motion.h2>

          {/* Photo Frame */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: 0.5, 
              type: "spring", 
              stiffness: 100,
              damping: 15 
            }}
          >
            {/* Photo Container */}
            <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl glow">
              {/* Photo Frame Border */}
              <div className="absolute inset-0 border-8 border-white rounded-2xl z-10 pointer-events-none" />
              
              {/* Placeholder/Demo Photo - Replace with actual family photo */}
              <div className="w-full h-full bg-gradient-to-br from-pink-200 via-purple-200 to-pink-300 flex items-center justify-center">
                {/* Family Emoji Representation */}
                <motion.div
                  className="text-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring" }}
                >
                  <Image
                  src="/family.jpeg"
                  alt="Our Beautiful Family"
                  fill
                  className="object-cover"
                  onLoadingComplete={() => setImageLoaded(true)}
                />
                  {/* <div className="text-6xl mb-2">
                    👨‍👩‍👧‍👦
                  </div>
                  <p className="text-pink-700 font-medium text-sm">
                    [Add your family photo]
                  </p>
                  <p className="text-pink-500 text-xs mt-1">
                    Replace in /public/family-photo.jpg
                  </p> */}
                </motion.div>

                {/* If you have an actual image, use this instead:
                <Image
                  src="/family-photo.jpg"
                  alt="Our Beautiful Family"
                  fill
                  className="object-cover"
                  onLoadingComplete={() => setImageLoaded(true)}
                />
                */}
              </div>

              {/* Photo Reveal Animation Overlay */}
              <motion.div
                className="absolute inset-0 bg-pink-300"
                initial={{ clipPath: 'circle(100% at 50% 50%)' }}
                animate={{ clipPath: 'circle(0% at 50% 50%)' }}
                transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
              />
            </div>

            {/* Corner Decorations */}
            {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((position, i) => (
              <motion.div
                key={i}
                className={`absolute ${position} w-12 h-12 -m-4`}
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 1.2 + i * 0.1 }}
              >
                <div className="text-3xl">
                  {['🌹', '🌸', '🌺', '🌷'][i]}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Caption */}
          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <motion.p
              className="font-display text-xl md:text-2xl text-pink-700 font-semibold"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Together Forever 💕
            </motion.p>
            <motion.p
              className="font-cursive text-lg text-pink-500 mt-2"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              We are blessed to have you, Mom!
            </motion.p>
          </motion.div>

          {/* Final Message */}
          <motion.div
            className="mt-6 text-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <motion.div
              className="bg-gradient-to-r from-pink-100 via-purple-100 to-pink-100 rounded-2xl p-4 shadow-lg"
              animate={{ 
                boxShadow: [
                  '0 10px 25px rgba(236, 72, 153, 0.2)',
                  '0 10px 40px rgba(236, 72, 153, 0.4)',
                  '0 10px 25px rgba(236, 72, 153, 0.2)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <p className="font-cursive text-2xl md:text-3xl gradient-text font-bold">
                Happy Birthday, Mom! 🎂
              </p>
              <p className="text-pink-600 mt-1">
                We love you to the moon and back! 🌙✨
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              {['💕', '💖', '💗', '❤️', '🩷', '💝'][i % 6]}
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Line */}
        <motion.div
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
          initial={{ width: 0 }}
          animate={{ width: '60%' }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <div className="h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent rounded-full" />
        </motion.div>
      </div>
    </motion.div>
  )
}