"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageSquare, CreditCard, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function AgreementPage() {
  const [agreed, setAgreed] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-4 sm:px-6 py-8 sm:py-12">
      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-xs sm:max-w-md flex-col items-center pt-8 sm:pt-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-lg sm:text-2xl font-bold text-gray-900 leading-tight"
        >
          CLIENT AGREEMENT
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-2 text-xs text-gray-600"
        >
          Please review and accept before continuing
        </motion.p>

        {/* Agreement Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 w-full"
        >
          <h2 className="text-sm font-bold text-gray-900 mb-3">Client Service Agreement</h2>
          <p className="text-xs text-gray-600 mb-4 leading-relaxed">
            This Client Service Agreement ("Agreement") is between you and the cleaners on the O.C.D platform.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-6 flex w-full flex-col gap-3 text-left space-y-3"
        >
          <motion.div
            variants={itemVariants}
            className="border border-gray-200 rounded-lg p-3 bg-white"
          >
            <p className="text-xs font-medium text-gray-700 leading-relaxed">
              <span className="font-bold">•</span> The Company, O.C.D, are app service providers on the O.C.D platform.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="border border-gray-200 rounded-lg p-3 bg-white"
          >
            <p className="text-xs font-medium text-gray-700 leading-relaxed">
              <span className="font-bold">•</span> The Client [Full Name of Client], residing at [physical location of client], hereby understands and accepts the terms and conditions outlined in this agreement.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="border border-gray-200 rounded-lg p-3 bg-white"
          >
            <p className="text-xs font-medium text-gray-700 leading-relaxed">
              <span className="font-bold">•</span> No coach or off-platform arrangements.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 sm:mt-8 w-full space-y-3 sm:space-y-4"
        >
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="h-5 w-5 rounded border-gray-300 text-[#2d5a5a] cursor-pointer mt-0.5 flex-shrink-0"
            />
            <span className="text-xs sm:text-sm font-medium text-gray-700">
              I HAVE READ AND AGREE TO THE TERMS OF THE INDEPENDENT CONTRACTOR AGREEMENT
            </span>
          </label>

          <Link href="/auth/about">
            <Button
              disabled={!agreed}
              className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </Button>
          </Link>

          <Link href="/auth/signup">
            <Button className="h-10 sm:h-11 w-full rounded-lg bg-gray-200 text-sm font-semibold text-gray-800 hover:bg-gray-300 transition-all">
              Back
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
