"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Clock, MapPin, Users, DollarSign, ChevronLeft, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function BookingConfirmationPage() {
  const [notesForCleaner, setNotesForCleaner] = useState("")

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
          className="mb-6 sm:mb-8 mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
        >
          <Link href="/booking/schedule">
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600 cursor-pointer hover:text-gray-900 flex-shrink-0" />
          </Link>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Booking Confirmation</h1>
        </motion.div>

        {/* Booking Details Summary */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8"
        >
          <motion.div variants={itemVariants} className="border border-gray-200 rounded-lg p-2 sm:p-4 bg-gray-50">
            <p className="text-[10px] sm:text-xs font-bold text-gray-600 uppercase tracking-wide mb-1 sm:mb-2">Date</p>
            <p className="text-xs sm:text-sm font-semibold text-gray-900">Tuesday, Dec 02, 2025</p>
          </motion.div>

          <motion.div variants={itemVariants} className="border border-gray-200 rounded-lg p-2 sm:p-4 bg-gray-50">
            <p className="text-[10px] sm:text-xs font-bold text-gray-600 uppercase tracking-wide mb-1 sm:mb-2 flex items-center gap-1">
              <Clock className="h-3 w-3" /> Time
            </p>
            <p className="text-xs sm:text-sm font-semibold text-gray-900">8:00 AM</p>
          </motion.div>

          <motion.div variants={itemVariants} className="border border-gray-200 rounded-lg p-2 sm:p-4 bg-gray-50">
            <p className="text-[10px] sm:text-xs font-bold text-gray-600 uppercase tracking-wide mb-1 sm:mb-2">Duration (hrs)</p>
            <p className="text-xs sm:text-sm font-semibold text-gray-900">1</p>
          </motion.div>

          <motion.div variants={itemVariants} className="border border-gray-200 rounded-lg p-2 sm:p-4 bg-gray-50">
            <p className="text-[10px] sm:text-xs font-bold text-gray-600 uppercase tracking-wide mb-1 sm:mb-2 flex items-center gap-1">
              <Users className="h-3 w-3" /> Cleaners
            </p>
            <p className="text-xs sm:text-sm font-semibold text-gray-900">1</p>
          </motion.div>
        </motion.div>

        {/* Service Selection */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-3 sm:p-6 mb-6 sm:mb-8 bg-white"
        >
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Service Type</h2>
          <p className="text-xs sm:text-sm font-semibold text-gray-900">Cleaning by Professional</p>
          <p className="text-[10px] sm:text-xs text-gray-600 mt-1">Standard home cleaning service with eco-friendly products</p>
        </motion.div>

        {/* Cleaner's Destination Address */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-3 sm:p-6 mb-6 sm:mb-8 bg-white"
        >
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#2d5a5a]" />
            Cleaner's Destination Address
          </h2>
          <Input
            type="text"
            placeholder="Search Canadian address (e.g., 123...)"
            defaultValue="2145 Danforth Avenue, Toronto, ON M4C 1K4"
            className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-xs sm:text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
          />
        </motion.div>

        {/* Description of Service */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-3 sm:p-6 mb-6 sm:mb-8 bg-white"
        >
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Description of Service</h2>
          <p className="text-[10px] sm:text-xs text-gray-600 mb-3">
            Only pay for the time you need! Get weekly, bi-weekly, or monthly cleanings at your choice, your choice, your way.
          </p>
          <div className="bg-gray-50 rounded-lg p-2 sm:p-3 border border-gray-200">
            <p className="text-[10px] sm:text-xs text-gray-600">🧹 Standard cleaning includes: vacuuming, dusting, mopping, bathroom cleaning, and kitchen cleanup</p>
          </div>
        </motion.div>

        {/* Notes For Cleaner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-3 sm:p-6 mb-6 sm:mb-8 bg-white"
        >
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Notes For Cleaner</h2>
          <textarea
            value={notesForCleaner}
            onChange={(e) => setNotesForCleaner(e.target.value)}
            placeholder="Enter specific cleaning instructions or requests..."
            className="w-full h-20 sm:h-24 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all resize-none"
          />
        </motion.div>

        {/* Price Summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-2 border-[#2d5a5a] rounded-lg p-3 sm:p-6 mb-6 sm:mb-8 bg-white"
        >
          <div className="space-y-2 sm:space-y-3 mb-4">
            <div className="flex justify-between items-center">
              <p className="text-[10px] sm:text-sm text-gray-600">Service: Standard Cleaning</p>
              <p className="text-xs sm:text-sm font-semibold text-gray-900">$45.00</p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-[10px] sm:text-sm text-gray-600">Duration: 1 hour</p>
              <p className="text-xs sm:text-sm font-semibold text-gray-900">$45.00</p>
            </div>
            <div className="border-t border-gray-200 pt-2 sm:pt-3"></div>
            <div className="flex justify-between items-center">
              <p className="font-bold text-xs sm:text-sm text-gray-900 flex items-center gap-1 sm:gap-2">
                <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-[#2d5a5a]" />
                Grand Total
              </p>
              <p className="text-lg sm:text-xl font-bold text-[#2d5a5a]">$45.00</p>
            </div>
          </div>
          <p className="text-[10px] sm:text-xs text-gray-600">✓ No Hidden Fees</p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
        >
          <motion.div variants={itemVariants}>
            <Link href="/booking/schedule">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-gray-200 text-xs sm:text-sm font-semibold text-gray-800 hover:bg-gray-300 transition-all">
                Back
              </Button>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link href="/booking/success">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
                Confirm & Pay
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
