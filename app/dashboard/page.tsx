"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DashboardHome() {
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

  const bookings = [
    {
      id: 1,
      service: "Standard Cleaning",
      date: "Jan 5, 2025",
      time: "2:00 PM",
      status: "Confirmed",
      color: "bg-green-50 text-green-700",
    },
    {
      id: 2,
      service: "Deep Cleaning",
      date: "Jan 12, 2025",
      time: "10:00 AM",
      status: "Pending",
      color: "bg-yellow-50 text-yellow-700",
    },
    {
      id: 3,
      service: "Move-in Cleaning",
      date: "Jan 20, 2025",
      time: "9:00 AM",
      status: "Scheduled",
      color: "bg-blue-50 text-blue-700",
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-4 md:px-6 pb-10">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 sm:mb-8"
      >
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Welcome Back!</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-2">Here's an overview of your upcoming cleaning services</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8"
      >
        {[
          { label: "Total Bookings", value: "12", icon: "📅" },
          { label: "Completed", value: "8", icon: "✓" },
          { label: "Upcoming", value: "3", icon: "⏰" },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-white"
          >
            <div className="text-xl sm:text-2xl mb-2">{stat.icon}</div>
            <p className="text-xs font-bold text-gray-500 uppercase">{stat.label}</p>
            <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Upcoming Bookings */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 sm:mb-8"
      >
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Upcoming Bookings</h2>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-2 sm:space-y-3"
        >
          {bookings.map((booking) => (
            <motion.div
              key={booking.id}
              variants={itemVariants}
              className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-white"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900">{booking.service}</h3>
                  <p className="text-xs sm:text-xs text-gray-600 mt-1">{booking.date} at {booking.time}</p>
                </div>
                <span className={`text-xs font-bold px-2 sm:px-3 py-1 rounded-full flex-shrink-0 ${booking.color}`}>
                  {booking.status}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
      >
        <motion.div variants={itemVariants}>
          <Link href="/booking">
            <Button className="h-10 sm:h-12 w-full rounded-lg bg-[#2d5a5a] text-sm sm:text-base font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
              Book a New Service
            </Button>
          </Link>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Link href="/dashboard/messages">
            <Button className="h-10 sm:h-12 w-full rounded-lg bg-gray-200 text-sm sm:text-base font-semibold text-gray-800 hover:bg-gray-300 transition-all">
              View Support Messages
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
