"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { type LucideIcon, Play } from "lucide-react"
import Link from "next/link"
import { MemoryPreview } from "@/components/previews/memory-preview"
import { BouncePreview } from "@/components/previews/bounce-preview"
import { ReflexPreview } from "@/components/previews/reflex-preview"
import { FocusPreview } from "@/components/previews/focus-preview"

interface GameCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  previewType: "memory" | "bounce" | "reflex" | "focus"
  gradient: string
  delay: number
}

export function GameCard({ title, description, icon: Icon, href, previewType, gradient, delay }: GameCardProps) {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group"
    >
      <Link href={href}>
        <div className="relative bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-100 transition-shadow duration-300 group-hover:shadow-2xl">
          {/* Glow effect on hover */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
          />

          {/* Preview Area */}
          <div className="relative h-48 md:h-56 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
            {previewType === "memory" ? (
              <MemoryPreview />
            ) : previewType === "bounce" ? (
              <BouncePreview />
            ) : previewType === "reflex" ? (
              <ReflexPreview />
            ) : (
              <FocusPreview />
            )}
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-xl bg-gradient-to-r ${gradient}`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800">{title}</h3>
            </div>

            <p className="text-slate-500 mb-6 leading-relaxed">{description}</p>

            <Button
              className={`w-full bg-gradient-to-r ${gradient} hover:opacity-90 text-white rounded-xl py-5 text-base font-semibold group-hover:shadow-lg transition-all`}
            >
              <Play className="w-4 h-4 mr-2" />
              Play Now
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
