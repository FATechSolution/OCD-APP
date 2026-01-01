"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface WelcomeScreenProps {
  onSignUp: () => void
  onSignIn: () => void
}

export default function WelcomeScreen({ onSignUp, onSignIn }: WelcomeScreenProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white">
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-between gap-8 lg:flex-row lg:gap-16">
        <div className="flex flex-col items-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.1,
            }}
            className="mb-4 md:mb-6"
          >
            <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-black shadow-lg md:h-28 md:w-28">
              <div className="flex flex-col items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="h-14 w-14 md:h-16 md:w-16"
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
            className="mb-4 text-center text-3xl font-black uppercase tracking-tighter text-black leading-[1] md:text-4xl lg:text-5xl lg:text-left lg:mb-6"
          >
            ORDER A CLEAN
            <br />
            TO YOUR HOME!
          </motion.h1>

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
          className="flex w-full max-w-sm flex-col gap-3 p-6 rounded-2xl bg-white border border-gray-200"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={onSignIn}
              className="h-12 w-full rounded-lg bg-[#2d5a5a] text-base font-bold text-white shadow-md hover:bg-[#234848] transition-all"
            >
              Log In
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={onSignUp}
              className="h-12 w-full rounded-lg bg-black text-base font-bold text-white shadow-md hover:bg-gray-800 transition-all"
            >
              Join Now
            </Button>
          </motion.div>
          <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">
            Professional Cleaning Simplified
          </p>
        </motion.div>
      </div>
    </div>
  )
}
