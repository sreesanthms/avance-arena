"use client"

import { motion } from "framer-motion"
import { GameCard } from "@/components/game-card"
import { Brain, Zap, Target, Focus, ArrowLeft } from "lucide-react"
import Link from "next/link"

export function GameSelection() {
  return (
    <div className="min-h-screen px-4 py-12">
      {/* Header */}
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Choose Your Challenge
          </span>
        </h2>
        <p className="text-slate-500 text-lg">Select a game and prove your skills</p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8">
        <GameCard
          title="Logo Recall Challenge"
          description="Test your memory by matching team logos. Flip cards, find pairs, and beat your best score!"
          icon={Brain}
          href="/memory-game"
          previewType="memory"
          gradient="from-violet-500 to-purple-600"
          delay={0.1}
        />
        <GameCard
          title="Reflex Bounce Challenge"
          description="Control the paddle. Don't miss the logo. How long can you keep the ball in play?"
          icon={Zap}
          href="/bounce-game"
          previewType="bounce"
          gradient="from-orange-500 to-red-600"
          delay={0.2}
        />
        <GameCard
          title="Team Reflex Test"
          description="Test your reaction speed! Click the AVANCE logo as fast as possible when it appears."
          icon={Target}
          href="/reflex-game"
          previewType="reflex"
          gradient="from-emerald-500 to-teal-600"
          delay={0.3}
        />
        <GameCard
          title="Focus Challenge Pro"
          description="Think fast, stay sharp! Is the number safe or out? Beat the clock as pressure builds!"
          icon={Focus}
          href="/focus-game"
          previewType="focus"
          gradient="from-amber-500 to-yellow-600"
          delay={0.4}
        />
      </div>

      {/* Back Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center mt-16"
      >
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault()
            window.location.reload()
          }}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </motion.div>
    </div>
  )
}
