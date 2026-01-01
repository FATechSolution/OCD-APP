"use client"

import { Button } from "@/components/ui/button"
import { User, LogOut, Calendar, Mail, MapPin, Phone, Edit2 } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function ProfilePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center bg-white pb-10 px-3 sm:px-4 md:px-6">
      <div className="w-full max-w-4xl">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">My Account</h1>
          <p className="text-xs sm:text-sm text-gray-600">Manage your profile and preferences</p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-4 sm:p-6 mb-6 bg-white"
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 mb-6">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="flex-shrink-0"
            >
              <div className="h-16 sm:h-20 w-16 sm:w-20 overflow-hidden rounded-lg bg-gradient-to-br from-[#2d5a5a] to-[#1a3a3a] flex items-center justify-center shadow-md">
                <User className="h-8 sm:h-10 w-8 sm:w-10 text-white" />
              </div>
            </motion.div>

            <div className="flex-1 min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">John Smith</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1 flex items-center gap-2">
                <Mail className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">john.smith@email.com</span>
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-[9px] sm:text-[10px] font-bold text-green-700 bg-green-50 px-2 sm:px-3 py-1 rounded-full border border-green-200 flex-shrink-0">
                  ✓ Active
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold text-gray-600 bg-gray-100 px-2 sm:px-3 py-1 rounded-full flex-shrink-0">
                  Member since Dec 2024
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center sm:justify-start gap-2 px-2 sm:px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs sm:text-sm font-semibold text-gray-700 transition-all flex-shrink-0"
            >
              <Edit2 className="h-4 w-4" />
              <span className="hidden sm:inline">Edit</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Account Information */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6"
        >
          {[
            { label: "Phone", value: "+1 (555) 123-4567", icon: Phone },
            { label: "Address", value: "123 Main Street, City, State 12345", icon: MapPin },
            { label: "Total Bookings", value: "12", icon: Calendar },
            { label: "Member Status", value: "Active", icon: User },
          ].map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                variants={itemVariants}
                className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-white"
              >
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-[#2d5a5a]/10 text-[#2d5a5a] flex-shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">{item.label}</p>
                    <p className="text-xs sm:text-sm font-semibold text-gray-900 mt-1 truncate">{item.value}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
        >
          <motion.div variants={itemVariants}>
            <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all flex items-center justify-center gap-2">
              <Calendar className="h-4 w-4" />
              View Bookings
            </Button>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link href="/">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-red-500 text-sm font-semibold text-white shadow-md hover:bg-red-600 transition-all flex items-center justify-center gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
