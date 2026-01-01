"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ChevronLeft, EyeOff } from "lucide-react"

export default function SignupPage() {
  const [step, setStep] = useState(1)

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-4 sm:px-6 py-8 sm:py-12">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute left-3 sm:left-4 top-6 sm:top-8 z-20"
      >
        <Link href="/">
          <button className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-all">
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </button>
        </Link>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex w-full max-w-xs sm:max-w-sm flex-col items-center">
        {step === 1 && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-5 sm:mb-6 text-center"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-black">Create Account</h2>
              <p className="mt-2 text-xs text-gray-600">Step 1 of 2 - Account Details</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex w-full flex-col gap-3"
            >
              <motion.div whileFocus={{ scale: 1.01 }} transition={{ duration: 0.2 }} className="relative">
                <Input
                  type="email"
                  placeholder="Email"
                  className="h-10 rounded-lg border border-gray-200 bg-white px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all"
                />
              </motion.div>

              <motion.div whileFocus={{ scale: 1.01 }} transition={{ duration: 0.2 }} className="relative">
                <Input
                  type="password"
                  placeholder="Password"
                  className="h-10 rounded-lg border border-gray-200 bg-white px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all"
                />
                <EyeOff className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="mt-2"
              >
                <Button
                  onClick={() => setStep(2)}
                  className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all"
                >
                  Continue
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="mt-3"
              >
                <Button className="h-10 sm:h-11 w-full rounded-lg bg-white border-2 border-gray-200 text-sm font-semibold text-gray-800 shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                  <span>🔵</span> Continue with Google
                </Button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4 text-center text-xs text-gray-600"
              >
                Have an account? <Link href="/auth/login" className="font-semibold text-[#2d5a5a] hover:underline">Sign in</Link>
              </motion.p>
            </motion.div>
          </>
        )}

        {step === 2 && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-5 sm:mb-6 text-center"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-black">Personal Details</h2>
              <p className="mt-2 text-xs text-gray-600">Step 2 of 2 - Tell us about yourself</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex w-full flex-col gap-3"
            >
              <motion.div whileFocus={{ scale: 1.01 }} transition={{ duration: 0.2 }} className="relative">
                <Input
                  type="text"
                  placeholder="Full Name"
                  className="h-10 rounded-lg border border-gray-200 bg-white px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all"
                />
              </motion.div>

              <motion.div whileFocus={{ scale: 1.01 }} transition={{ duration: 0.2 }} className="relative">
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  className="h-10 rounded-lg border border-gray-200 bg-white px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all"
                />
              </motion.div>

              <div className="flex gap-2">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1"
                >
                  <Button
                    onClick={() => setStep(1)}
                    className="h-10 sm:h-11 w-full rounded-lg bg-gray-200 text-sm font-semibold text-gray-800 hover:bg-gray-300 transition-all"
                  >
                    Back
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1"
                >
                  <Link href="/auth/agreement">
                    <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
                      Continue
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  )
}
