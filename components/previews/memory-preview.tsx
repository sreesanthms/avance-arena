"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export function MemoryPreview() {
  const [flippedCards, setFlippedCards] = useState<number[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      const randomCards = [Math.floor(Math.random() * 4), Math.floor(Math.random() * 4)]
      setFlippedCards(randomCards)

      setTimeout(() => setFlippedCards([]), 800)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const cardColors = ["bg-violet-400", "bg-purple-400", "bg-pink-400", "bg-indigo-400"]

  return (
    <div className="absolute inset-0 flex items-center justify-center p-4">
      <div className="grid grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="w-14 h-14 md:w-16 md:h-16 rounded-xl perspective"
            animate={{ rotateY: flippedCards.includes(i) ? 180 : 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="relative w-full h-full">
              <div
                className={`absolute inset-0 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 shadow-md backface-hidden ${
                  flippedCards.includes(i) ? "opacity-0" : "opacity-100"
                }`}
              />
              <motion.div
                className={`absolute inset-0 rounded-xl ${cardColors[i]} shadow-md`}
                style={{ rotateY: 180 }}
                animate={{ opacity: flippedCards.includes(i) ? 1 : 0 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
