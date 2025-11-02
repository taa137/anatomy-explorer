"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Home, BookOpen, Users, Settings, Github, Twitter, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function BottomNavigation() {
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false)
      } else {
        setVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [lastScrollY])

  return (
    <>
      {/* Footer with social links */}
      <footer className="py-12 border-t border-cyan-700 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-cyan-300 mb-4">Talaat Sami</h3>
              <p className="text-gray-400">
                Exploring the human body through advanced 3D visualization and anatomical studies.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-cyan-300 mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                    Research
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-cyan-300 mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Github className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Twitter className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-cyan-700">© 2025 Talaat Sami. Anatomical Mastery. Cyber Edition.</p>
          </div>
        </div>
      </footer>

      {/* Mobile bottom navigation */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 bg-black/90 border-t border-cyan-700 backdrop-blur-md md:hidden z-50"
        initial={{ y: 100 }}
        animate={{ y: visible ? 0 : 300 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex justify-around items-center p-3">
          <Button variant="ghost" size="icon" className="text-cyan-400">
            <Home className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-cyan-400">
            <BookOpen className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-cyan-400">
            <Users className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon" className="text-cyan-400">
            <Settings className="h-6 w-6" />
          </Button>
        </div>
      </motion.div>
    </>




  )
}
