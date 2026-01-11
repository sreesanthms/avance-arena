"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MemoryCard } from "@/components/memory-card"
import { Button } from "@/components/ui/button"
import { RotateCcw, Zap } from "lucide-react"

interface GameBoardProps {
  onWin: () => void
  moves: number
  setMoves: React.Dispatch<React.SetStateAction<number>>
}

interface Card {
  id: number
  teamId: number
  isFlipped: boolean
  isMatched: boolean
}

const TEAM_LOGOS = [
  { id: 1, name: "Vectorix", image: "/images/team1.jpeg" },
  { id: 2, name: "Algnyte", image: "/images/team2.jpeg" },
  { id: 3, name: "One Force", image: "/images/team3.jpeg" },
  { id: 4, name: "Avance", image: "/images/team4.jpeg" },
  { id: 5, name: "N9ne Sparks", image: "/images/team5.jpeg" },
  { id: 6, name: "Alif", image: "/images/team6.jpeg" },
  { id: 7, name: "Forte", image: "/images/team7.jpeg" },
  { id: 8, name: "Novameld", image: "/images/team8.jpeg" },
]

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function createCards(): Card[] {
  const cards: Card[] = []
  TEAM_LOGOS.forEach((team, index) => {
    cards.push({ id: index * 2, teamId: team.id, isFlipped: false, isMatched: false })
    cards.push({ id: index * 2 + 1, teamId: team.id, isFlipped: false, isMatched: false })
  })
  return shuffleArray(cards)
}

export function GameBoard({ onWin, moves, setMoves }: GameBoardProps) {
  const [cards, setCards] = useState<Card[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [isChecking, setIsChecking] = useState(false)

  const initializeGame = useCallback(() => {
    setCards(createCards())
    setFlippedCards([])
    setIsChecking(false)
    setMoves(0)
  }, [setMoves])

  useEffect(() => {
    initializeGame()
  }, [initializeGame])

  useEffect(() => {
    const matchedCount = cards.filter((card) => card.isMatched).length
    if (matchedCount === 16 && cards.length > 0) {
      setTimeout(() => onWin(), 500)
    }
  }, [cards, onWin])

  const handleCardClick = (cardId: number) => {
    if (isChecking) return
    if (flippedCards.length >= 2) return

    const clickedCard = cards.find((card) => card.id === cardId)
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return

    const newCards = cards.map((card) => (card.id === cardId ? { ...card, isFlipped: true } : card))
    setCards(newCards)

    const newFlipped = [...flippedCards, cardId]
    setFlippedCards(newFlipped)

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1)
      setIsChecking(true)

      const [firstId, secondId] = newFlipped
      const firstCard = newCards.find((c) => c.id === firstId)
      const secondCard = newCards.find((c) => c.id === secondId)

      if (firstCard && secondCard && firstCard.teamId === secondCard.teamId) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) => (card.id === firstId || card.id === secondId ? { ...card, isMatched: true } : card)),
          )
          setFlippedCards([])
          setIsChecking(false)
        }, 600)
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) => (card.id === firstId || card.id === secondId ? { ...card, isFlipped: false } : card)),
          )
          setFlippedCards([])
          setIsChecking(false)
        }, 1000)
      }
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Moves</p>
              <p className="text-2xl font-bold text-foreground">{moves}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={initializeGame} className="gap-2 bg-transparent">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-2xl"
      >
        <div className="grid grid-cols-4 sm:grid-cols-4 gap-3 md:gap-4">
          <AnimatePresence>
            {cards.map((card) => (
              <MemoryCard
                key={card.id}
                card={card}
                teamLogo={TEAM_LOGOS.find((t) => t.id === card.teamId)!}
                onClick={() => handleCardClick(card.id)}
              />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-sm text-muted-foreground text-center"
      >
        Match all 8 pairs to win!
      </motion.p>
    </div>
  )
}
