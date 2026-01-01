"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Calendar, Clock, ChevronLeft } from "lucide-react"
import { useState } from "react"

export default function SchedulePage() {
  const [selectedTime, setSelectedTime] = useState("9:00 AM")
  const [selectedDate, setSelectedDate] = useState("Tuesday, Dec 02, 2025")

  const times = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
    "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"
  ]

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
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center bg-white pb-10 px-3 sm:px-4 md:px-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8 mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4"
        >
          <Link href="/booking">
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600 cursor-pointer hover:text-gray-900 flex-shrink-0" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">When Would You Like Your Cleaner?</h1>
            <p className="text-xs sm:text-sm text-gray-600">Select a date and time that works best for you</p>
          </div>
        </motion.div>

        {/* Date Selection */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-6 sm:mb-8"
        >
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-[#2d5a5a]" />
            Select Date
          </h2>

          <div className="space-y-3">
            {/* Now Option */}
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-lg hover:border-[#2d5a5a] hover:bg-gray-50 transition-all text-left"
            >
              <p className="font-semibold text-sm sm:text-base text-gray-900">Now</p>
              <p className="text-xs text-gray-600 mt-1">Immediate cleaning service</p>
            </motion.button>

            {/* Select Date Option */}
            <motion.div variants={itemVariants} className="w-full">
              <Input
                type="date"
                defaultValue="2025-12-02"
                className="h-10 sm:h-11 w-full rounded-lg border-2 border-gray-200 bg-white px-3 sm:px-4 text-xs sm:text-sm text-gray-900 shadow-sm focus-visible:ring-2 focus-visible:ring-[#2d5a5a] transition-all"
              />
              <p className="text-xs text-gray-600 mt-2">Selected Date: {selectedDate}</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Time Selection */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-6 sm:mb-8"
        >
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#2d5a5a]" />
            Select Time
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
            {times.map((time, idx) => (
              <motion.button
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedTime(time)}
                className={`py-2 sm:py-3 px-2 sm:px-3 rounded-lg text-[10px] sm:text-xs font-semibold transition-all ${
                  selectedTime === time
                    ? "bg-[#2d5a5a] text-white shadow-md"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
              >
                {time}
              </motion.button>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-gray-600 mt-4">Selected Time: <span className="font-semibold text-gray-900">{selectedTime}</span></p>
        </motion.div>

        {/* Duration */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-3 sm:p-4 mb-6 sm:mb-8 bg-gray-50"
        >
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
            Duration (hours)
          </label>
          <div className="flex items-center gap-2 sm:gap-3">
            <Button className="h-8 w-8 sm:h-9 sm:w-9 rounded-md bg-gray-200 text-gray-900 hover:bg-gray-300 text-sm sm:text-base font-semibold">-</Button>
            <Input
              type="number"
              defaultValue="1"
              className="h-10 sm:h-11 flex-1 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-xs sm:text-sm text-gray-900 text-center font-semibold"
            />
            <Button className="h-8 w-8 sm:h-9 sm:w-9 rounded-md bg-gray-200 text-gray-900 hover:bg-gray-300 text-sm sm:text-base font-semibold">+</Button>
          </div>
        </motion.div>

        {/* Number of Cleaners */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-3 sm:p-4 mb-6 sm:mb-8 bg-gray-50"
        >
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
            Number of Cleaners
          </label>
          <div className="flex items-center gap-2 sm:gap-3">
            <Button className="h-8 w-8 sm:h-9 sm:w-9 rounded-md bg-gray-200 text-gray-900 hover:bg-gray-300 text-sm sm:text-base font-semibold">-</Button>
            <Input
              type="number"
              defaultValue="1"
              className="h-10 sm:h-11 flex-1 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-xs sm:text-sm text-gray-900 text-center font-semibold"
            />
            <Button className="h-8 w-8 sm:h-9 sm:w-9 rounded-md bg-gray-200 text-gray-900 hover:bg-gray-300 text-sm sm:text-base font-semibold">+</Button>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
        >
          <motion.div variants={itemVariants}>
            <Link href="/booking">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-gray-200 text-xs sm:text-sm font-semibold text-gray-800 hover:bg-gray-300 transition-all">
                Back
              </Button>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link href="/booking/confirmation">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
                Review Booking
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
