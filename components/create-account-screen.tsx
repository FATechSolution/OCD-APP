"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EyeOff, ChevronLeft } from "lucide-react"

interface CreateAccountScreenProps {
  onBack: () => void
  onContinue: () => void
}

export default function CreateAccountScreen({ onBack, onContinue }: CreateAccountScreenProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-6">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onBack}
        className="absolute left-4 top-8 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-all"
      >
        <ChevronLeft className="h-5 w-5 text-gray-700" />
      </motion.button>

      {/* Content */}
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6 text-center"
        >
          <h2 className="text-2xl font-bold text-black">Create Account</h2>
          <p className="mt-2 text-xs text-gray-600">Sign up to get started</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex w-full flex-col gap-4"
        >
          {/* Email Input */}
          <motion.div whileFocus={{ scale: 1.01 }} transition={{ duration: 0.2 }} className="relative">
            <Input
              type="email"
              placeholder="Email"
              className="h-10 rounded-lg border border-gray-200 bg-white px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all"
            />
          </motion.div>

          {/* Password Input */}
          <motion.div whileFocus={{ scale: 1.01 }} transition={{ duration: 0.2 }} className="relative">
            <Input
              type="password"
              placeholder="Password"
              className="h-10 rounded-lg border border-gray-200 bg-white px-4 text-sm text-black shadow-sm placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#2d5a5a] transition-all"
            />
            <EyeOff className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          </motion.div>

          {/* Create Account Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mt-2"
          >
            <Button
              onClick={onContinue}
              className="h-10 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all"
            >
              Create Account
            </Button>
          </motion.div>

          {/* Divider */}
          <div className="relative my-4 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300"></span>
            </div>
            <span className="relative bg-white px-4 text-sm font-bold text-gray-600">OR</span>
          </div>

          {/* Google Sign In */}
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
            <Button
              variant="outline"
              className="h-14 w-full rounded-full border-none bg-white text-lg font-medium text-black shadow-md hover:bg-gray-50 hover:shadow-lg transition-all"
            >
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.84c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </Button>
          </motion.div>

          {/* Sign In Link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-center text-xs font-bold text-gray-700"
          >
            Already have an account?{" "}
            <button onClick={onBack} className="text-[#2d5a5a] underline underline-offset-4 hover:text-[#234848]">
              Sign In
            </button>
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}
