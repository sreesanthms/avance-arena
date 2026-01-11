"use client"

import type React from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Play, RotateCcw, Trophy } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Confetti } from "@/components/confetti"

type GameState = "idle" | "playing" | "gameOver"

const PADDLE_WIDTH = 120
const PADDLE_HEIGHT = 16
const BALL_SIZE = 40
const GAME_WIDTH = 600
const GAME_HEIGHT = 500

export default function BounceGamePage() {
  const [gameState, setGameState] = useState<GameState>("idle")
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [ballPos, setBallPos] = useState({ x: GAME_WIDTH / 2, y: GAME_HEIGHT / 2 })
  const [ballVel, setBallVel] = useState({ x: 4, y: 4 })
  const [paddleX, setPaddleX] = useState(GAME_WIDTH / 2 - PADDLE_WIDTH / 2)
  const gameRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()

  const resetGame = useCallback(() => {
    setBallPos({ x: GAME_WIDTH / 2, y: 100 })
    setBallVel({ x: (Math.random() > 0.5 ? 1 : -1) * 4, y: 4 })
    setPaddleX(GAME_WIDTH / 2 - PADDLE_WIDTH / 2)
    setScore(0)
  }, [])

  const startGame = () => {
    resetGame()
    setGameState("playing")
  }

  // Mouse/touch paddle control
  const handleMouseMove = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (gameState !== "playing" || !gameRef.current) return

      const rect = gameRef.current.getBoundingClientRect()
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
      const x = clientX - rect.left - PADDLE_WIDTH / 2
      setPaddleX(Math.max(0, Math.min(GAME_WIDTH - PADDLE_WIDTH, x)))
    },
    [gameState],
  )

  // Game loop
  useEffect(() => {
    if (gameState !== "playing") return

    const gameLoop = () => {
      setBallPos((prev) => {
        let newX = prev.x + ballVel.x
        let newY = prev.y + ballVel.y
        let newVelX = ballVel.x
        let newVelY = ballVel.y

        // Wall collisions (left/right)
        if (newX <= 0 || newX >= GAME_WIDTH - BALL_SIZE) {
          newVelX = -newVelX
          newX = Math.max(0, Math.min(GAME_WIDTH - BALL_SIZE, newX))
        }

        // Top wall collision
        if (newY <= 0) {
          newVelY = Math.abs(newVelY)
          newY = 0
        }

        // Paddle collision
        const paddleTop = GAME_HEIGHT - PADDLE_HEIGHT - 20
        if (
          newY + BALL_SIZE >= paddleTop &&
          newY + BALL_SIZE <= paddleTop + PADDLE_HEIGHT + 10 &&
          newX + BALL_SIZE >= paddleX &&
          newX <= paddleX + PADDLE_WIDTH
        ) {
          newVelY = -Math.abs(newVelY) * 1.02 // Slight speed increase
          newY = paddleTop - BALL_SIZE

          // Add angle based on where ball hits paddle
          const hitPoint = (newX + BALL_SIZE / 2 - paddleX) / PADDLE_WIDTH
          newVelX = newVelX + (hitPoint - 0.5) * 3

          // Cap velocity
          newVelX = Math.max(-10, Math.min(10, newVelX))
          newVelY = Math.max(-10, Math.min(-4, newVelY))

          setScore((s) => s + 1)
        }

        // Bottom - game over
        if (newY >= GAME_HEIGHT) {
          setGameState("gameOver")
          setHighScore((prev) => Math.max(prev, score))
          return prev
        }

        setBallVel({ x: newVelX, y: newVelY })
        return { x: newX, y: newY }
      })

      animationRef.current = requestAnimationFrame(gameLoop)
    }

    animationRef.current = requestAnimationFrame(gameLoop)

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [gameState, ballVel, paddleX, score])

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex flex-col items-center justify-center p-4">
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

      {/* Title */}
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
            Reflex Bounce Challenge
          </span>
        </h1>
        <div className="flex items-center justify-center gap-6 text-slate-600">
          <span className="text-lg">
            Score: <strong className="text-orange-500">{score}</strong>
          </span>
          <span className="text-sm">
            Best: <strong>{highScore}</strong>
          </span>
        </div>
      </motion.div>

      {/* Game Area */}
      <motion.div
        ref={gameRef}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative bg-gradient-to-b from-slate-100 to-slate-200 rounded-3xl shadow-2xl overflow-hidden cursor-none"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT, maxWidth: "95vw" }}
        onMouseMove={handleMouseMove}
        onTouchMove={handleMouseMove}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <AnimatePresence>
          {gameState === "idle" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-20"
            >
              <Image src="/images/team4.jpeg" alt="Logo" width={80} height={80} className="rounded-xl mb-6 shadow-lg" />
              <h2 className="text-2xl font-bold text-slate-700 mb-2">Ready to Play?</h2>
              <p className="text-slate-500 mb-6">Move your paddle to bounce the logo!</p>
              <Button
                onClick={startGame}
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full px-8"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Game
              </Button>
            </motion.div>
          )}

          {gameState === "gameOver" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm z-20"
            >
              {score >= 10 && <Confetti />}
              <Trophy className="w-16 h-16 text-orange-500 mb-4" />
              <h2 className="text-3xl font-bold text-slate-700 mb-2">Game Over!</h2>
              <p className="text-xl text-slate-600 mb-1">
                Score: <strong className="text-orange-500">{score}</strong>
              </p>
              {score === highScore && score > 0 && <p className="text-green-500 font-semibold mb-4">New High Score!</p>}
              <Button
                onClick={startGame}
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full px-8 mt-4"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Play Again
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ball with logo */}
        {gameState === "playing" && (
          <motion.div
            className="absolute rounded-full shadow-lg overflow-hidden"
            style={{
              width: BALL_SIZE,
              height: BALL_SIZE,
              left: ballPos.x,
              top: ballPos.y,
            }}
            animate={{
              rotate: ballVel.x > 0 ? 360 : -360,
            }}
            transition={{
              rotate: { duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
            }}
          >
            <Image src="/images/team4.jpeg" alt="Ball" fill className="object-cover" />
          </motion.div>
        )}

        {/* Paddle */}
        <motion.div
          className="absolute rounded-full shadow-lg"
          style={{
            width: PADDLE_WIDTH,
            height: PADDLE_HEIGHT,
            left: paddleX,
            top: GAME_HEIGHT - PADDLE_HEIGHT - 20,
            background: "linear-gradient(to right, #f97316, #ef4444)",
          }}
          animate={{ scale: gameState === "playing" ? 1 : 0.9 }}
        />
      </motion.div>

      {/* Instructions */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-slate-400 text-sm"
      >
        Move your mouse or finger to control the paddle
      </motion.p>
    </main>
  )
}
