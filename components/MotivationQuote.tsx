"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export default function MotivationQuote() {
  const [quote, setQuote] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if we have a cached quote for today
    const today = new Date().toDateString()
    const cachedQuote = localStorage.getItem("dailyQuote")
    const cachedDate = localStorage.getItem("quoteDate")

    if (cachedQuote && cachedDate === today) {
      setQuote(cachedQuote)
      setLoading(false)
      return
    }

    // Generate new quote
    const generateQuote = async () => {
      try {
        const response = await fetch("/api/generate-plan", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ quoteOnly: true }),
        })

        if (response.ok) {
          const data = await response.json()
          if (data.quote) {
            setQuote(data.quote)
            localStorage.setItem("dailyQuote", data.quote)
            localStorage.setItem("quoteDate", today)
          }
        }
      } catch (error) {
        console.error("Error generating quote:", error)
        // Fallback quotes
        const fallbackQuotes = [
          "The only bad workout is the one that didn't happen.",
          "Your body can stand almost anything. It's your mind you have to convince.",
          "Success is the sum of small efforts repeated day in and day out.",
          "The pain you feel today will be the strength you feel tomorrow.",
          "Don't wish for it, work for it.",
        ]
        setQuote(fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)])
      } finally {
        setLoading(false)
      }
    }

    generateQuote()
  }, [])

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto mb-8 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg"
      >
        <div className="flex items-center justify-center gap-2 text-white">
          <Sparkles className="w-5 h-5 animate-pulse" />
          <p className="text-center italic">Loading your daily motivation...</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto mb-8 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg"
    >
      <div className="flex items-start gap-3 text-white">
        <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
        <div>
          <p className="text-sm font-semibold mb-1">Daily Motivation</p>
          <p className="text-lg italic">&quot;{quote}&quot;</p>
        </div>
      </div>
    </motion.div>
  )
}
