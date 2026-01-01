"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { MapPin, Phone, User } from "lucide-react"

export default function BookingPage() {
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
      <div className="w-full max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8 mt-6 sm:mt-8"
        >
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">Book a Cleaning Service</h1>
          <p className="text-xs sm:text-sm text-gray-600">Select your service and preferred cleaner</p>
        </motion.div>

        {/* Service Selection */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8"
        >
          {[
            { name: "Standard Cleaning", price: "$45/hr", desc: "Regular home cleaning", icon: "🧹" },
            { name: "Deep Cleaning", price: "$65/hr", desc: "Thorough deep clean", icon: "✨" },
            { name: "Move-in/Move-out", price: "$75/hr", desc: "Complete turnover clean", icon: "📦" },
            { name: "Eco-Friendly Clean", price: "$55/hr", desc: "Green cleaning products", icon: "🌱" },
          ].map((service, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-white cursor-pointer hover:shadow-lg transition-all"
            >
              <div className="text-2xl sm:text-3xl mb-2">{service.icon}</div>
              <h3 className="font-semibold text-sm sm:text-base text-gray-900">{service.name}</h3>
              <p className="text-xs text-gray-600 mt-1">{service.desc}</p>
              <p className="text-lg font-bold text-[#2d5a5a] mt-3">{service.price}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Cleaner's Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 bg-white"
        >
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Cleaner's Destination Address</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                <MapPin className="inline-block h-3 w-3 mr-1" />
                Street Address
              </label>
              <Input
                type="text"
                placeholder="Search Canadian address (e.g., 123...)"
                className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-xs sm:text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                  City
                </label>
                <Input
                  type="text"
                  placeholder="City"
                  className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-xs sm:text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                  Postal Code
                </label>
                <Input
                  type="text"
                  placeholder="Postal Code"
                  className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-xs sm:text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Description of Service */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 bg-white"
        >
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Description of Service</h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-3">Only pay for the time you need! Get weekly, bi-weekly, or monthly cleanings at your choice.</p>
          <textarea
            placeholder="Enter any special cleaning instructions or requests..."
            className="w-full h-20 sm:h-24 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all resize-none"
          />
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
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-gray-200 text-xs sm:text-sm font-semibold text-gray-800 hover:bg-gray-300 transition-all">
                Cancel
              </Button>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link href="/booking/schedule">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
                Continue to Schedule
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
