"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LandingScreen } from "@/components/landing-screen"
import { GameBoard } from "@/components/game-board"
import { WinScreen } from "@/components/win-screen"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export type GameState = "landing" | "playing" | "won"

export default function MemoryGamePage() {
  const [gameState, setGameState] = useState<GameState>("landing")
  const [moves, setMoves] = useState(0)

  const handleStartGame = () => {
    setMoves(0)
    setGameState("playing")
  }

  const handleWin = () => {
    setGameState("won")
  }

  const handlePlayAgain = () => {
    setMoves(0)
    setGameState("playing")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
      {/* Back button */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all text-slate-600 hover:text-slate-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Arena</span>
        </Link>
      </motion.div>

      <AnimatePresence mode="wait">
        {gameState === "landing" && (
          <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LandingScreen onStart={handleStartGame} />
          </motion.div>
        )}
        {gameState === "playing" && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <GameBoard onWin={handleWin} moves={moves} setMoves={setMoves} />
          </motion.div>
        )}
        {gameState === "won" && (
          <motion.div key="won" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <WinScreen moves={moves} onPlayAgain={handlePlayAgain} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
