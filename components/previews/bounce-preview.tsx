"use client"

import { motion } from "framer-motion"

export function BouncePreview() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Ball */}
      <motion.div
        className="w-6 h-6 bg-gradient-to-br from-orange-400 to-red-500 rounded-full shadow-lg"
        animate={{
          x: [-40, 40, -40],
          y: [-30, 30, -30],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      {/* Paddle */}
      <motion.div
        className="absolute bottom-8 w-20 h-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-md"
        animate={{ x: [-30, 30, -30] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Trail effect */}
      <motion.div
        className="absolute w-4 h-4 bg-orange-300 rounded-full opacity-30 blur-sm"
        animate={{
          x: [-40, 40, -40],
          y: [-30, 30, -30],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
          delay: 0.1,
        }}
      />
    </div>
  )
}
