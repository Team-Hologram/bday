'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FrontCard from './FrontCard'
import CakeSection from './CakeSection'
import WishSection from './WishSection'
import PhotoSection from './PhotoSection'
import Confetti from './Confetti'
import TapIndicator from './TapIndicator'
import { useAudio } from '@/hooks/useAudio'

type Stage = 'front' | 'opening' | 'cake' | 'wish' | 'photo'

export default function BirthdayCard() {
  const [stage, setStage] = useState<Stage>('front')
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowHeight, setWindowHeight] = useState('100vh')
  
  // Audio hook for birthday song
  const { fadeIn, fadeOut, stop } = useAudio('/birthday-song.mp3', {
    volume: 0.6,
    loop: true
  })

  // Track previous stage to detect transitions
  const prevStageRef = useRef<Stage>('front')

  // Fix for mobile viewport height
  useEffect(() => {
    const updateHeight = () => {
      setWindowHeight(`${window.innerHeight}px`)
    }
    
    updateHeight()
    window.addEventListener('resize', updateHeight)
    window.addEventListener('orientationchange', updateHeight)
    
    return () => {
      window.removeEventListener('resize', updateHeight)
      window.removeEventListener('orientationchange', updateHeight)
    }
  }, [])

  // Handle music based on stage changes
  useEffect(() => {
    const prevStage = prevStageRef.current
    
    // Entering cake section
    if (stage === 'cake' && prevStage !== 'cake') {
      fadeIn(1500) // Fade in over 1.5 seconds
    }
    
    // Leaving cake section
    if (prevStage === 'cake' && stage !== 'cake') {
      fadeOut(1000) // Fade out over 1 second
    }
    
    prevStageRef.current = stage
  }, [stage, fadeIn, fadeOut])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stop()
    }
  }, [stop])

  const handleTap = useCallback(() => {
    switch (stage) {
      case 'front':
        setStage('opening')
        setTimeout(() => {
          setStage('cake')
          setShowConfetti(true)
          setTimeout(() => setShowConfetti(false), 5000)
        }, 1500)
        break
      case 'cake':
        setStage('wish')
        break
      case 'wish':
        setStage('photo')
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 5000)
        break
      case 'photo':
        // Optional: Reset to beginning
        // setStage('front')
        break
    }
  }, [stage])

  return (
    <div 
      className="relative w-full overflow-hidden cursor-pointer select-none"
      onClick={handleTap}
      style={{
        height: windowHeight,
        background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 30%, #fbcfe8 60%, #f9a8d4 100%)'
      }}
    >
      {/* Animated Background Elements */}
      <BackgroundDecorations />
      
      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && <Confetti />}
      </AnimatePresence>

      {/* Main Content - Centered Container */}
      <div 
        className="absolute inset-0 flex items-center justify-center p-4 safe-area-top safe-area-bottom"
        style={{ height: windowHeight }}
      >
        <div className="w-full max-w-md mx-auto">
          <AnimatePresence mode="wait">
            {/* Front of Card */}
            {(stage === 'front' || stage === 'opening') && (
              <FrontCard key="front" isOpening={stage === 'opening'} />
            )}

            {/* Cake Section */}
            {stage === 'cake' && (
              <CakeSection key="cake" />
            )}

            {/* Wish Section */}
            {stage === 'wish' && (
              <WishSection key="wish" />
            )}

            {/* Photo Section */}
            {stage === 'photo' && (
              <PhotoSection key="photo" />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Hearts */}
      <FloatingHearts windowHeight={windowHeight} />
      
      {/* Music indicator when playing */}
      <AnimatePresence>
        {stage === 'cake' && <MusicIndicator />}
      </AnimatePresence>
    </div>
  )
}

// Music Playing Indicator
function MusicIndicator() {
  return (
    <motion.div
      className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-sm rounded-full px-3 py-2 shadow-lg flex items-center gap-2"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated music bars */}
      <div className="flex items-end gap-0.5 h-4">
        {[1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="w-1 bg-pink-500 rounded-full"
            animate={{
              height: ['40%', '100%', '60%', '80%', '40%'],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
      <span className="text-pink-600 text-xs font-medium">🎵</span>
    </motion.div>
  )
}

// Background Decorations Component
function BackgroundDecorations() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient Orbs */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-pink-300/30 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-pink-400/20 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-yellow-300/20 blur-2xl"
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Sparkle Stars */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-400"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 14 + 8}px`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        >
          ✦
        </motion.div>
      ))}
    </div>
  )
}

// Floating Hearts Component
function FloatingHearts({ windowHeight }: { windowHeight: string }) {
  const hearts = ['💕', '💖', '💗', '💝', '❤️', '🩷']
  const numericHeight = parseInt(windowHeight) || 800
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-xl"
          style={{
            left: `${15 + Math.random() * 70}%`,
            bottom: '-30px',
          }}
          animate={{
            y: [0, -(numericHeight + 50)],
            x: [0, Math.sin(i) * 30],
            rotate: [0, 360],
            opacity: [1, 0.8, 0],
          }}
          transition={{
            duration: 6 + Math.random() * 3,
            repeat: Infinity,
            delay: i * 1.2,
            ease: "easeOut"
          }}
        >
          {hearts[i % hearts.length]}
        </motion.div>
      ))}
    </div>
  )
}