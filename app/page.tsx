"use client"

import { useState } from "react"
import { LandingScreen } from "@/components/landing-screen"
import { GameBoard } from "@/components/game-board"
import { WinScreen } from "@/components/win-screen"

export type GameState = "landing" | "playing" | "won"

export default function Home() {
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
    <main className="min-h-screen bg-background">
      {gameState === "landing" && <LandingScreen onStart={handleStartGame} />}
      {gameState === "playing" && <GameBoard onWin={handleWin} moves={moves} setMoves={setMoves} />}
      {gameState === "won" && <WinScreen moves={moves} onPlayAgain={handlePlayAgain} />}
    </main>
  )
}
