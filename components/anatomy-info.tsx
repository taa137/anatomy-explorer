"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Heart, Brain, Bone, TreesIcon as Lungs, Eye, Droplets, Microscope, ArrowRight } from "lucide-react"

export default function AnatomyInfo() {
  const [activeTab, setActiveTab] = useState("overview")

  const systems = [
    {
      id: "overview",
      icon: <Microscope className="h-5 w-5" />,
      label: "Overview",
      color: "purple",
    },
    {
      id: "muscular",
      icon: <Bone className="h-5 w-5" />,
      label: "Muscular",
      color: "pink",
    },
    {
      id: "cardiovascular",
      icon: <Heart className="h-5 w-5" />,
      label: "Cardiovascular",
      color: "red",
    },
    {
      id: "respiratory",
      icon: <Lungs className="h-5 w-5" />,
      label: "Respiratory",
      color: "blue",
    },
    {
      id: "nervous",
      icon: <Brain className="h-5 w-5" />,
      label: "Nervous",
      color: "amber",
    },
    {
      id: "sensory",
      icon: <Eye className="h-5 w-5" />,
      label: "Sensory",
      color: "green",
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 text-transparent bg-clip-text">
            Explore Body Systems
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Learn about the different systems that make up the human body and how they work together to maintain life.
          </p>
        </motion.div>

        <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-3 md:grid-cols-6 gap-1">
              {systems.map((system) => (
                <TabsTrigger
                  key={system.id}
                  value={system.id}
                  className={`flex flex-col items-center py-3 px-4 data-[state=active]:bg-${system.color}-100 data-[state=active]:text-${system.color}-700`}
                >
                  {system.icon}
                  <span className="mt-1 text-xs">{system.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TabsContent value="overview" className="mt-0 col-span-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="h-full border-purple-200 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="rounded-full bg-purple-100 w-12 h-12 flex items-center justify-center mb-4">
                        <Microscope className="h-6 w-6 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-bold text-purple-700 mb-2">Human Body Basics</h3>
                      <p className="text-gray-600 mb-4">
                        The human body is a complex organism made up of multiple interconnected systems that work
                        together to maintain life.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <div className="rounded-full bg-purple-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-purple-600" />
                          </div>
                          <span>Approximately 60% water by weight</span>
                        </li>
                        <li className="flex items-start">
                          <div className="rounded-full bg-purple-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-purple-600" />
                          </div>
                          <span>Contains trillions of cells</span>
                        </li>
                        <li className="flex items-start">
                          <div className="rounded-full bg-purple-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-purple-600" />
                          </div>
                          <span>Maintains homeostasis for survival</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <Card className="h-full border-purple-200 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="rounded-full bg-pink-100 w-12 h-12 flex items-center justify-center mb-4">
                        <Bone className="h-6 w-6 text-pink-600" />
                      </div>
                      <h3 className="text-lg font-bold text-pink-700 mb-2">Structure & Function</h3>
                      <p className="text-gray-600 mb-4">
                        Each body system has a specific structure that enables it to perform specialized functions
                        essential for survival.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <div className="rounded-full bg-pink-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-pink-600" />
                          </div>
                          <span>Cells organize into tissues</span>
                        </li>
                        <li className="flex items-start">
                          <div className="rounded-full bg-pink-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-pink-600" />
                          </div>
                          <span>Tissues form organs</span>
                        </li>
                        <li className="flex items-start">
                          <div className="rounded-full bg-pink-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-pink-600" />
                          </div>
                          <span>Organs work together in systems</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Card className="h-full border-purple-200 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center mb-4">
                        <Microscope className="h-6 w-6 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-bold text-blue-700 mb-2">Interconnected Systems</h3>
                      <p className="text-gray-600 mb-4">
                        Body systems don't work in isolation. They constantly communicate and coordinate with each
                        other.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-start">
                          <div className="rounded-full bg-blue-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-blue-600" />
                          </div>
                          <span>Nervous system coordinates responses</span>
                        </li>
                        <li className="flex items-start">
                          <div className="rounded-full bg-blue-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-blue-600" />
                          </div>
                          <span>Circulatory system transports materials</span>
                        </li>
                        <li className="flex items-start">
                          <div className="rounded-full bg-blue-100 p-1 mr-2 mt-0.5">
                            <Droplets className="h-3 w-3 text-blue-600" />
                          </div>
                          <span>Endocrine system regulates functions</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="muscular" className="mt-0 col-span-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="md:col-span-1"
                >
                  <Card className="h-full border-pink-200 shadow-md">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-pink-700 mb-4">The Muscular System</h3>
                      <p className="text-gray-600 mb-4">
                        The muscular system consists of approximately 600 muscles that make up about 40% of a person's
                        body weight. These muscles work together to produce movement, maintain posture, and generate
                        heat.
                      </p>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-pink-600 mb-1">Types of Muscles</h4>
                          <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                            <li>
                              <span className="font-medium">Skeletal muscles</span> - Attached to bones, voluntary
                              control
                            </li>
                            <li>
                              <span className="font-medium">Cardiac muscle</span> - Found only in the heart, involuntary
                            </li>
                            <li>
                              <span className="font-medium">Smooth muscle</span> - Found in internal organs, involuntary
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-pink-600 mb-1">Key Functions</h4>
                          <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                            <li>Movement of the body and its parts</li>
                            <li>Maintenance of posture and body position</li>
                            <li>Production of body heat</li>
                            <li>Support of soft tissues</li>
                            <li>Protection of internal organs</li>
                          </ul>
                        </div>
                      </div>
                      <Button className="mt-6 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="md:col-span-1"
                >
                  <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                    <img
                      src="/placeholder.svg?height=300&width=500"
                      alt="Muscular System"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <Card className="border-pink-200 shadow-sm">
                      <CardContent className="p-4">
                        <h4 className="font-medium text-pink-700 mb-1">Muscle Contraction</h4>
                        <p className="text-sm text-gray-600">
                          Muscles contract when triggered by nerve impulses, causing the sliding of actin and myosin
                          filaments.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-pink-200 shadow-sm">
                      <CardContent className="p-4">
                        <h4 className="font-medium text-pink-700 mb-1">Energy Sources</h4>
                        <p className="text-sm text-gray-600">
                          Muscles use ATP as their primary energy source, derived from glucose and fatty acids.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-pink-200 shadow-sm">
                      <CardContent className="p-4">
                        <h4 className="font-medium text-pink-700 mb-1">Muscle Pairs</h4>
                        <p className="text-sm text-gray-600">
                          Many skeletal muscles work in antagonistic pairs, with one contracting as the other relaxes.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-pink-200 shadow-sm">
                      <CardContent className="p-4">
                        <h4 className="font-medium text-pink-700 mb-1">Muscle Fatigue</h4>
                        <p className="text-sm text-gray-600">
                          Occurs when muscles cannot produce enough energy for contraction, leading to weakness.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="cardiovascular" className="mt-0 col-span-full">
              <div className="flex justify-center items-center py-16">
                <p className="text-lg text-gray-500 italic">Select a different body system to explore its details.</p>
              </div>
            </TabsContent>

            <TabsContent value="respiratory" className="mt-0 col-span-full">
              <div className="flex justify-center items-center py-16">
                <p className="text-lg text-gray-500 italic">Select a different body system to explore its details.</p>
              </div>
            </TabsContent>

            <TabsContent value="nervous" className="mt-0 col-span-full">
              <div className="flex justify-center items-center py-16">
                <p className="text-lg text-gray-500 italic">Select a different body system to explore its details.</p>
              </div>
            </TabsContent>

            <TabsContent value="sensory" className="mt-0 col-span-full">
              <div className="flex justify-center items-center py-16">
                <p className="text-lg text-gray-500 italic">Select a different body system to explore its details.</p>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  )
}
