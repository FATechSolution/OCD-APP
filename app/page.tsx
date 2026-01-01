"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-between gap-6 sm:gap-8 lg:gap-16 lg:flex-row">
        <div className="flex flex-col items-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.1,
            }}
            className="mb-4 sm:mb-5 md:mb-6"
          >
            <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-black shadow-lg">
              <div className="flex flex-col items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="2" />
                  <circle cx="50" cy="50" r="38" stroke="white" strokeWidth="1.5" />
                  <text
                    x="50"
                    y="58"
                    textAnchor="middle"
                    className="fill-white font-bold text-2xl"
                    style={{ fontFamily: "Geist, sans-serif" }}
                  >
                    O.C.D
                  </text>
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="mb-3 text-center text-2xl font-black uppercase tracking-tighter text-black leading-tight sm:text-3xl md:text-4xl lg:text-5xl lg:text-left lg:mb-6 max-w-sm sm:max-w-none"
          >
            ORDER A CLEAN
            <br />
            TO YOUR HOME!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-xs sm:text-sm text-gray-600 font-medium leading-relaxed max-w-xs sm:max-w-sm md:max-w-md lg:hidden"
          >
            Experience the gold standard of home cleaning.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden lg:block max-w-lg text-sm text-gray-600 font-medium leading-relaxed"
          >
            Experience the gold standard of home cleaning. Professional, reliable, and thorough services tailored to
            your lifestyle.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.5,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="flex w-full max-w-xs sm:max-w-sm flex-col gap-3 p-4 sm:p-6 rounded-2xl bg-white border border-gray-200"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link href="/auth/login" className="block">
              <Button className="h-11 sm:h-12 w-full rounded-lg bg-[#2d5a5a] text-sm sm:text-base font-bold text-white shadow-md hover:bg-[#234848] transition-all">
                Log In
              </Button>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link href="/auth/signup" className="block">
              <Button className="h-11 sm:h-12 w-full rounded-lg bg-black text-sm sm:text-base font-bold text-white shadow-md hover:bg-gray-800 transition-all">
                Join Now
              </Button>
            </Link>
          </motion.div>
          <p className="text-center text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">
            Professional Cleaning Simplified
          </p>
        </motion.div>
      </div>
    </div>
  )
}
