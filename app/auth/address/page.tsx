"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { MapPin } from "lucide-react"

export default function AddressPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-white pb-10 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 sm:mt-10 px-3 sm:px-6 text-center w-full max-w-3xl"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight tracking-tight">
          WHERE SHOULD WE SEND YOUR CLEANER?
        </h2>
        <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
          Enter your address so we can send cleaners to the right location
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-10 sm:mt-12 w-full max-w-2xl px-3 sm:px-6"
      >
        <div className="space-y-4">
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                First name
              </label>
              <Input
                type="text"
                placeholder="First name"
                className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                Last name
              </label>
              <Input
                type="text"
                placeholder="Last name"
                className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
              <MapPin className="inline-block h-3 w-3 mr-1" />
              Street address
            </label>
            <Input
              type="text"
              placeholder="Street address"
              className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
              Apartment / Unit (Optional)
            </label>
            <Input
              type="text"
              placeholder="Apt 5B"
              className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
            />
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                City
              </label>
              <Input
                type="text"
                placeholder="City"
                className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                Postal / Zip Code
              </label>
              <Input
                type="text"
                placeholder="Postal code"
                className="h-10 sm:h-11 rounded-lg border border-gray-200 bg-white px-3 sm:px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all w-full"
              />
            </div>
          </motion.div>
        </div>

        {/* OR Divider */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3 my-6 sm:my-8"
        >
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-sm font-semibold text-gray-600">OR</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </motion.div>

        {/* Location Options */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          <motion.div
            variants={itemVariants}
            className="border-2 border-gray-200 rounded-lg p-3 sm:p-4 flex items-center gap-3 hover:border-[#2d5a5a] transition-all cursor-pointer"
          >
            <MapPin className="h-5 w-5 text-[#2d5a5a] flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900">My location</p>
              <p className="text-xs text-gray-600">Use your current GPS location</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
              Use My Location
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-10 sm:mt-12 w-full max-w-2xl px-3 sm:px-6 flex flex-col sm:flex-row gap-3 sm:gap-4"
      >
        <Link href="/auth/about" className="flex-1">
          <Button className="h-10 sm:h-11 w-full rounded-lg bg-gray-200 text-sm font-semibold text-gray-800 hover:bg-gray-300 transition-all">
            Back
          </Button>
        </Link>
        <Link href="/auth/confirmation" className="flex-1">
          <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
            Submit Address
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}

