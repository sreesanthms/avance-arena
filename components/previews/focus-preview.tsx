"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function FocusPreview() {
  const [number, setNumber] = useState(7)

  useEffect(() => {
    const interval = setInterval(() => {
      setNumber((prev) => {
        const next = prev + 1
        return next > 21 ? 1 : next
      })
    }, 1200)
    return () => clearInterval(interval)
  }, [])

  const isDangerous = number % 7 === 0 || number.toString().includes("7")

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
      <motion.div
        key={number}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`text-5xl font-bold ${isDangerous ? "text-red-500" : "text-slate-700"}`}
      >
        {number}
      </motion.div>

      {/* Timer bar preview */}
      <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
        <motion.div
          key={number}
          initial={{ width: "100%" }}
          animate={{ width: "0%" }}
          transition={{ duration: 1.2, ease: "linear" }}
          className={`h-full ${isDangerous ? "bg-red-500" : "bg-amber-500"}`}
        />
      </div>

      {/* Button previews */}
      <div className="flex gap-3">
        <div className="px-4 py-1.5 bg-emerald-100 text-emerald-600 rounded-lg text-sm font-semibold">SAFE</div>
        <div className="px-4 py-1.5 bg-red-100 text-red-600 rounded-lg text-sm font-semibold">OUT</div>
      </div>
    </div>
  )
}
