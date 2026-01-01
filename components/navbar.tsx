"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Home, User, MessageCircle, LayoutGrid, LogOut } from "lucide-react"

interface NavbarProps {
  onNavigate: (screen: string) => void
  currentScreen: string
}

export default function Navbar({ onNavigate, currentScreen }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { id: "home", label: "Book Clean", icon: Home },
    { id: "profile", label: "My Account", icon: User },
    { id: "messages", label: "Support", icon: MessageCircle },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] flex h-20 items-center justify-between bg-white/80 px-8 lg:px-16 backdrop-blur-xl border-b border-gray-100 shadow-sm transition-all">
      <div className="flex items-center gap-3 group cursor-pointer" onClick={() => onNavigate("welcome")}>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white font-black text-xs transition-transform group-hover:scale-110">
          OCD
        </div>
        <span className="text-xl font-black tracking-tighter text-black">O.C.D</span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-10">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`text-xs font-black uppercase tracking-[0.2em] transition-all hover:text-[#2d5a5a] relative py-2 ${
              currentScreen === item.id ? "text-[#2d5a5a]" : "text-gray-400"
            }`}
          >
            {item.label}
            {currentScreen === item.id && (
              <motion.div
                layoutId="active-nav"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2d5a5a] rounded-full"
              />
            )}
          </button>
        ))}
        <button className="h-11 px-6 rounded-full bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#2d5a5a] transition-colors">
          Get App
        </button>
      </div>

      {/* Hamburger Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-gray-800 transition-transform active:scale-95 md:hidden"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 border-b border-gray-100 bg-white p-6 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-6">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id)
                      setIsOpen(false)
                    }}
                    className="flex items-center gap-4 text-left group"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-400 group-hover:bg-[#2d5a5a]/10 group-hover:text-[#2d5a5a] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-base font-bold text-gray-800 group-hover:text-[#2d5a5a] transition-colors">
                      {item.label}
                    </span>
                  </button>
                )
              })}
              <div className="h-px bg-gray-100 my-2" />
              <button className="flex items-center gap-4 text-left text-red-500">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50">
                  <LogOut className="h-5 w-5" />
                </div>
                <span className="text-base font-bold">Logout</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
