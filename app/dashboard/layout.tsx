"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Menu, X, Home, User, MessageCircle, LogOut } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { id: "home", label: "Home", icon: Home, href: "/dashboard" },
    { id: "profile", label: "My Account", icon: User, href: "/dashboard/profile" },
    { id: "messages", label: "Support", icon: MessageCircle, href: "/dashboard/messages" },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[60] flex h-16 sm:h-20 items-center justify-between bg-white/80 px-3 sm:px-6 lg:px-16 backdrop-blur-xl border-b border-gray-100 shadow-sm transition-all">
        <Link href="/dashboard" className="flex items-center gap-2 sm:gap-3 group cursor-pointer">
          <div className="flex h-8 sm:h-10 w-8 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-black text-white font-black text-xs transition-transform group-hover:scale-110">
            OCD
          </div>
          <span className="hidden sm:inline text-lg sm:text-xl font-black tracking-tighter text-black">O.C.D</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.id}
                href={item.href}
                className="text-xs font-black uppercase tracking-[0.2em] transition-all hover:text-[#2d5a5a] text-gray-400 py-2"
              >
                {item.label}
              </Link>
            )
          })}
          <Link
            href="/"
            className="h-10 sm:h-11 px-4 sm:px-6 rounded-full bg-red-500 text-white text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition-colors flex items-center gap-2"
          >
            <LogOut className="h-3 sm:h-4 w-3 sm:w-4" />
            Logout
          </Link>
        </div>

        {/* Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-9 sm:h-10 w-9 sm:w-10 items-center justify-center rounded-full bg-gray-50 text-gray-800 transition-transform active:scale-95 md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 border-b border-gray-100 bg-white p-4 sm:p-6 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-4 sm:gap-6">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 sm:gap-4 text-left group"
                  >
                    <div className="flex h-9 sm:h-10 w-9 sm:w-10 items-center justify-center rounded-lg bg-gray-50 text-gray-400 group-hover:bg-[#2d5a5a]/10 group-hover:text-[#2d5a5a] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm sm:text-base font-bold text-gray-800 group-hover:text-[#2d5a5a] transition-colors">
                      {item.label}
                    </span>
                  </Link>
                )
              })}
              <div className="h-px bg-gray-100 my-2" />
              <Link href="/" className="flex items-center gap-3 sm:gap-4 text-left text-red-500">
                <div className="flex h-9 sm:h-10 w-9 sm:w-10 items-center justify-center rounded-lg bg-red-50">
                  <LogOut className="h-5 w-5" />
                </div>
                <span className="text-sm sm:text-base font-bold">Logout</span>
              </Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20 sm:pt-24 md:pt-32 min-h-screen bg-white">
        {children}
      </main>
    </div>
  )
}
