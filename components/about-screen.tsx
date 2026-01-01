"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import ProgressBar from "./progress-bar"

interface AboutScreenProps {
  onContinue: () => void
}

export default function AboutScreen({ onContinue }: AboutScreenProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center bg-white pb-20">
      {" "}
      {/* removed pb-32 */}
      <ProgressBar currentStep={1} totalSteps={4} />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-10 px-6 text-center w-full max-w-3xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-[1.2] tracking-tight uppercase">
          Tell Us About Your Home
        </h2>
        <p className="mt-3 text-xs md:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
          Help us match you with the right cleaner and ensure a smooth experience.
        </p>
      </motion.div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-12 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 px-6"
      >
        <div className="space-y-8">
          {/* Who lives here? */}
          <motion.section variants={itemVariants}>
            <h3 className="mb-3 text-[10px] font-bold tracking-widest text-gray-500 uppercase">Who lives here?</h3>
            <div className="flex flex-wrap gap-2">
              {["Single adult", "Couple", "Family with children", "Elderly resident"].map((option) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.02, backgroundColor: "#2d5a5a", color: "#fff" }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-semibold transition-all hover:border-[#2d5a5a]"
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.section>

          {/* Gender */}
          <motion.section variants={itemVariants}>
            <h3 className="mb-3 text-[10px] font-bold tracking-widest text-gray-500 uppercase">Gender</h3>
            <div className="flex flex-wrap gap-2">
              {["Female", "Male", "Mixed"].map((option) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.02, backgroundColor: "#2d5a5a", color: "#fff" }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-semibold transition-all hover:border-[#2d5a5a]"
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.section>
        </div>

        <div className="space-y-8">
          {/* Pets */}
          <motion.section variants={itemVariants}>
            <h3 className="mb-3 text-[10px] font-bold tracking-widest text-gray-500 uppercase">Do you have pets?</h3>
            <div className="flex gap-2">
              {["Yes", "No"].map((option) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.02, backgroundColor: "#2d5a5a", color: "#fff" }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-semibold transition-all hover:border-[#2d5a5a]"
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.section>

          {/* Anything else? */}
          <motion.section variants={itemVariants}>
            <h3 className="mb-3 text-[10px] font-bold tracking-widest text-gray-500 uppercase">
              Special requests
            </h3>
            <input
              type="text"
              placeholder="Any special requirements..."
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs text-gray-800 outline-none placeholder:text-gray-400 focus:ring-1 focus:ring-[#2d5a5a] transition-all"
            />
          </motion.section>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 w-full max-w-sm px-6"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button
          onClick={onContinue}
          className="h-10 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all"
        >
          Continue
        </Button>
      </motion.div>
    </div>
  )
}
