"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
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
    <div className="flex min-h-screen w-full flex-col items-center bg-white pb-10 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 sm:mt-10 px-3 sm:px-6 text-center w-full max-w-3xl"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight tracking-tight">
          Tell Us a Bit About You & Your Home
        </h2>
        <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
          We use this information to match you with the right cleaner and to make sure your experience is as smooth as possible.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-10 sm:mt-12 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 px-3 sm:px-6"
      >
        <div className="space-y-6 sm:space-y-8">
          {/* Who lives here? */}
          <motion.section variants={itemVariants}>
            <h3 className="mb-3 text-[10px] sm:text-xs font-bold tracking-widest text-gray-500 uppercase">Who lives here?</h3>
            <div className="flex flex-wrap gap-2">
              {["Single adult", "Couple", "Family with children", "Elderly resident"].map((option) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.02, backgroundColor: "#2d5a5a", color: "#fff" }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-xs font-semibold transition-all hover:border-[#2d5a5a]"
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.section>

          {/* Gender */}
          <motion.section variants={itemVariants}>
            <h3 className="mb-3 text-[10px] sm:text-xs font-bold tracking-widest text-gray-500 uppercase">Gender</h3>
            <div className="flex flex-wrap gap-2">
              {["Female", "Male", "Mixed"].map((option) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.02, backgroundColor: "#2d5a5a", color: "#fff" }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-xs font-semibold transition-all hover:border-[#2d5a5a]"
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.section>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {/* Pets */}
          <motion.section variants={itemVariants}>
            <h3 className="mb-3 text-[10px] sm:text-xs font-bold tracking-widest text-gray-500 uppercase">Do you have pets?</h3>
            <div className="flex gap-2">
              {["Yes", "No"].map((option) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.02, backgroundColor: "#2d5a5a", color: "#fff" }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-xs font-semibold transition-all hover:border-[#2d5a5a]"
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.section>

          {/* Special requests */}
          <motion.section variants={itemVariants}>
            <h3 className="mb-3 text-[10px] sm:text-xs font-bold tracking-widest text-gray-500 uppercase">
              Special requests
            </h3>
            <input
              type="text"
              placeholder="Any special requirements..."
              className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs text-gray-800 outline-none placeholder:text-gray-400 focus:ring-1 focus:ring-[#2d5a5a] transition-all"
            />
          </motion.section>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-10 sm:mt-12 w-full max-w-4xl px-3 sm:px-6 flex flex-col sm:flex-row gap-3 sm:gap-4"
      >
        <Link href="/auth/agreement" className="flex-1">
          <Button className="h-10 sm:h-11 w-full rounded-lg bg-gray-200 text-sm font-semibold text-gray-800 hover:bg-gray-300 transition-all">
            Back
          </Button>
        </Link>
        <Link href="/auth/address" className="flex-1">
          <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
            Continue
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
