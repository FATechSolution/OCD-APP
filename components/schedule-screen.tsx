"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import ProgressBar from "./progress-bar"
import { Calendar } from "lucide-react"

interface ScheduleScreenProps {
  onContinue: () => void
}

export default function ScheduleScreen({ onContinue }: ScheduleScreenProps) {
  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center bg-white pb-20">
      <ProgressBar currentStep={3} totalSteps={4} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-10 px-6 text-center w-full max-w-4xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-[1.2] tracking-tight uppercase">
          When would you like your cleaner?
        </h2>
      </motion.div>

      <div className="mt-12 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-6 px-6">
        {/* Left Side - Date Selector */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-lg bg-white p-6 shadow-md border border-gray-200 h-fit"
          >
            <div className="mb-4 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#2d5a5a]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-600">Select Date</h3>
            </div>
            <input
              type="date"
              defaultValue="2025-12-02"
              className="w-full h-9 rounded-lg bg-white border border-gray-200 px-3 text-xs font-medium text-gray-900 outline-none focus:ring-1 focus:ring-[#2d5a5a] transition-all"
            />
            <p className="mt-4 text-xs font-medium text-gray-600">Selected: Tuesday, Dec 02, 2025</p>
          </motion.div>
        </div>

        {/* Right Side - Time Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 rounded-lg bg-white p-6 shadow-sm border border-gray-200"
        >
          <div className="mb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Select Time</h3>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-4 sm:grid-cols-6 gap-2"
          >
            {timeSlots.map((time) => (
              <motion.button
                key={time}
                variants={itemVariants}
                whileHover={{ scale: 1.05, backgroundColor: "#2d5a5a", color: "#fff" }}
                whileTap={{ scale: 0.95 }}
                className="rounded-lg border border-gray-200 bg-white py-2 px-2 text-[11px] font-semibold text-gray-700 transition-all hover:border-[#2d5a5a]"
              >
                {time}
              </motion.button>
            ))}
          </motion.div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs font-bold uppercase text-gray-600 mb-1">Selected Time</p>
            <p className="text-lg font-bold text-[#2d5a5a]">8:00 AM</p>
          </div>
        </motion.div>
      </div>

      {/* Summary Section */}
      <div className="mt-10 w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-lg bg-[#2d5a5a] p-6 shadow-md text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-75 mb-1">Appointment Date</p>
              <p className="text-base font-bold">Tuesday, Dec 02, 2025</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-75 mb-1">Time</p>
              <p className="text-base font-bold">8:00 AM Eastern Time</p>
            </div>
            <div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onContinue}
                className="h-10 w-full rounded-lg bg-white text-[#2d5a5a] font-semibold text-sm hover:bg-gray-100 transition-all"
              >
                Continue
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
