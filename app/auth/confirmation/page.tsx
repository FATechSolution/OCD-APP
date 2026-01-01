"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function ConfirmationPage() {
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
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white pb-10 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-6 flex justify-center"
        >
          <CheckCircle className="h-16 w-16 text-green-500" />
        </motion.div>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Account Created Successfully!
        </h2>
        <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
          Welcome to O.C.D! Your account has been created and verified. You're all set to book professional cleaning services.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-12 w-full max-w-2xl grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {[
          { icon: "✓", label: "Account Created", desc: "Your profile is ready" },
          { icon: "📍", label: "Location Set", desc: "Cleaners can find you" },
          { icon: "🎯", label: "Ready to Book", desc: "Start booking now" },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="border border-gray-200 rounded-lg p-4 bg-white text-center"
          >
            <div className="text-3xl mb-2">{item.icon}</div>
            <h3 className="font-semibold text-gray-900 text-sm">{item.label}</h3>
            <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 w-full max-w-2xl px-6 space-y-3"
      >
        <Link href="/dashboard">
          <Button className="h-12 w-full rounded-lg bg-[#2d5a5a] text-base font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
            Go to Dashboard
          </Button>
        </Link>

        <Link href="/">
          <Button className="h-12 w-full rounded-lg bg-gray-200 text-base font-semibold text-gray-800 hover:bg-gray-300 transition-all">
            Back to Home
          </Button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 w-full max-w-2xl px-6 bg-green-50 border border-green-200 rounded-lg p-4"
      >
        <p className="text-xs font-semibold text-green-700">
          ✓ You can now book cleaning services, manage your profile, and communicate with support through your dashboard.
        </p>
      </motion.div>
    </div>
  )
}
