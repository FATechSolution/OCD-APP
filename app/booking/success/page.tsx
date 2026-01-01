"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle, Calendar, MapPin, DollarSign } from "lucide-react"

export default function BookingSuccessPage() {
  const checkVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  const checkInnerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delay: 0.5 },
    },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.8,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center bg-white px-3 sm:px-4 md:px-6 pb-10">
      <div className="w-full max-w-2xl">
        {/* Success Icon */}
        <motion.div
          variants={checkVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-6 sm:mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <CheckCircle className="h-20 sm:h-24 w-20 sm:w-24 text-[#2d5a5a]" />
            </motion.div>
            <CheckCircle className="h-20 sm:h-24 w-20 sm:w-24 text-[#2d5a5a] relative z-10" />
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          variants={checkInnerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-6 sm:mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-xs sm:text-base text-gray-600">Your cleaning service has been scheduled successfully</p>
        </motion.div>

        {/* Booking Summary Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8"
        >
          <motion.div
            variants={itemVariants}
            className="border border-gray-200 rounded-lg p-3 sm:p-6 bg-gray-50"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-[#2d5a5a]" />
              <h3 className="font-bold text-xs sm:text-sm text-gray-900">Booking Scheduled</h3>
            </div>
            <p className="text-lg sm:text-2xl font-bold text-[#2d5a5a]">Dec 02, 2025</p>
            <p className="text-[10px] sm:text-xs text-gray-600 mt-1">8:00 AM - 9:00 AM</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="border border-gray-200 rounded-lg p-3 sm:p-6 bg-gray-50"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#2d5a5a]" />
              <h3 className="font-bold text-xs sm:text-sm text-gray-900">Location Set</h3>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-900">2145 Danforth Ave</p>
            <p className="text-[10px] sm:text-xs text-gray-600 mt-1">Toronto, ON M4C 1K4</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="border border-gray-200 rounded-lg p-3 sm:p-6 bg-gray-50"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-[#2d5a5a]" />
              <h3 className="font-bold text-xs sm:text-sm text-gray-900">Payment Confirmed</h3>
            </div>
            <p className="text-lg sm:text-2xl font-bold text-[#2d5a5a]">$45.00</p>
            <p className="text-[10px] sm:text-xs text-gray-600 mt-1">No Hidden Fees</p>
          </motion.div>
        </motion.div>

        {/* Booking Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="border border-gray-200 rounded-lg p-3 sm:p-6 mb-6 sm:mb-8 bg-white"
        >
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">What's Next?</h2>
          <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-600">
            <li className="flex gap-2 sm:gap-3">
              <span className="font-bold text-[#2d5a5a] flex-shrink-0">✓</span>
              <span>Your cleaner will arrive at the scheduled time</span>
            </li>
            <li className="flex gap-2 sm:gap-3">
              <span className="font-bold text-[#2d5a5a] flex-shrink-0">✓</span>
              <span>You can track your cleaner's arrival in real-time</span>
            </li>
            <li className="flex gap-2 sm:gap-3">
              <span className="font-bold text-[#2d5a5a] flex-shrink-0">✓</span>
              <span>Rate and review your cleaning service after completion</span>
            </li>
            <li className="flex gap-2 sm:gap-3">
              <span className="font-bold text-[#2d5a5a] flex-shrink-0">✓</span>
              <span>Contact support anytime via messages section</span>
            </li>
          </ul>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
        >
          <motion.div variants={itemVariants}>
            <Link href="/dashboard">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
                Back to Dashboard
              </Button>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link href="/">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-gray-200 text-xs sm:text-sm font-semibold text-gray-800 hover:bg-gray-300 transition-all">
                Go to Home
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Booking Reference */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-6 sm:mt-8 text-center"
        >
          <p className="text-[10px] sm:text-xs text-gray-600">
            Booking Reference: <span className="font-semibold text-gray-900">OCD-20251202-7842</span>
          </p>
          <p className="text-[10px] sm:text-xs text-gray-600 mt-1">Check your email for confirmation details</p>
        </motion.div>
      </div>
    </div>
  )
}
