"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import ProgressBar from "./progress-bar"
import { MapPin } from "lucide-react"

interface AddressScreenProps {
  onContinue: () => void
}

export default function AddressScreen({ onContinue }: AddressScreenProps) {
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
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center bg-white pb-20">
      <ProgressBar currentStep={2} totalSteps={4} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-10 px-6 text-center w-full max-w-3xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-[1.2] tracking-tight uppercase">
          Where should we send your cleaner?
        </h2>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-12 w-full max-w-3xl grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 items-center"
      >
        <div className="space-y-3 bg-white p-6 rounded-lg border border-gray-200">
          {[
            { label: "First Name", placeholder: "First Name" },
            { label: "Last Name", placeholder: "Last Name" },
            { label: "Street Address", placeholder: "Street Address" },
            { label: "Apartment / Unit (Optional)", placeholder: "Apartment / Unit (Optional)" },
            { label: "City", placeholder: "City" },
            { label: "Postal / Zip Code", placeholder: "Postal / Zip Code" },
          ].map((field) => (
            <motion.div key={field.label} variants={itemVariants}>
              <Input
                placeholder={field.placeholder}
                className="h-9 rounded-lg border border-gray-200 bg-white px-4 text-xs font-medium shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all"
              />
            </motion.div>
          ))}

          <motion.div variants={itemVariants} className="pt-2">
            <Button
              onClick={onContinue}
              className="h-10 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all"
            >
              Submit Address
            </Button>
          </motion.div>

          <div className="flex items-center gap-3 py-4">
            <div className="h-px flex-1 bg-gray-300" />
            <span className="text-sm font-black text-gray-400">OR</span>
            <div className="h-px flex-1 bg-gray-300" />
          </div>

          <motion.div variants={itemVariants}>
            <Button
              onClick={onContinue}
              className="h-9 w-full rounded-lg bg-white border border-gray-300 text-[#2d5a5a] text-xs font-semibold shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
            >
              <MapPin className="h-4 w-4" />
              Use My Location
            </Button>
          </motion.div>
        </div>

        <div className="flex flex-col justify-center items-center h-full">
          <motion.div
            variants={itemVariants}
            className="rounded-xl bg-white p-6 shadow-sm border border-gray-200 w-full max-w-sm text-center"
          >
            <div className="mb-4">
              <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-full bg-blue-50 text-blue-400 mb-3">
                <MapPin className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-gray-900 uppercase">Current Location</h3>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
