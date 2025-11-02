"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ZoomIn, ZoomOut, RotateCcw, Maximize, Minimize, Info, X, ChevronRight, ChevronLeft } from "lucide-react"

export default function AnatomyExplorer() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const [activeSystem, setActiveSystem] = useState("muscular")
  const [activeAnnotation, setActiveAnnotation] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  // Annotations for the muscular system
  const muscularAnnotations = [
    { id: 1, x: 30, y: 25, label: "Deltoid", description: "Shoulder muscle that allows arm abduction and flexion" },
    { id: 2, x: 50, y: 40, label: "Pectoralis Major", description: "Large fan-shaped muscle of the chest" },
    {
      id: 3,
      x: 40,
      y: 60,
      label: "Rectus Abdominis",
      description: "Paired muscle running vertically on the anterior wall of the abdomen",
    },
    { id: 4, x: 30, y: 70, label: "Quadriceps", description: "Large muscle group at the front of the thigh" },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-white to-purple-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 text-transparent bg-clip-text">
            Interactive 3D Anatomy Explorer
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Rotate, zoom, and explore the human body in detail. Click on highlighted areas to learn more about specific
            anatomical structures.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <motion.div
              ref={containerRef}
              className="relative rounded-2xl overflow-hidden border-4 border-purple-200 shadow-xl bg-white"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
 {/* Sketchfab Embed */}
<div className="aspect-[4/3] w-full">
  <iframe
    title="Ecorche - Anatomy study"
    className="w-full h-full"
    frameBorder="0"
    allowFullScreen={true}
    allow="autoplay; fullscreen; xr-spatial-tracking"
    xr-spatial-tracking="true"
    execution-while-out-of-viewport="true"
    execution-while-not-rendered="true"
    web-share="true"
    src="https://sketchfab.com/models/e402d3d541eb4b199c57d5410f5d3c57/embed?autospin=1&autostart=1&ui_theme=dark"
  ></iframe>
</div>

              {/* Annotations overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {activeSystem === "muscular" &&
                  muscularAnnotations.map((annotation) => (
                    <div
                      key={annotation.id}
                      className="absolute"
                      style={{
                        left: `${annotation.x}%`,
                        top: `${annotation.y}%`,
                      }}
                    >
                      <motion.button
                        className="w-6 h-6 rounded-full bg-pink-500 border-2 border-white shadow-md flex items-center justify-center text-white font-bold text-xs pointer-events-auto"
                        onClick={() => setActiveAnnotation(activeAnnotation === annotation.id ? null : annotation.id)}
                        whileHover={{ scale: 1.2 }}
                        animate={{
                          scale: activeAnnotation === annotation.id ? [1, 1.2, 1] : 1,
                          boxShadow: activeAnnotation === annotation.id ? "0 0 0 4px rgba(236, 72, 153, 0.3)" : "none",
                        }}
                        transition={{
                          duration: activeAnnotation === annotation.id ? 1.5 : 0.2,
                          repeat: activeAnnotation === annotation.id ? Number.POSITIVE_INFINITY : 0,
                        }}
                      >
                        {annotation.id}
                      </motion.button>

                      <AnimatePresence>
                        {activeAnnotation === annotation.id && (
                          <motion.div
                            className="absolute top-8 left-0 bg-white rounded-lg shadow-lg p-3 w-48 z-10 pointer-events-auto"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                          >
                            <h4 className="font-bold text-pink-600">{annotation.label}</h4>
                            <p className="text-xs text-gray-600">{annotation.description}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
              </div>

              {/* Controls overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex justify-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/80 backdrop-blur-sm border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/80 backdrop-blur-sm border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/80 backdrop-blur-sm border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/80 backdrop-blur-sm border-purple-200 text-purple-700 hover:bg-purple-50"
                  onClick={toggleFullscreen}
                >
                  {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/80 backdrop-blur-sm border-purple-200 text-purple-700 hover:bg-purple-50"
                  onClick={() => setShowInfo(!showInfo)}
                >
                  <Info className="h-4 w-4" />
                </Button>
              </div>

              {/* Info panel */}
              <AnimatePresence>
                {showInfo && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="absolute top-4 left-4 p-4 bg-white/90 backdrop-blur-sm border border-purple-200 rounded-lg max-w-xs text-left shadow-lg"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-purple-700 font-bold">Écorché Anatomy Study</h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-gray-400 hover:text-gray-600 -mt-1 -mr-1"
                        onClick={() => setShowInfo(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-gray-600 text-sm">
                      This 3D model shows the muscular structure of the human body. Click on the numbered markers to
                      learn about specific muscles and anatomical features.
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Model by Beatriz Gomez Santamaria on Sketchfab</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="border-purple-200 shadow-lg bg-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-purple-700 mb-4">Body Systems</h3>

                  <Tabs defaultValue="muscular" onValueChange={setActiveSystem} className="w-full">
                    <TabsList className="grid grid-cols-3 mb-6">
                      <TabsTrigger
                        value="muscular"
                        className="data-[state=active]:bg-pink-100 data-[state=active]:text-pink-700"
                      >
                        Muscular
                      </TabsTrigger>
                      <TabsTrigger
                        value="skeletal"
                        className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700"
                      >
                        Skeletal
                      </TabsTrigger>
                      <TabsTrigger
                        value="nervous"
                        className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700"
                      >
                        Nervous
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="muscular">
                      <div className="space-y-4">
                        <p className="text-gray-600">
                          The muscular system consists of approximately 600 muscles that work together to enable
                          movement, maintain posture, and circulate blood throughout the body.
                        </p>

                        <div className="space-y-2">
                          {muscularAnnotations.map((annotation) => (
                            <motion.div
                              key={annotation.id}
                              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                                activeAnnotation === annotation.id
                                  ? "bg-pink-100 border-l-4 border-pink-500"
                                  : "bg-gray-50 hover:bg-pink-50 border-l-4 border-transparent"
                              }`}
                              onClick={() =>
                                setActiveAnnotation(activeAnnotation === annotation.id ? null : annotation.id)
                              }
                              whileHover={{ x: 5 }}
                            >
                              <div className="flex items-center">
                                <div className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center text-xs font-bold mr-3">
                                  {annotation.id}
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900">{annotation.label}</h4>
                                  <p className="text-xs text-gray-500">{annotation.description}</p>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="skeletal">
                      <div className="space-y-4">
                        <p className="text-gray-600">
                          The skeletal system provides structure, protection, and support for the body. It consists of
                          206 bones in adults, along with cartilage and ligaments.
                        </p>

                        <div className="p-12 flex items-center justify-center">
                          <p className="text-blue-500 italic">
                            Select markers on the 3D model to explore the skeletal system.
                          </p>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="nervous">
                      <div className="space-y-4">
                        <p className="text-gray-600">
                          The nervous system is a complex network that coordinates body activities. It includes the
                          brain, spinal cord, and a vast network of nerves.
                        </p>

                        <div className="p-12 flex items-center justify-center">
                          <p className="text-purple-500 italic">
                            Select markers on the 3D model to explore the nervous system.
                          </p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <div className="mt-6">
                <Card className="border-purple-200 shadow-lg bg-white overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-3 px-6">
                    <h3 className="text-white font-bold">Learning Progress</h3>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">Muscular System</span>
                          <span className="text-sm font-medium text-gray-700">65%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-pink-500 h-2 rounded-full" style={{ width: "65%" }}></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">Skeletal System</span>
                          <span className="text-sm font-medium text-gray-700">40%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: "40%" }}></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">Nervous System</span>
                          <span className="text-sm font-medium text-gray-700">25%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-500 h-2 rounded-full" style={{ width: "25%" }}></div>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                      Continue Learning
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <div className="flex space-x-2">
            <Button variant="outline" size="icon" className="border-purple-200 text-purple-700 hover:bg-purple-50">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50">
              1
            </Button>
            <Button variant="outline" className="bg-purple-100 border-purple-300 text-purple-700 hover:bg-purple-200">
              2
            </Button>
            <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50">
              3
            </Button>
            <Button variant="outline" size="icon" className="border-purple-200 text-purple-700 hover:bg-purple-50">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
