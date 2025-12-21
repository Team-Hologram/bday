'use client'

import { motion } from 'framer-motion'

interface TapIndicatorProps {
  stage: string
}

export default function TapIndicator({ stage }: TapIndicatorProps) {
  // const getMessage = () => {
  //   switch (stage) {
  //     case 'front':
  //       return 'Tap to open'
  //     case 'cake':
  //       return 'Tap to see wishes'
  //     case 'wish':
  //       return 'Tap to see photo'
  //     default:
  //       return 'Tap anywhere'
  //   }
  // }

  return (
    <motion.div
      className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
    >
      <motion.div
        className="flex flex-col items-center gap-2"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {/* Tap Icon */}
        <motion.div
          className="relative"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {/* Hand Icon */}
          <div className="text-4xl">👆</div>
          
          {/* Ripple Effect */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-pink-400"
            animate={{
              scale: [1, 2],
              opacity: [0.8, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-pink-300"
            animate={{
              scale: [1, 2],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: 0.3,
            }}
          />
        </motion.div>

        {/* Text */}
        {/* <motion.p
          className="text-pink-600 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full shadow-md"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ✨ {getMessage()} ✨
        </motion.p> */}
      </motion.div>
    </motion.div>
  )
}