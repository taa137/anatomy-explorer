"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Heart, TreesIcon as Lungs, Bone, Activity, Clock, Users, BookOpen } from "lucide-react"

export default function Dashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")
  const [activePatients, setActivePatients] = useState(Math.floor(Math.random() * 10) + 5)
  const [studyTime, setStudyTime] = useState(Math.floor(Math.random() * 100) + 20)

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem("user")
    if (user) {
      setIsLoggedIn(true)
      setUsername(user)
    }
  }, [])

  if (!isLoggedIn) {
    return null
  }

  return (
    <motion.section
      className="py-12 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto">
        <motion.h2
          className="text-3xl font-bold text-cyan-300 mb-6 text-center"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Medical Dashboard
        </motion.h2>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid grid-cols-4 mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="anatomy">Anatomy</TabsTrigger>
              <TabsTrigger value="patients">Patients</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-cyan-300 flex items-center">
                      <Users className="mr-2 h-5 w-5" /> Active Patients
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-white">{activePatients}</p>
                    <p className="text-cyan-400 text-sm">Currently under your care</p>
                  </CardContent>
                </Card>

                <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-cyan-300 flex items-center">
                      <Clock className="mr-2 h-5 w-5" /> Study Time
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-white">{studyTime}h</p>
                    <p className="text-cyan-400 text-sm">Total anatomy study time</p>
                  </CardContent>
                </Card>

                <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-cyan-300 flex items-center">
                      <Activity className="mr-2 h-5 w-5" /> System Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-green-500">Online</p>
                    <p className="text-cyan-400 text-sm">All systems operational</p>
                  </CardContent>
                </Card>

                <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-cyan-300 flex items-center">
                      <BookOpen className="mr-2 h-5 w-5" /> Resources
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-white">42</p>
                    <p className="text-cyan-400 text-sm">Available study materials</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                <CardHeader>
                  <CardTitle className="text-cyan-300">Welcome, Dr. {username}</CardTitle>
                  <CardDescription className="text-cyan-100">Your personal anatomy study dashboard</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">
                    Continue your exploration of human anatomy with our interactive 3D models. Track your progress,
                    manage patients, and access educational resources all in one place.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="anatomy" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                  <CardHeader>
                    <CardTitle className="text-cyan-300 flex items-center">
                      <Brain className="mr-2 h-5 w-5" /> Neuroanatomy
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300">
                      Study the complex structures of the brain, spinal cord, and peripheral nervous system. Explore
                      neural pathways and understand the functional organization of the nervous system.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                  <CardHeader>
                    <CardTitle className="text-cyan-300 flex items-center">
                      <Heart className="mr-2 h-5 w-5" /> Cardiovascular System
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300">
                      Examine the heart's chambers, valves, and major blood vessels. Understand the circulatory system
                      and how blood flows throughout the body.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                  <CardHeader>
                    <CardTitle className="text-cyan-300 flex items-center">
                      <Lungs className="mr-2 h-5 w-5" /> Respiratory System
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300">
                      Visualize the lungs, bronchi, and alveoli in detail. Learn about gas exchange and the mechanics of
                      breathing.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                  <CardHeader>
                    <CardTitle className="text-cyan-300 flex items-center">
                      <Bone className="mr-2 h-5 w-5" /> Musculoskeletal System
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300">
                      Study bones, joints, muscles, and connective tissues. Understand how the skeletal and muscular
                      systems work together to provide movement and support.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="patients" className="space-y-4">
              <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                <CardHeader>
                  <CardTitle className="text-cyan-300">Patient Management</CardTitle>
                  <CardDescription className="text-cyan-100">Track and manage your current patients</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-white">John Doe</p>
                        <p className="text-sm text-gray-400">Cardiovascular consultation</p>
                      </div>
                      <div className="text-cyan-400 text-sm">Today, 2:30 PM</div>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-white">Sarah Johnson</p>
                        <p className="text-sm text-gray-400">Neurological assessment</p>
                      </div>
                      <div className="text-cyan-400 text-sm">Tomorrow, 10:00 AM</div>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-white">Michael Smith</p>
                        <p className="text-sm text-gray-400">Orthopedic follow-up</p>
                      </div>
                      <div className="text-cyan-400 text-sm">Friday, 1:15 PM</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="resources" className="space-y-4">
              <Card className="bg-[#0f172a] border-cyan-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                <CardHeader>
                  <CardTitle className="text-cyan-300">Educational Resources</CardTitle>
                  <CardDescription className="text-cyan-100">Access study materials and references</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center p-3 bg-gray-800/50 rounded-lg">
                      <BookOpen className="h-5 w-5 mr-3 text-cyan-400" />
                      <div>
                        <p className="font-medium text-white">Gray's Anatomy</p>
                        <p className="text-sm text-gray-400">Comprehensive anatomical reference</p>
                      </div>
                    </div>
                    <div className="flex items-center p-3 bg-gray-800/50 rounded-lg">
                      <BookOpen className="h-5 w-5 mr-3 text-cyan-400" />
                      <div>
                        <p className="font-medium text-white">Netter's Atlas of Human Anatomy</p>
                        <p className="text-sm text-gray-400">Detailed anatomical illustrations</p>
                      </div>
                    </div>
                    <div className="flex items-center p-3 bg-gray-800/50 rounded-lg">
                      <BookOpen className="h-5 w-5 mr-3 text-cyan-400" />
                      <div>
                        <p className="font-medium text-white">Clinical Anatomy</p>
                        <p className="text-sm text-gray-400">Applied anatomy for medical practice</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </motion.section>
  )
}
