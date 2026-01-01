"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle, Send, Search } from "lucide-react"

interface MessagesScreenProps {
  onNavigate: (screen: string) => void
}

export default function MessagesScreen({ onNavigate }: MessagesScreenProps) {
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
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center bg-white pb-10">
      <div className="w-full max-w-4xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 mb-6"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Messages</h1>
          <p className="text-xs text-gray-600">Stay connected with support and service updates</p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 relative"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full h-10 rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2d5a5a] transition-all"
          />
        </motion.div>

        {/* Messages List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              variants={itemVariants}
              whileHover={{ backgroundColor: "#f9fafb" }}
              className="rounded-lg border border-gray-200 bg-white p-4 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg font-bold text-white text-sm flex-shrink-0 ${msg.unread ? "bg-[#2d5a5a]" : "bg-gray-300"}`}>
                  {msg.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-gray-900">{msg.name}</h3>
                    <span className="text-[10px] font-medium text-gray-500 flex-shrink-0">{msg.time}</span>
                  </div>
                  <p className={`mt-1 text-xs line-clamp-2 ${msg.unread ? "text-gray-900 font-medium" : "text-gray-600"}`}>
                    {msg.message}
                  </p>
                </div>

                {msg.unread && (
                  <div className="h-2 w-2 rounded-full bg-[#2d5a5a] flex-shrink-0 mt-2" />
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-20 flex flex-col items-center justify-center text-center"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gray-100 text-gray-300 mb-4">
              <MessageCircle className="h-10 w-10" />
            </div>
            <p className="text-base font-bold text-gray-400 uppercase">No Messages</p>
            <p className="mt-2 text-xs text-gray-500 max-w-sm">You don't have any messages yet. Check back soon!</p>
          </motion.div>
        )}

        {/* Compose Button */}
        {messages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex gap-3"
          >
            <Button className="flex-1 h-10 rounded-lg bg-[#2d5a5a] text-sm font-semibold text-white shadow-md hover:bg-[#234848] transition-all flex items-center justify-center gap-2">
              <Send className="h-4 w-4" />
              Send Message
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
