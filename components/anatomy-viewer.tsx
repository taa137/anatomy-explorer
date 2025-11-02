"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { RotateCcw, ZoomIn, ZoomOut, Maximize, Minimize, Info } from "lucide-react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"

// Define GLTF type manually to avoid installing @types/three
interface GLTF {
  scene: THREE.Group;
  scenes: THREE.Group[];
  cameras: THREE.Camera[];
  animations: THREE.AnimationClip[];
}

export default function AnatomyViewer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showInfo, setShowInfo] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x020617)

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      50,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.z = 5

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    containerRef.current.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
    directionalLight.position.set(5, 5, 5)
    scene.add(directionalLight)

    // Add a point light with cyan color for the glow effect
    const pointLight = new THREE.PointLight(0x00ffff, 1, 100)
    pointLight.position.set(0, 0, 3)
    scene.add(pointLight)

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.1
    controls.enableZoom = true

    // Load model
    const loader = new GLTFLoader()
    loader.load(
      "/ecorche_-_anatomy_study.glb",
      (gltf: GLTF) => {
        const model = gltf.scene
        model.scale.set(1, 1, 1)
        model.position.set(0, -1.2, 0)
        scene.add(model)
        setIsLoading(false)
      },
      undefined,
      (error: Error) => {
        console.error("Error loading model:", error)
        createPlaceholderModel(scene)
        setIsLoading(false)
      }
    )

    // Create placeholder model function
    function createPlaceholderModel(scene: THREE.Scene) {
      // Create a human-like shape using basic geometries
      const group = new THREE.Group()

      // Head
      const headGeometry = new THREE.SphereGeometry(0.5, 32, 32)
      const headMaterial = new THREE.MeshPhongMaterial({
        color: 0xf5c4c4,
        emissive: 0x00ffff,
        emissiveIntensity: 0.1,
        specular: 0x00ffff,
      })
      const head = new THREE.Mesh(headGeometry, headMaterial)
      head.position.y = 1.5
      group.add(head)

      // Torso
      const torsoGeometry = new THREE.CylinderGeometry(0.7, 0.5, 1.5, 32)
      const torsoMaterial = new THREE.MeshPhongMaterial({
        color: 0xf5c4c4,
        emissive: 0x00ffff,
        emissiveIntensity: 0.1,
        specular: 0x00ffff,
      })
      const torso = new THREE.Mesh(torsoGeometry, torsoMaterial)
      torso.position.y = 0.2
      group.add(torso)

      // Arms
      const armGeometry = new THREE.CylinderGeometry(0.15, 0.15, 1, 32)
      const armMaterial = new THREE.MeshPhongMaterial({
        color: 0xf5c4c4,
        emissive: 0x00ffff,
        emissiveIntensity: 0.1,
        specular: 0x00ffff,
      })

      const leftArm = new THREE.Mesh(armGeometry, armMaterial)
      leftArm.position.set(-0.9, 0.2, 0)
      leftArm.rotation.z = Math.PI / 2
      group.add(leftArm)

      const rightArm = new THREE.Mesh(armGeometry, armMaterial)
      rightArm.position.set(0.9, 0.2, 0)
      rightArm.rotation.z = -Math.PI / 2
      group.add(rightArm)

      // Legs
      const legGeometry = new THREE.CylinderGeometry(0.2, 0.2, 1.5, 32)
      const legMaterial = new THREE.MeshPhongMaterial({
        color: 0xf5c4c4,
        emissive: 0x00ffff,
        emissiveIntensity: 0.1,
        specular: 0x00ffff,
      })

      const leftLeg = new THREE.Mesh(legGeometry, legMaterial)
      leftLeg.position.set(-0.3, -1, 0)
      group.add(leftLeg)

      const rightLeg = new THREE.Mesh(legGeometry, legMaterial)
      rightLeg.position.set(0.3, -1, 0)
      group.add(rightLeg)

      // Add wireframe to show anatomy-like structure
      const wireframeGroup = new THREE.Group()

      // Add wireframe to each body part
      const bodyParts = [head, torso, leftArm, rightArm, leftLeg, rightLeg]
      bodyParts.forEach((part) => {
        const wireGeometry = new THREE.WireframeGeometry(part.geometry)
        const wireMaterial = new THREE.LineBasicMaterial({
          color: 0x00ffff,
          linewidth: 1,
        })
        const wireframe = new THREE.LineSegments(wireGeometry, wireMaterial)      
        wireframe.rotation.copy(part.rotation)
        wireframeGroup.add(wireframe)
      })

      group.add(wireframeGroup)
      group.position.y = -0.5
      scene.add(group)

      // Animate the wireframe
      function animateWireframe() {
        wireframeGroup.rotation.y += 0.005
        requestAnimationFrame(animateWireframe)
      }

      animateWireframe()
    }

    // Animation loop
    function animate() {
      requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return

      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    }

    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => {
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <section className="py-16 bg-black border-t border-cyan-700">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4"
      >
        <h2 className="text-4xl font-bold text-cyan-300 mb-6 text-center">Interactive 3D Anatomy</h2>

        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <Skeleton className="w-full h-[600px] rounded-2xl bg-gray-800" />
            </div>
          )}

          <div ref={containerRef} className="viewer-glow w-full h-[600px] relative rounded-2xl overflow-hidden">
            {/* Controls overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex justify-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                className="bg-black/50 border-cyan-500 text-cyan-400 hover:bg-black/70"
                onClick={() => {
                  // Reset camera position
                  const event = new CustomEvent("resetCamera")
                  window.dispatchEvent(event)
                }}
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="bg-black/50 border-cyan-500 text-cyan-400 hover:bg-black/70"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="bg-black/50 border-cyan-500 text-cyan-400 hover:bg-black/70"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="bg-black/50 border-cyan-500 text-cyan-400 hover:bg-black/70"
                onClick={toggleFullscreen}
              >
                {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="bg-black/50 border-cyan-500 text-cyan-400 hover:bg-black/70"
                onClick={() => setShowInfo(!showInfo)}
              >
                <Info className="h-4 w-4" />
              </Button>
            </div>

            {/* Info panel */}
            {showInfo && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="absolute top-4 left-4 p-4 bg-black/80 border border-cyan-500 rounded-lg max-w-xs text-left"
              >
                <h3 className="text-cyan-300 font-bold mb-2">3D Anatomy Model</h3>
                <p className="text-cyan-100 text-sm">
                  Explore the human anatomy in detail. Use mouse to rotate, scroll to zoom, and the controls below for
                  additional options.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}