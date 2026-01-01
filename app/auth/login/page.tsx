"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function LoginPage() {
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-5 sm:mb-6 text-center"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-black">Log In</h2>
          <p className="mt-2 text-xs text-gray-600">Sign in to your account</p>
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
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mt-2"
          >
            <Link href="/dashboard">
              <Button className="h-10 sm:h-11 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all">
                Sign In
              </Button>
            </Link>
          </motion.div>

          <div className="relative my-4 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative bg-white px-2 text-[10px] text-gray-500 font-semibold uppercase">Or</div>
          </div>

          <p className="text-center text-xs text-gray-600">
            Don't have an account?{" "}
            <Link href="/auth/signup" className="font-bold text-[#2d5a5a] hover:underline">
              Sign Up
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
