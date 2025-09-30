"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function ChessboardScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.set(0, 8, 12)
    camera.lookAt(0, 0, 0)

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 2)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0x70e0ff, 2, 100)
    pointLight1.position.set(5, 10, 5)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0xff1493, 2, 100)
    pointLight2.position.set(-5, 10, -5)
    scene.add(pointLight2)

    // Create chessboard
    const boardSize = 8
    const squareSize = 1
    const boardGroup = new THREE.Group()

    // Board squares
    for (let row = 0; row < boardSize; row++) {
      for (let col = 0; col < boardSize; col++) {
        const isLight = (row + col) % 2 === 0
        const geometry = new THREE.BoxGeometry(squareSize, 0.2, squareSize)

        // Neon wireframe material
        const edges = new THREE.EdgesGeometry(geometry)
        const lineMaterial = new THREE.LineBasicMaterial({
          color: isLight ? 0x70e0ff : 0xff1493,
          transparent: true,
          opacity: 0.8,
        })
        const wireframe = new THREE.LineSegments(edges, lineMaterial)

        wireframe.position.set(
          (col - boardSize / 2) * squareSize + squareSize / 2,
          0,
          (row - boardSize / 2) * squareSize + squareSize / 2,
        )

        boardGroup.add(wireframe)
      }
    }

    // Add some floating chess pieces (simplified as wireframe cubes)
    const piecePositions = [
      { x: -2, z: -2 },
      { x: 2, z: -2 },
      { x: -2, z: 2 },
      { x: 2, z: 2 },
    ]

    piecePositions.forEach((pos, index) => {
      const geometry = new THREE.CylinderGeometry(0.3, 0.4, 1, 8)
      const edges = new THREE.EdgesGeometry(geometry)
      const material = new THREE.LineBasicMaterial({
        color: index % 2 === 0 ? 0xb967ff : 0xff8c42,
        transparent: true,
        opacity: 0.9,
      })
      const piece = new THREE.LineSegments(edges, material)
      piece.position.set(pos.x, 1.5 + Math.sin(index) * 0.5, pos.z)
      piece.userData = {
        floatOffset: (index * Math.PI) / 2,
        floatSpeed: 0.5 + index * 0.1,
      }
      boardGroup.add(piece)
    })

    scene.add(boardGroup)

    // Animation
    let animationFrameId: number
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      // Rotate board
      boardGroup.rotation.y += 0.003

      // Animate floating pieces
      boardGroup.children.forEach((child) => {
        if (child.userData.floatOffset !== undefined) {
          const time = Date.now() * 0.001
          child.position.y = 1.5 + Math.sin(time * child.userData.floatSpeed + child.userData.floatOffset) * 0.3
          child.rotation.y += 0.01
        }
      })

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
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationFrameId)
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full rounded-xl overflow-hidden" />
}
