'use client'

import { motion } from 'framer-motion'

export default function WishSection() {
  const wishes = [
    "You are the most amazing mom",
    "in the entire world! 🌍",
    "",
    "Thank you for your endless love,",
    "your warm hugs, 🤗",
    "and your beautiful smile 😊",
    "",
    "May all your dreams come true",
    "on this special day! ⭐",
    "",
    "We love you more than",
    "words can ever express! 💕"
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const lineVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  }

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, scale: 0.8, rotateX: 90 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -100 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div
        className="relative bg-gradient-to-br from-white via-pink-50 to-purple-50 rounded-3xl shadow-2xl overflow-hidden p-8"
        style={{
          minHeight: '550px',
          boxShadow: '0 25px 50px -12px rgba(168, 85, 247, 0.3), 0 0 0 1px rgba(168, 85, 247, 0.1)'
        }}
      >
        {/* Decorative Border */}
        <div className="absolute inset-3 border-4 border-purple-200 rounded-2xl pointer-events-none" />
        <div className="absolute inset-5 border-2 border-pink-100 rounded-xl pointer-events-none" />

        {/* Corner Hearts */}
        <motion.div
          className="absolute top-5 left-5 text-2xl"
          animate={{ scale: [1, 1.2, 1], rotate: [-10, 10, -10] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💜
        </motion.div>
        <motion.div
          className="absolute top-5 right-5 text-2xl"
          animate={{ scale: [1, 1.2, 1], rotate: [10, -10, 10] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >
          💖
        </motion.div>
        <motion.div
          className="absolute bottom-5 left-5 text-2xl"
          animate={{ scale: [1, 1.2, 1], rotate: [-10, 10, -10] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          💗
        </motion.div>
        <motion.div
          className="absolute bottom-5 right-5 text-2xl"
          animate={{ scale: [1, 1.2, 1], rotate: [10, -10, 10] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        >
          💝
        </motion.div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[480px] py-4">
          
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <h2 className="font-cursive text-4xl md:text-5xl text-pink-600 text-center text-shadow-lg">
              ✨ Our Wishes ✨
            </h2>
          </motion.div>

          {/* Wish Lines */}
          <motion.div
            className="text-center space-y-2 max-w-md mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {wishes.map((line, index) => (
              <motion.p
                key={index}
                className={`font-display ${
                  line === "" 
                    ? "h-2" 
                    : index === 0 || index === wishes.length - 1
                    ? "text-xl md:text-2xl text-pink-600 font-semibold"
                    : "text-lg md:text-xl text-gray-700"
                }`}
                variants={lineVariants}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          {/* Signature */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
          >
            <motion.p
              className="font-cursive text-2xl md:text-3xl text-purple-600"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              With all our love,
            </motion.p>
            <motion.p
              className="font-cursive text-3xl md:text-4xl text-pink-600 mt-2 gradient-text"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Your Family 💕
            </motion.p>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['🌸', '🌺', '🌷', '💐', '🌹', '✨', '💫'].map((emoji, i) => (
            <motion.div
              key={i}
              className="absolute text-xl"
              style={{
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 80 + 10}%`,
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 10, -10, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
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