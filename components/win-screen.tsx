"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Trophy, Star, RotateCcw } from "lucide-react"
import { Confetti } from "@/components/confetti"

interface WinScreenProps {
  moves: number
  onPlayAgain: () => void
}

export function WinScreen({ moves, onPlayAgain }: WinScreenProps) {
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  const getRating = () => {
    if (moves <= 12) return { stars: 3, message: "Perfect Memory!" }
    if (moves <= 18) return { stars: 2, message: "Great Job!" }
    return { stars: 1, message: "Well Done!" }
  }

  const rating = getRating()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {showConfetti && <Confetti />}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-primary flex items-center justify-center shadow-xl"
        >
          <Trophy className="w-12 h-12 text-primary-foreground" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl font-bold text-foreground mb-2"
        >
          You Won!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl text-muted-foreground mb-6"
        >
          {rating.message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-2 mb-8"
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
            >
              <Star
                className={`w-10 h-10 ${
                  i < rating.stars ? "text-yellow-400 fill-yellow-400" : "text-muted stroke-muted-foreground/30"
                }`}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-card border border-border rounded-xl p-6 mb-8 shadow-lg"
        >
          <p className="text-sm text-muted-foreground mb-1">Total Moves</p>
          <p className="text-4xl font-bold text-foreground">{moves}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
          <Button
            onClick={onPlayAgain}
            size="lg"
            className="px-10 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </Button>
        </motion.div>
      </motion.div>
    </div>
  )
}
