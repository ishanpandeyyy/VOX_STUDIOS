"use client"

import { useEffect, useRef } from "react"

const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions to match window size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasSize()
    window.addEventListener("resize", setCanvasSize)

    // Create audio waveform points
    const waveformPoints: WaveformPoint[] = []
    const waveformCount = Math.min(5, Math.floor(window.innerWidth / 300))

    class WaveformPoint {
      x: number
      y: number
      amplitude: number
      frequency: number
      phase: number
      color: string
      opacity: number

      constructor(index: number) {
        this.x = (canvas.width / (waveformCount + 1)) * (index + 1)
        this.y = canvas.height / 2 + (Math.random() * 100 - 50)
        this.amplitude = Math.random() * 50 + 30
        this.frequency = Math.random() * 0.02 + 0.01
        this.phase = Math.random() * Math.PI * 2

        // Colors: purple, teal, gold to match logo
        const colors = ["rgba(138, 43, 226, 0.6)", "rgba(64, 224, 208, 0.6)", "rgba(218, 165, 32, 0.6)"]
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.opacity = Math.random() * 0.3 + 0.1
      }

      update(time: number) {
        // Subtle movement
        this.phase += 0.005
      }

      draw(ctx: CanvasRenderingContext2D, time: number) {
        ctx.strokeStyle = this.color
        ctx.lineWidth = 1.5
        ctx.beginPath()

        // Draw waveform
        for (let i = 0; i < canvas.width; i += 5) {
          const x = i
          const y = this.y + Math.sin(i * this.frequency + this.phase) * this.amplitude

          if (i === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }

        ctx.stroke()
      }
    }

    // Create initial waveform points
    for (let i = 0; i < waveformCount; i++) {
      waveformPoints.push(new WaveformPoint(i))
    }

    // Draw studio equipment silhouettes
    const drawStudioEquipment = () => {
      // Microphone silhouette
      ctx.fillStyle = "rgba(255, 255, 255, 0.03)"
      ctx.beginPath()
      ctx.ellipse(canvas.width * 0.15, canvas.height * 0.3, 20, 30, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.rect(canvas.width * 0.15 - 5, canvas.height * 0.3, 10, 100)
      ctx.fill()

      // Mixing console faders
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.02)"
        ctx.beginPath()
        ctx.rect(canvas.width * 0.7 + i * 20, canvas.height * 0.7, 10, 100)
        ctx.fill()

        ctx.fillStyle = "rgba(255, 255, 255, 0.05)"
        ctx.beginPath()
        ctx.rect(canvas.width * 0.7 + i * 20 - 5, canvas.height * 0.7 + Math.random() * 80, 20, 10)
        ctx.fill()
      }

      // Acoustic foam panels
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.02)"
        ctx.beginPath()

        // Draw zigzag pattern for foam
        const startX = canvas.width * 0.2 + i * 150
        const startY = canvas.height * 0.15
        const size = 80

        ctx.moveTo(startX, startY)
        for (let j = 0; j < 8; j++) {
          if (j % 2 === 0) {
            ctx.lineTo(startX + (size / 8) * (j + 1), startY + 10)
          } else {
            ctx.lineTo(startX + (size / 8) * (j + 1), startY - 10)
          }
        }
        for (let j = 0; j < 8; j++) {
          if (j % 2 === 0) {
            ctx.lineTo(startX + size - (size / 8) * j, startY + size - 10)
          } else {
            ctx.lineTo(startX + size - (size / 8) * j, startY + size + 10)
          }
        }
        ctx.closePath()
        ctx.fill()
      }
    }

    // Draw gradient background
    const drawBackground = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      gradient.addColorStop(0, "#0a1025") // Deep midnight blue
      gradient.addColorStop(1, "#000000") // Black

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    // Draw subtle ambient lighting
    const drawAmbientLighting = () => {
      // Studio light glow 1
      const gradient1 = ctx.createRadialGradient(
        canvas.width * 0.2,
        canvas.height * 0.3,
        0,
        canvas.width * 0.2,
        canvas.height * 0.3,
        canvas.width * 0.4,
      )
      gradient1.addColorStop(0, "rgba(70, 90, 150, 0.15)")
      gradient1.addColorStop(1, "rgba(70, 90, 150, 0)")

      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Studio light glow 2
      const gradient2 = ctx.createRadialGradient(
        canvas.width * 0.8,
        canvas.height * 0.7,
        0,
        canvas.width * 0.8,
        canvas.height * 0.7,
        canvas.width * 0.3,
      )
      gradient2.addColorStop(0, "rgba(100, 50, 150, 0.1)")
      gradient2.addColorStop(1, "rgba(100, 50, 150, 0)")

      ctx.fillStyle = gradient2
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    // Animation loop
    let animationFrameId: number
    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw background
      drawBackground()

      // Draw ambient lighting
      drawAmbientLighting()

      // Draw studio equipment silhouettes
      drawStudioEquipment()

      // Update and draw waveforms
      waveformPoints.forEach((point) => {
        point.update(time)
        point.draw(ctx, time)
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate(0)

    return () => {
      window.removeEventListener("resize", setCanvasSize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-0" />
}

export default AnimatedBackground
