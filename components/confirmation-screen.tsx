"use client"

import { motion } from "framer-motion"
import ProgressBar from "./progress-bar"
import { Calendar, Clock, Timer, Users, Settings, Search, Info } from "lucide-react"

interface ConfirmationScreenProps {
  onContinue: () => void
}

export default function ConfirmationScreen({ onContinue }: ConfirmationScreenProps) {
  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center bg-white pb-20">
      <ProgressBar currentStep={4} totalSteps={4} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-10 px-6 text-center w-full max-w-4xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase tracking-tight leading-[1.2]">
          Booking Confirmation
        </h2>
      </motion.div>
      <div className="mt-12 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6 px-6">
        {/* Left: Booking Summary */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-lg bg-white p-6 border border-gray-200 h-fit"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-700">Booking Summary</h3>
            <div className="px-2 py-1 rounded-md bg-green-100 text-green-700 text-[8px] font-bold uppercase tracking-wider">
              ✓ Verified
            </div>
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } },
            }}
            className="space-y-3"
          >
            {[
              { label: "Date", value: "Tuesday, Dec 02, 2025", icon: Calendar },
              { label: "Time", value: "8:00 AM", icon: Clock },
              { label: "Duration", value: "1 Hour", icon: Timer, isSelect: true },
              { label: "Cleaners", value: "1 Professional", icon: Users, isSelect: true },
              { label: "Service", value: "Hourly Clean", icon: Settings },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div key={idx} variants={itemVariants} className="flex items-center justify-between pb-2 border-b border-gray-200 last:border-0 last:pb-0">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-[#2d5a5a]" />
                    <span className="text-xs font-semibold text-gray-800">{item.label}:</span>
                  </div>
                  {item.isSelect ? (
                    <select className="bg-transparent rounded-md px-2 py-0.5 outline-none font-semibold text-xs text-[#2d5a5a] border-b-2 border-[#2d5a5a]">
                      <option>{item.value}</option>
                      <option>2</option>
                      <option>3</option>
                    </select>
                  ) : (
                    <span className="text-xs font-semibold text-gray-600">{item.value}</span>
                  )}
                </motion.div>
              )
            })}
          </motion.div>

          <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-1">Total</p>
              <p className="text-2xl font-bold text-[#2d5a5a]">C$25.00</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onContinue}
              className="w-full rounded-lg bg-[#2d5a5a] text-white font-semibold text-sm py-2 hover:bg-[#1a3a3a] transition-all"
            >
              Confirm Booking
            </motion.button>
          </div>
        </motion.div>

        {/* Right: Service Details */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-lg bg-white p-4 border border-gray-200"
          >
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-700">Cleaner Location</h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Search address..."
                className="w-full h-9 rounded-lg bg-gray-50 px-4 pr-10 text-xs text-gray-600 outline-none border border-gray-200 focus:ring-1 focus:ring-[#2d5a5a] transition-all"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="rounded-lg bg-white p-4 border border-gray-200"
          >
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-700">Service Notes</h3>
            <div className="flex gap-2 rounded-lg bg-blue-50 p-3 border border-blue-200 mb-3">
              <Info className="h-4 w-4 shrink-0 text-blue-600 mt-0.5" />
              <p className="text-xs font-medium leading-relaxed text-blue-900">
                Pay only for time needed. Quick tidy-up or deep clean—your choice.
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-600">Special Requests</h4>
              <textarea
                placeholder="Cleaning instructions..."
                className="w-full rounded-lg bg-gray-50 p-3 text-xs text-gray-600 outline-none border border-gray-200 h-16 focus:ring-1 focus:ring-[#2d5a5a] transition-all"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
