"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Play, RotateCcw, Trophy, Timer, Zap } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

type GameState = "start" | "waiting" | "active" | "tooEarly" | "result" | "feedback"

interface RoundResult {
  time: number
  rating: string
}

export default function ReflexGamePage() {
  const [gameState, setGameState] = useState<GameState>("start")
  const [reactionTime, setReactionTime] = useState<number | null>(null)
  const [bestTime, setBestTime] = useState<number | null>(null)
  const [rounds, setRounds] = useState<RoundResult[]>([])
  const [currentRound, setCurrentRound] = useState(0)
  const startTimeRef = useRef<number>(0)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const totalRounds = 3

  useEffect(() => {
    const saved = localStorage.getItem("reflexBestTime")
    if (saved) setBestTime(Number.parseInt(saved))
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const getPerformanceRating = (time: number) => {
    if (time < 200) return { text: "Excellent!", color: "text-emerald-500", bg: "bg-emerald-50" }
    if (time < 300) return { text: "Good!", color: "text-teal-500", bg: "bg-teal-50" }
    if (time < 400) return { text: "Average", color: "text-amber-500", bg: "bg-amber-50" }
    return { text: "Slow", color: "text-red-500", bg: "bg-red-50" }
  }

  const startRound = useCallback(() => {
    setGameState("waiting")
    setReactionTime(null)

    const delay = Math.random() * 3000 + 1000

    timeoutRef.current = setTimeout(() => {
      setGameState("active")
      startTimeRef.current = performance.now()
    }, delay)
  }, [])

  const handleClick = useCallback(() => {
    if (gameState === "waiting") {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      setGameState("tooEarly")
    } else if (gameState === "active") {
      const time = Math.round(performance.now() - startTimeRef.current)
      setReactionTime(time)

      const rating = getPerformanceRating(time).text
      setRounds((prev) => [...prev, { time, rating }])

      if (!bestTime || time < bestTime) {
        setBestTime(time)
        localStorage.setItem("reflexBestTime", time.toString())
      }

      setCurrentRound((prev) => prev + 1)

      setGameState("feedback")
    }
  }, [gameState, bestTime])

  useEffect(() => {
    if (gameState === "feedback") {
      const timer = setTimeout(() => {
        if (currentRound >= totalRounds) {
          setGameState("result")
        } else {
          startRound()
        }
      }, 1200)
      return () => clearTimeout(timer)
    }
  }, [gameState, currentRound, startRound])

  const startGame = () => {
    setRounds([])
    setCurrentRound(0)
    setReactionTime(null)
    startRound()
  }

  const resetGame = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setGameState("start")
    setRounds([])
    setCurrentRound(0)
    setReactionTime(null)
  }

  const averageTime = rounds.length > 0 ? Math.round(rounds.reduce((sum, r) => sum + r.time, 0) / rounds.length) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Arena</span>
          </Link>
          <div className="flex items-center gap-4">
            {bestTime && (
              <div className="flex items-center gap-2 text-emerald-600">
                <Trophy className="w-4 h-4" />
                <span className="font-mono text-sm">{bestTime}ms</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="pt-20 min-h-screen flex items-center justify-center px-4">
        <AnimatePresence mode="wait">
          {/* Start Screen */}
          {gameState === "start" && (
            <motion.div
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center max-w-md"
            >
              <motion.div
                className="w-32 h-32 mx-auto mb-8 rounded-full bg-white shadow-xl flex items-center justify-center"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                <Image
                  src="/images/team4.jpeg"
                  alt="AVANCE"
                  width={96}
                  height={96}
                  className="rounded-full object-cover"
                />
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Team Reflex Test
                </span>
              </h1>
              <p className="text-slate-500 text-lg mb-8">
                Test your reaction speed! Click the AVANCE logo as fast as possible when it appears.
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 mb-8">
                <p className="text-sm text-slate-600">
                  <strong>How to play:</strong> Wait for the logo to appear, then click it immediately. Complete{" "}
                  {totalRounds} rounds to see your average reaction time.
                </p>
              </div>

              <Button
                onClick={startGame}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white px-8 py-6 text-lg rounded-xl"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Test
              </Button>
            </motion.div>
          )}

          {/* Waiting Screen */}
          {gameState === "waiting" && (
            <motion.div
              key="waiting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClick}
              className="fixed inset-0 pt-16 flex flex-col items-center justify-center cursor-pointer bg-gradient-to-br from-slate-100 to-slate-200"
            >
              <div className="text-center">
                <motion.div
                  className="w-8 h-8 mx-auto mb-6 rounded-full bg-amber-400"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                />
                <h2 className="text-2xl font-bold text-slate-700 mb-2">Wait for it...</h2>
                <p className="text-slate-500">Click when you see the logo!</p>
                <p className="text-sm text-slate-400 mt-4">
                  Round {currentRound + 1} of {totalRounds}
                </p>
              </div>
            </motion.div>
          )}

          {/* Active Screen - Logo Appears */}
          {gameState === "active" && (
            <motion.div
              key="active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClick}
              className="fixed inset-0 pt-16 flex flex-col items-center justify-center cursor-pointer bg-gradient-to-br from-emerald-50 to-teal-100"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 15, stiffness: 300 }}
                className="relative"
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-emerald-400 blur-xl"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
                />

                <div className="relative w-40 h-40 rounded-full bg-white shadow-2xl flex items-center justify-center">
                  <Image
                    src="/images/team4.jpeg"
                    alt="AVANCE"
                    width={128}
                    height={128}
                    className="rounded-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-8 text-xl font-bold text-emerald-700"
              >
                CLICK NOW!
              </motion.p>
            </motion.div>
          )}

          {gameState === "feedback" && reactionTime && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 pt-16 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 15 }}
                className={`px-8 py-6 rounded-2xl ${getPerformanceRating(reactionTime).bg}`}
              >
                <p className="text-6xl font-mono font-bold text-slate-800 text-center mb-2">{reactionTime}ms</p>
                <p className={`text-xl font-medium text-center ${getPerformanceRating(reactionTime).color}`}>
                  {getPerformanceRating(reactionTime).text}
                </p>
              </motion.div>
              <p className="text-slate-500 mt-4">
                {currentRound < totalRounds ? "Get ready for next round..." : "Calculating results..."}
              </p>
            </motion.div>
          )}

          {/* Too Early Screen */}
          {gameState === "tooEarly" && (
            <motion.div
              key="tooEarly"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center max-w-md"
            >
              <motion.div
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-red-100 flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5 }}
              >
                <Zap className="w-12 h-12 text-red-500" />
              </motion.div>

              <h2 className="text-3xl font-bold text-red-600 mb-4">Too Early!</h2>
              <p className="text-slate-500 mb-8">Wait for the logo to appear before clicking.</p>

              <Button
                onClick={startGame}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white px-8 py-4 rounded-xl"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </motion.div>
          )}

          {/* Result Screen */}
          {gameState === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center max-w-lg w-full"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 15 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center"
              >
                <Trophy className="w-12 h-12 text-white" />
              </motion.div>

              <h2 className="text-3xl font-bold mb-2">
                <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Test Complete!
                </span>
              </h2>

              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <p className="text-slate-500 text-sm mb-1">Average Reaction Time</p>
                <p className="text-5xl font-mono font-bold text-slate-800 mb-2">{averageTime}ms</p>
                <div
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getPerformanceRating(averageTime).bg} ${getPerformanceRating(averageTime).color}`}
                >
                  {getPerformanceRating(averageTime).text}
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 mb-6">
                <p className="text-sm font-medium text-slate-600 mb-3">Round Results</p>
                <div className="grid grid-cols-3 gap-2">
                  {rounds.map((round, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`p-3 rounded-lg ${getPerformanceRating(round.time).bg}`}
                    >
                      <p className="text-xs text-slate-500 mb-1">Round {i + 1}</p>
                      <p className={`text-sm font-mono font-bold ${getPerformanceRating(round.time).color}`}>
                        {round.time}ms
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {bestTime && (
                <p className="text-slate-500 text-sm mb-6">
                  <Timer className="w-4 h-4 inline mr-1" />
                  Your best ever: <strong className="text-emerald-600">{bestTime}ms</strong>
                </p>
              )}

              <div className="flex gap-4 justify-center">
                <Button
                  onClick={startGame}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white px-6 py-4 rounded-xl"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Play Again
                </Button>
                <Link href="/">
                  <Button variant="outline" className="px-6 py-4 rounded-xl bg-transparent">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Arena
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
