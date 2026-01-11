"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface Card {
  id: number
  teamId: number
  isFlipped: boolean
  isMatched: boolean
}

interface TeamLogo {
  id: number
  name: string
  image: string
}

interface MemoryCardProps {
  card: Card
  teamLogo: TeamLogo
  onClick: () => void
}

export function MemoryCard({ card, teamLogo, onClick }: MemoryCardProps) {
  const isRevealed = card.isFlipped || card.isMatched

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={!isRevealed ? { scale: 1.05, y: -4 } : {}}
      whileTap={!isRevealed ? { scale: 0.95 } : {}}
      className="perspective aspect-square cursor-pointer"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onClick()
        }
      }}
      aria-label={isRevealed ? `${teamLogo.name} card` : "Hidden card"}
    >
      <motion.div
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full"
      >
        {/* Card Back */}
        <div
          className={`absolute inset-0 backface-hidden rounded-xl bg-card border-2 border-border shadow-lg flex items-center justify-center transition-shadow ${
            !isRevealed ? "hover:shadow-xl hover:border-primary/30" : ""
          }`}
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary flex items-center justify-center">
            <span className="text-2xl md:text-3xl">?</span>
          </div>
        </div>

        {/* Card Front - Now displays team logo images */}
        <div
          className={`absolute inset-0 backface-hidden rounded-xl border-2 shadow-lg flex items-center justify-center overflow-hidden transition-all ${
            card.isMatched
              ? "border-game-success shadow-[0_0_20px_rgba(var(--game-glow),0.4)] bg-card"
              : "border-border bg-card"
          }`}
          style={{ transform: "rotateY(180deg)" }}
        >
          <motion.div
            animate={card.isMatched ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.3 }}
            className="w-full h-full rounded-lg overflow-hidden"
          >
            <Image
              src={teamLogo.image || "/placeholder.svg"}
              alt={teamLogo.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 80px, 120px"
            />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
