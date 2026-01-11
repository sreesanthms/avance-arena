"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Play, RotateCcw, Trophy, Clock, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type GameState = "start" | "playing" | "feedback" | "gameover"

const INITIAL_TIME = 3.0
const TIME_DECREASE = 0.12
const MIN_TIME = 0.8
const MIN_NUMBER = 1
const MAX_NUMBER = 100

function isDangerous(num: number): boolean {
  return num % 7 === 0 || num.toString().includes("7")
}

function getRandomNumber(): number {
  return Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER
}

function getTimerColor(ratio: number): string {
  if (ratio > 0.6) return "bg-emerald-500"
  if (ratio > 0.3) return "bg-amber-500"
  return "bg-red-500"
}

function getPerformanceMessage(score: number): { title: string; message: string } {
  if (score >= 50) return { title: "Incredible!", message: "You have superhuman focus!" }
  if (score >= 30) return { title: "Amazing!", message: "Your concentration is impressive!" }
  if (score >= 20) return { title: "Great Job!", message: "You've got solid focus skills!" }
  if (score >= 10) return { title: "Good Try!", message: "Keep practicing to improve!" }
  return { title: "Keep Going!", message: "Focus and try again!" }
}

export default function FocusGamePage() {
  const [gameState, setGameState] = useState<GameState>("start")
  const [currentNumber, setCurrentNumber] = useState(() => getRandomNumber())
  const [timeLimit, setTimeLimit] = useState(INITIAL_TIME)
  const [remainingTime, setRemainingTime] = useState(INITIAL_TIME)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [shake, setShake] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number>(0)

  // Load high score
  useEffect(() => {
    const saved = localStorage.getItem("focus-high-score")
    if (saved) setHighScore(Number.parseInt(saved))
  }, [])

  // Timer logic
  useEffect(() => {
    if (gameState !== "playing" || isProcessing) return

    startTimeRef.current = Date.now()

    const tick = () => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000
      const remaining = Math.max(0, timeLimit - elapsed)
      setRemainingTime(remaining)

      if (remaining <= 0) {
        handleGameOver()
      } else {
        timerRef.current = setTimeout(tick, 50)
      }
    }

    timerRef.current = setTimeout(tick, 50)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [gameState, currentNumber, timeLimit, isProcessing])

  const handleGameOver = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setShake(true)
    setTimeout(() => setShake(false), 500)

    if (score > highScore) {
      setHighScore(score)
      localStorage.setItem("focus-high-score", score.toString())
    }
    setGameState("gameover")
  }, [score, highScore])

  const startGame = () => {
    setGameState("playing")
    setCurrentNumber(getRandomNumber())
    setScore(0)
    setTimeLimit(INITIAL_TIME)
    setRemainingTime(INITIAL_TIME)
    setIsProcessing(false)
    setLastAnswerCorrect(null)
  }

  const handleAnswer = (answer: "safe" | "out") => {
    if (gameState !== "playing" || isProcessing) return
    setIsProcessing(true)
    if (timerRef.current) clearTimeout(timerRef.current)

    const correct = answer === "out" ? isDangerous(currentNumber) : !isDangerous(currentNumber)
    setLastAnswerCorrect(correct)
    setGameState("feedback")

    setTimeout(() => {
      if (correct) {
        const newScore = score + 1
        setScore(newScore)
        const newTimeLimit = Math.max(MIN_TIME, timeLimit - TIME_DECREASE)
        setTimeLimit(newTimeLimit)
        setRemainingTime(newTimeLimit)
        setCurrentNumber(getRandomNumber())
        setLastAnswerCorrect(null)
        setIsProcessing(false)
        setGameState("playing")
      } else {
        handleGameOver()
      }
    }, 400)
  }

  const timeRatio = remainingTime / timeLimit

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, x: shake ? [0, -10, 10, -10, 10, 0] : 0 }}
      transition={{ duration: shake ? 0.4 : 0.3 }}
      className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50 flex flex-col"
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </Link>
        <div className="flex items-center gap-2 text-amber-600">
          <Trophy className="w-5 h-5" />
          <span className="font-bold">Best: {highScore}</span>
        </div>
      </div>

      {/* Game Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {gameState === "start" && (
            <motion.div
              key="start"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="mb-8"
              >
                <h1 className="text-5xl md:text-6xl font-black mb-3">
                  <span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">
                    Focus Challenge
                  </span>
                </h1>
                <p className="text-xl text-slate-500 font-medium">Think fast. Stay sharp.</p>
              </motion.div>

              {/* Rules */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 mb-8 max-w-md mx-auto text-left">
                <h3 className="font-bold text-slate-800 mb-4 text-center">How to Play</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start gap-3">
                    <span className="bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded font-bold text-sm">SAFE</span>
                    <span>Normal numbers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded font-bold text-sm">OUT</span>
                    <span>Divisible by 7 or contains 7</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-amber-500" />
                    <span>Timer gets faster each round!</span>
                  </li>
                </ul>
              </div>

              <Button
                onClick={startGame}
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white rounded-xl px-10 py-6 text-lg font-bold shadow-lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Game
              </Button>
            </motion.div>
          )}

          {(gameState === "playing" || gameState === "feedback") && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center w-full max-w-md"
            >
              {/* Score */}
              <div className="flex items-center justify-center gap-6 mb-8">
                <div className="bg-white rounded-xl px-6 py-3 shadow-md border border-slate-100">
                  <p className="text-slate-400 text-sm font-medium">Score</p>
                  <p className="text-3xl font-black text-slate-800">{score}</p>
                </div>
                <div className="bg-white rounded-xl px-6 py-3 shadow-md border border-slate-100">
                  <p className="text-slate-400 text-sm font-medium">Speed</p>
                  <p className="text-3xl font-black text-amber-500">{timeLimit.toFixed(1)}s</p>
                </div>
              </div>

              {/* Timer Bar */}
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden mb-8 shadow-inner">
                <motion.div
                  className={`h-full ${getTimerColor(timeRatio)} transition-colors duration-200`}
                  style={{ width: `${timeRatio * 100}%` }}
                />
              </div>

              {/* Number Display */}
              <motion.div
                key={currentNumber}
                initial={{ scale: 0.5, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="mb-10 relative"
              >
                {/* Feedback flash background */}
                <AnimatePresence>
                  {gameState === "feedback" && lastAnswerCorrect !== null && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 1 }}
                      exit={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`absolute inset-0 rounded-full ${
                        lastAnswerCorrect ? "bg-emerald-400/30" : "bg-red-400/30"
                      }`}
                      style={{ width: "200px", height: "200px", margin: "auto", left: 0, right: 0, top: "-20px" }}
                    />
                  )}
                </AnimatePresence>
                <span
                  className={`text-8xl md:text-9xl font-black relative z-10 transition-colors duration-150 ${
                    gameState === "feedback"
                      ? lastAnswerCorrect
                        ? "text-emerald-500"
                        : "text-red-500"
                      : "text-slate-800"
                  }`}
                >
                  {currentNumber}
                </span>
              </motion.div>

              {/* Buttons */}
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => handleAnswer("safe")}
                  disabled={isProcessing}
                  className="flex-1 max-w-[160px] bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-6 text-xl font-bold shadow-lg disabled:opacity-50"
                >
                  SAFE
                </Button>
                <Button
                  onClick={() => handleAnswer("out")}
                  disabled={isProcessing}
                  className="flex-1 max-w-[160px] bg-red-500 hover:bg-red-600 text-white rounded-xl py-6 text-xl font-bold shadow-lg disabled:opacity-50"
                >
                  OUT
                </Button>
              </div>

              {/* Speed indicator */}
              {timeLimit < 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex items-center justify-center gap-2 text-amber-600"
                >
                  <Zap className="w-4 h-4" />
                  <span className="font-medium text-sm">Speed increasing!</span>
                </motion.div>
              )}
            </motion.div>
          )}

          {gameState === "gameover" && (
            <motion.div
              key="gameover"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="text-center"
            >
              <motion.div initial={{ y: -20 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 200 }}>
                <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-2">
                  {getPerformanceMessage(score).title}
                </h2>
                <p className="text-slate-500 text-lg mb-8">{getPerformanceMessage(score).message}</p>
              </motion.div>

              {/* Results */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 mb-8 max-w-sm mx-auto">
                <div className="text-center">
                  <p className="text-slate-400 text-sm font-medium mb-1">Final Score</p>
                  <p className="text-5xl font-black text-amber-500">{score}</p>
                </div>

                {score >= highScore && score > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="mt-6 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-xl py-3 px-4"
                  >
                    <p className="text-amber-700 font-bold flex items-center justify-center gap-2">
                      <Trophy className="w-5 h-5" />
                      New High Score!
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="flex gap-4 justify-center">
                <Button
                  onClick={startGame}
                  size="lg"
                  className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white rounded-xl px-8 py-6 font-bold shadow-lg"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Play Again
                </Button>
                <Link href="/">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-xl px-8 py-6 font-bold border-2 bg-transparent"
                  >
                    Exit
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
