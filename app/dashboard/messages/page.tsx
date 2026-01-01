"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle, Send, Search } from "lucide-react"

export default function MessagesPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  const messages = [
    {
      id: 1,
      name: "Sarah Johnson",
      message: "Thanks for the amazing cleaning service!",
      time: "2h ago",
      avatar: "SJ",
      unread: false,
    },
    {
      id: 2,
      name: "Support Team",
      message: "Your booking for tomorrow is confirmed",
      time: "4h ago",
      avatar: "ST",
      unread: true,
    },
    {
      id: 3,
      name: "Mike's Team",
      message: "How was your cleaning experience?",
      time: "1d ago",
      avatar: "MT",
      unread: false,
    },
    {
      id: 4,
      name: "Emma White",
      message: "Can I reschedule my appointment?",
      time: "2d ago",
      avatar: "EW",
      unread: false,
    },
  ]

  return (
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center bg-white pb-10 px-3 sm:px-4 md:px-6">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-0 sm:mt-0 mb-6"
        >
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">Messages</h1>
          <p className="text-xs sm:text-sm text-gray-600">Stay connected with support and service updates</p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 relative"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full h-10 sm:h-11 rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2d5a5a] transition-all"
          />
        </motion.div>

        {/* Messages List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-2 sm:space-y-3 mb-8"
        >
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              variants={itemVariants}
              whileHover={{ backgroundColor: "#f9fafb" }}
              className="rounded-lg border border-gray-200 bg-white p-3 sm:p-4 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`flex h-10 sm:h-12 w-10 sm:w-12 items-center justify-center rounded-lg font-bold text-white text-xs sm:text-sm flex-shrink-0 ${msg.unread ? "bg-[#2d5a5a]" : "bg-gray-300"}`}>
                  {msg.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-900 truncate">{msg.name}</h3>
                    <span className="text-[10px] font-medium text-gray-500 flex-shrink-0">{msg.time}</span>
                  </div>
                  <p className={`mt-1 text-xs line-clamp-2 ${msg.unread ? "text-gray-900 font-medium" : "text-gray-600"}`}>
                    {msg.message}
                  </p>
                </div>

                {msg.unread && (
                  <div className="h-2 w-2 rounded-full bg-[#2d5a5a] flex-shrink-0 mt-1" />
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Compose Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-3"
        >
          <Button className="flex-1 h-10 sm:h-12 rounded-lg bg-[#2d5a5a] text-sm sm:text-base font-semibold text-white shadow-md hover:bg-[#234848] transition-all flex items-center justify-center gap-2">
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Send Message</span>
            <span className="sm:hidden">Send</span>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
