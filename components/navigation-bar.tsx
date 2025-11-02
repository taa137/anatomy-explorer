"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Menu, Heart, Brain, User, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function NavigationBar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <motion.header
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-purple-100 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <motion.div
            className="mr-2 text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-transparent bg-clip-text"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            MediVision
          </motion.div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          <NavItem href="#" icon={<Heart className="h-4 w-4 mr-1" />} text="Cardiovascular" />
          <NavItem href="#" icon={<Brain className="h-4 w-4 mr-1" />} text="Neurological" />
          <NavItem href="#" icon={<BookOpen className="h-4 w-4 mr-1" />} text="Resources" />

          {isLoggedIn ? (
            <Avatar className="h-9 w-9 ml-2 cursor-pointer border-2 border-purple-200">
              <AvatarImage src="/placeholder.svg?height=36&width=36" />
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">TS</AvatarFallback>
            </Avatar>
          ) : (
            <Button
              size="sm"
              className="ml-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              onClick={() => setIsLoggedIn(true)}
            >
              <User className="h-4 w-4 mr-1" /> Login
            </Button>
          )}
        </nav>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-white">
            <div className="flex flex-col space-y-4 mt-8">
              <MobileNavItem href="#" icon={<Heart className="h-5 w-5 mr-2" />} text="Cardiovascular" />
              <MobileNavItem href="#" icon={<Brain className="h-5 w-5 mr-2" />} text="Neurological" />
              <MobileNavItem href="#" icon={<BookOpen className="h-5 w-5 mr-2" />} text="Resources" />

              {isLoggedIn ? (
                <div className="flex items-center p-2">
                  <Avatar className="h-9 w-9 mr-2">
                    <AvatarImage src="/placeholder.svg?height=36&width=36" />
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                      TS
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium">Dr. Talaat Sami</span>
                </div>
              ) : (
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  onClick={() => setIsLoggedIn(true)}
                >
                  <User className="h-4 w-4 mr-2" /> Login
                </Button>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  )
}

function NavItem({ href, icon, text }: { href: string; icon: React.ReactNode; text: string }) {
  return (
    <a
      href={href}
      className="relative px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-purple-700 hover:bg-purple-50 transition-colors group"
    >
      <span className="flex items-center">
        {icon}
        {text}
      </span>
      <motion.span
        className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-purple-600 to-pink-600"
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.3 }}
      />
    </a>
  )
}

function MobileNavItem({ href, icon, text }: { href: string; icon: React.ReactNode; text: string }) {
  return (
    <a
      href={href}
      className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-purple-700 hover:bg-purple-50 transition-colors"
    >
      {icon}
      {text}
    </a>
  )
}
