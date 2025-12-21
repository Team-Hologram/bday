'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface ConfettiPiece {
  id: number
  x: number
  color: string
  delay: number
  duration: number
  size: number
  rotation: number
  shape: 'circle' | 'square' | 'star'
}

export default function Confetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    const colors = [
      '#f472b6', // pink-400
      '#ec4899', // pink-500
      '#fbbf24', // amber-400
      '#a78bfa', // violet-400
      '#f87171', // red-400
      '#34d399', // emerald-400
      '#60a5fa', // blue-400
      '#fcd34d', // amber-300
    ]

    const shapes: ('circle' | 'square' | 'star')[] = ['circle', 'square', 'star']

    const newPieces: ConfettiPiece[] = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 2,
      size: 8 + Math.random() * 12,
      rotation: Math.random() * 720,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    }))

    setPieces(newPieces)
  }, [])

  const getShapeStyle = (piece: ConfettiPiece) => {
    switch (piece.shape) {
      case 'circle':
        return 'rounded-full'
      case 'square':
        return 'rounded-sm'
      case 'star':
        return ''
      default:
        return 'rounded-full'
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          className={`absolute ${getShapeStyle(piece)}`}
          style={{
            left: `${piece.x}%`,
            width: piece.shape === 'star' ? 0 : piece.size,
            height: piece.shape === 'star' ? 0 : piece.size,
            backgroundColor: piece.shape !== 'star' ? piece.color : 'transparent',
            borderLeft: piece.shape === 'star' ? `${piece.size / 2}px solid transparent` : undefined,
            borderRight: piece.shape === 'star' ? `${piece.size / 2}px solid transparent` : undefined,
            borderBottom: piece.shape === 'star' ? `${piece.size}px solid ${piece.color}` : undefined,
          }}
          initial={{
            y: -20,
            x: 0,
            opacity: 1,
            rotate: 0,
          }}
          animate={{
            y: window.innerHeight + 100,
            x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50],
            opacity: [1, 1, 0],
            rotate: piece.rotation,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeOut",
          }}
        />
      ))}
      
      {/* Emoji Confetti */}
      {['🎉', '🎊', '🎈', '🎁', '⭐', '✨', '💖', '🎂'].map((emoji, i) => (
        <motion.div
          key={`emoji-${i}`}
          className="absolute text-2xl"
          style={{
            left: `${10 + i * 12}%`,
          }}
          initial={{
            y: -50,
            opacity: 1,
            rotate: 0,
          }}
          animate={{
            y: window.innerHeight + 100,
            rotate: 720,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 4,
            delay: i * 0.2,
            ease: "easeOut",
          }}
        >
          {emoji}
        </motion.div>
      ))}
    </div>
  )
}