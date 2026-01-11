"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function ReflexPreview() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      {/* Pulsing rings */}
      <motion.div
        className="absolute w-24 h-24 rounded-full border-2 border-emerald-400/30"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeOut",
        }}
      />
      <motion.div
        className="absolute w-24 h-24 rounded-full border-2 border-teal-400/30"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeOut",
          delay: 0.5,
        }}
      />

      {/* Target/Logo */}
      <motion.div
        className="relative w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center"
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Image src="/images/team4.jpeg" alt="AVANCE" width={48} height={48} className="rounded-full object-cover" />
      </motion.div>

      {/* Floating reaction times */}
      <motion.div
        className="absolute top-4 right-4 text-xs font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded"
        animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        186ms
      </motion.div>
      <motion.div
        className="absolute bottom-4 left-4 text-xs font-mono text-teal-600 bg-teal-50 px-2 py-1 rounded"
        animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
      >
        214ms
      </motion.div>
    </div>
  )
}
