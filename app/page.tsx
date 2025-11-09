"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Moon, Sun, Dumbbell } from "lucide-react"
import FitnessForm from "@/components/FitnessForm"
import PlanDisplay from "@/components/PlanDisplay"
import MotivationQuote from "@/components/MotivationQuote"

export default function Home() {
  const [darkMode, setDarkMode] = useState(false)
  const [plan, setPlan] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setDarkMode(true)
      document.documentElement.classList.add("dark")
    }

    // Check for saved plan
    const savedPlan = localStorage.getItem("fitnessplan")
    if (savedPlan) {
      setPlan(JSON.parse(savedPlan))
    }
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    if (!darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const handlePlanGenerated = (newPlan: any) => {
    setPlan(newPlan)
    localStorage.setItem("fitnessplan", JSON.stringify(newPlan))
  }

  const handleRegenerate = () => {
    setPlan(null)
    localStorage.removeItem("fitnessplan")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Fitness Coach
            </h1>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700" />
            )}
          </motion.button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <MotivationQuote />

        {!plan ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FitnessForm
              onPlanGenerated={handlePlanGenerated}
              loading={loading}
              setLoading={setLoading}
            />
          </motion.div>
        ) : (
          <PlanDisplay plan={plan} onRegenerate={handleRegenerate} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>© 2024 AI Fitness Coach. Powered by OpenAI & ElevenLabs.</p>
          <p className="mt-2 text-sm">Your personalized AI fitness companion</p>
        </div>
      </footer>
    </div>
  )
}
