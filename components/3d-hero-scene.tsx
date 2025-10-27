"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function ThreeDHeroScene() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0.1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 5

    // Create cybersecurity grid
    const gridGeometry = new THREE.BufferGeometry()
    const gridSize = 20
    const gridDivisions = 20
    const points = []

    for (let i = 0; i <= gridDivisions; i++) {
      for (let j = 0; j <= gridDivisions; j++) {
        const x = (i / gridDivisions - 0.5) * gridSize
        const y = (j / gridDivisions - 0.5) * gridSize
        points.push(x, y, 0)
      }
    }

    gridGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(points), 3))

    const gridMaterial = new THREE.LineBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.1,
      linewidth: 1,
    })

    const gridLines = new THREE.LineSegments(gridGeometry, gridMaterial)
    scene.add(gridLines)

    // Create floating security nodes
    const nodeGeometry = new THREE.IcosahedronGeometry(0.3, 4)
    const nodeMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      emissive: 0x0088ff,
      wireframe: false,
    })

    const nodes = []
    for (let i = 0; i < 8; i++) {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial.clone())
      node.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 5)
      node.userData.velocity = {
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02,
      }
      scene.add(node)
      nodes.push(node)
    }

    // Create connecting lines between nodes
    const lineGeometry = new THREE.BufferGeometry()
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.3,
    })

    // Lighting
    const light = new THREE.PointLight(0x00ffff, 1, 100)
    light.position.set(5, 5, 5)
    scene.add(light)

    const ambientLight = new THREE.AmbientLight(0x0088ff, 0.4)
    scene.add(ambientLight)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      // Rotate grid
      gridLines.rotation.z += 0.0001

      // Move nodes
      nodes.forEach((node) => {
        node.position.x += node.userData.velocity.x
        node.position.y += node.userData.velocity.y
        node.position.z += node.userData.velocity.z

        // Bounce off boundaries
        if (Math.abs(node.position.x) > 5) node.userData.velocity.x *= -1
        if (Math.abs(node.position.y) > 5) node.userData.velocity.y *= -1
        if (Math.abs(node.position.z) > 2.5) node.userData.velocity.z *= -1

        node.rotation.x += 0.005
        node.rotation.y += 0.005
      })

      renderer.render(scene, camera)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={containerRef} className="absolute inset-0 -z-10" />
}
