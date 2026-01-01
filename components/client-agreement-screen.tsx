"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageSquare, CreditCard, AlertTriangle, Check } from "lucide-react"

interface ClientAgreementScreenProps {
  onComplete: () => void
}

export default function ClientAgreementScreen({ onComplete }: ClientAgreementScreenProps) {
  const [showModal, setShowModal] = useState(true)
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
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-6" style={{ backgroundImage: "none" }}>
      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center pt-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-xl font-bold uppercase tracking-tight text-gray-800"
        >
          Client Agreement
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-2 text-xs text-gray-600"
        >
          Please review and accept to continue
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 flex w-full flex-col gap-4 text-left"
        >
          <motion.div variants={itemVariants} className="flex items-start gap-3">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
              className="rounded-md bg-[#2d5a5a] p-2 shadow-sm shrink-0"
            >
              <MessageSquare className="h-4 w-4 text-white" />
            </motion.div>
            <p className="text-sm font-medium leading-relaxed text-gray-700">
              You agree to hire independent contractors
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-start gap-3">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
              className="rounded-md bg-[#2d5a5a] p-2 shadow-sm shrink-0"
            >
              <CreditCard className="h-4 w-4 text-white" />
            </motion.div>
            <p className="text-sm font-medium leading-relaxed text-gray-700">
              Payments are made securely through the app
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-start gap-3">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
              className="rounded-md bg-[#2d5a5a] p-2 shadow-sm shrink-0"
            >
              <AlertTriangle className="h-4 w-4 text-white" />
            </motion.div>
            <p className="text-sm font-medium leading-relaxed text-gray-700">
              No cash or off-platform arrangements
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Agreement Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{
                duration: 0.5,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="relative w-full max-w-sm mx-6 overflow-hidden rounded-lg bg-white p-6 shadow-xl"
            >
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-4 text-center text-lg font-bold text-black"
              >
                Service Agreement
              </motion.h3>

              <div className="relative max-h-56 overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-3 pr-2 text-[11px] leading-relaxed text-gray-700"
                >
                  <p>This Client Service Agreement (&quot;Agreement&quot;) is entered into between:</p>
                  <ul className="space-y-4">
                    <li className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2d5a5a]" />
                      <span>
                        The Company: O.C.D. an app-based platform, hereinafter referred to as the &quot;Company,&quot;
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2d5a5a]" />
                      <span>
                        and the Client: [Full Name of Client], residing at [Client&apos;s Address], hereinafter referred
                        to as the &quot;Client.&quot;
                      </span>
                    </li>
                  </ul>
                  <p>
                    By using the O.C.D platform to book cleaning services, the Client agrees to the terms and conditions
                    outlined in this Agreement.
                  </p>
                </motion.div>
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 flex items-start gap-2"
              >
                <motion.button
                  onClick={() => setAgreed(!agreed)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all duration-300 ${agreed ? "bg-[#2d5a5a] border-[#2d5a5a] shadow-sm" : "border-gray-300 bg-white"}`}
                >
                  <AnimatePresence>
                    {agreed && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        transition={{ duration: 0.3, ease: "backOut" }}
                      >
                        <Check className="h-3 w-3 text-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
                <p className="text-[9px] font-semibold leading-tight text-black">
                  I have read and agree to the terms
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={agreed ? { scale: 1.02 } : {}}
                whileTap={agreed ? { scale: 0.98 } : {}}
              >
                <Button
                  disabled={!agreed}
                  onClick={() => {
                    setShowModal(false)
                    setTimeout(onComplete, 300)
                  }}
                  className="mt-6 h-10 w-full rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Continue
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
