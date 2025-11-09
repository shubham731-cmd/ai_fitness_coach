"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Download, RefreshCw, Volume2, Dumbbell, UtensilsCrossed, Lightbulb, ImageIcon } from "lucide-react"
import jsPDF from "jspdf"
import html2canvas from "html2canvas"
import ImageModal from "./ImageModal"
import AudioPlayer from "./AudioPlayer"

interface PlanDisplayProps {
  plan: any
  onRegenerate: () => void
}

export default function PlanDisplay({ plan, onRegenerate }: PlanDisplayProps) {
  const [activeTab, setActiveTab] = useState<"workout" | "diet">("workout")
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [showAudioPlayer, setShowAudioPlayer] = useState(false)
  const [audioType, setAudioType] = useState<"workout" | "diet" | null>(null)

  const handleExportPDF = async () => {
    const element = document.getElementById("plan-content")
    if (!element) return

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        logging: false,
        useCORS: true,
      })

      const imgData = canvas.toDataURL("image/png")
      const pdf = new jsPDF("p", "mm", "a4")
      const imgWidth = 210
      const pageHeight = 297
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      let position = 0

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }

      pdf.save(`fitness-plan-${new Date().toISOString().split("T")[0]}.pdf`)
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert("Failed to generate PDF. Please try again.")
    }
  }

  const handleReadPlan = (type: "workout" | "diet") => {
    setAudioType(type)
    setShowAudioPlayer(true)
  }

  const renderWorkoutPlan = () => {
    if (!plan.workoutPlan) return null

    return (
      <div className="space-y-6">
        {plan.workoutPlan.days && plan.workoutPlan.days.map((day: any, index: number) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6 shadow-md"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {day.day}
            </h3>
            <div className="space-y-4">
              {day.exercises && day.exercises.map((exercise: any, exIndex: number) => (
                <div
                  key={exIndex}
                  className="bg-white dark:bg-gray-800 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedItem(exercise.name)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        {exercise.name}
                        <ImageIcon className="w-4 h-4 text-blue-500" />
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {exercise.sets} sets × {exercise.reps} reps
                      </p>
                      {exercise.rest && (
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          Rest: {exercise.rest}
                        </p>
                      )}
                    </div>
                  </div>
                  {exercise.notes && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 italic">
                      {exercise.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    )
  }

  const renderDietPlan = () => {
    if (!plan.dietPlan) return null

    return (
      <div className="space-y-6">
        {plan.dietPlan.meals && plan.dietPlan.meals.map((meal: any, index: number) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6 shadow-md"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {meal.mealType}
            </h3>
            <div className="space-y-3">
              {meal.items && meal.items.map((item: string, itemIndex: number) => (
                <div
                  key={itemIndex}
                  className="bg-white dark:bg-gray-800 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                >
                  <p className="text-gray-900 dark:text-white flex items-center gap-2">
                    {item}
                    <ImageIcon className="w-4 h-4 text-green-500" />
                  </p>
                </div>
              ))}
            </div>
            {meal.calories && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                Total: {meal.calories} calories
              </p>
            )}
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-6 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export as PDF
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleReadPlan("workout")}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg shadow-lg hover:bg-purple-700 transition-colors"
          >
            <Volume2 className="w-5 h-5" />
            Read Workout Plan
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleReadPlan("diet")}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg shadow-lg hover:bg-green-700 transition-colors"
          >
            <Volume2 className="w-5 h-5" />
            Read Diet Plan
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRegenerate}
            className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg shadow-lg hover:bg-gray-700 transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
            Regenerate Plan
          </motion.button>
        </div>

        {/* Plan Content */}
        <div id="plan-content" className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          {/* User Info */}
          <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Your Personalized Fitness Plan
            </h2>
            {plan.userInfo && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div>
                  <span className="font-semibold">Name:</span> {plan.userInfo.name}
                </div>
                <div>
                  <span className="font-semibold">Goal:</span> {plan.userInfo.goal}
                </div>
                <div>
                  <span className="font-semibold">Level:</span> {plan.userInfo.fitnessLevel}
                </div>
                <div>
                  <span className="font-semibold">Location:</span> {plan.userInfo.location}
                </div>
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab("workout")}
              className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors relative ${
                activeTab === "workout"
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              }`}
            >
              <Dumbbell className="w-5 h-5" />
              Workout Plan
              {activeTab === "workout" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                />
              )}
            </button>

            <button
              onClick={() => setActiveTab("diet")}
              className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors relative ${
                activeTab === "diet"
                  ? "text-green-600 dark:text-green-400"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              }`}
            >
              <UtensilsCrossed className="w-5 h-5" />
              Diet Plan
              {activeTab === "diet" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600"
                />
              )}
            </button>
          </div>

          {/* Content */}
          <div className="mt-6">
            {activeTab === "workout" ? renderWorkoutPlan() : renderDietPlan()}
          </div>

          {/* AI Tips */}
          {plan.aiTips && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-yellow-500" />
                AI Tips & Motivation
              </h3>
              <div className="space-y-2 text-gray-700 dark:text-gray-300">
                {Array.isArray(plan.aiTips) ? (
                  plan.aiTips.map((tip: string, index: number) => (
                    <p key={index} className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <span>{tip}</span>
                    </p>
                  ))
                ) : (
                  <p>{plan.aiTips}</p>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Image Modal */}
      {selectedItem && (
        <ImageModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}

      {/* Audio Player */}
      {showAudioPlayer && audioType && (
        <AudioPlayer
          plan={audioType === "workout" ? plan.workoutPlan : plan.dietPlan}
          type={audioType}
          onClose={() => setShowAudioPlayer(false)}
        />
      )}
    </>
  )
}
