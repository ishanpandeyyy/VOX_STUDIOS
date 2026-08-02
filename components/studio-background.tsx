"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

const StudioBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const drawOnce = () => {
      const w = (canvas.width = window.innerWidth)
      const h = (canvas.height = window.innerHeight)

      const gradient = ctx.createLinearGradient(0, 0, 0, h)
      gradient.addColorStop(0, "#0f0f0f")
      gradient.addColorStop(1, "#000000")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, w, h)

      const g1 = ctx.createRadialGradient(w * 0.2, h * 0.25, 0, w * 0.2, h * 0.25, Math.max(w, h) * 0.45)
      g1.addColorStop(0, "rgba(80,80,80,0.15)")
      g1.addColorStop(1, "rgba(80,80,80,0)")
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, w, h)

      const g2 = ctx.createRadialGradient(w * 0.8, h * 0.75, 0, w * 0.8, h * 0.75, Math.max(w, h) * 0.4)
      g2.addColorStop(0, "rgba(90,70,100,0.12)")
      g2.addColorStop(1, "rgba(90,70,100,0)")
      ctx.fillStyle = g2
      ctx.fillRect(0, 0, w, h)

      const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.4, w / 2, h / 2, Math.max(w, h) * 0.7)
      v.addColorStop(0, "rgba(0,0,0,0)")
      v.addColorStop(1, "rgba(0,0,0,0.7)")
      ctx.fillStyle = v
      ctx.fillRect(0, 0, w, h)
    }

    drawOnce()
    window.addEventListener("resize", drawOnce)
    return () => window.removeEventListener("resize", drawOnce)
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 z-0">
        {/* Top left - Vintage Mic */}
        <div className="absolute top-0 left-0 w-[35%] h-[40%] opacity-35 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="/images/vintage-mic.jpg"
            alt=""
            fill
            sizes="35vw"
            className="object-cover object-center scale-110"
          />
        </div>

        {/* Top center - Studio Work */}
        <div className="absolute top-0 left-[30%] w-[40%] h-[42%] opacity-32 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="/images/studio-work.jpg"
            alt=""
            fill
            sizes="40vw"
            className="object-cover object-center scale-110"
          />
        </div>

        {/* Top right - Studio Console */}
        <div className="absolute top-0 right-0 w-[35%] h-[40%] opacity-35 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="/images/studio-console.jpg"
            alt=""
            fill
            sizes="35vw"
            className="object-cover object-center scale-110"
          />
        </div>

        {/* Left middle - Vinyl Records */}
        <div className="absolute top-[35%] left-0 w-[32%] h-[35%] opacity-30 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="/images/vinyl-records.jpg"
            alt=""
            fill
            sizes="32vw"
            className="object-cover object-center scale-110"
          />
        </div>

        {/* Center - DJ Mixer */}
        <div className="absolute top-[30%] left-[28%] right-[28%] h-[40%] opacity-25 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image src="/images/dj-mixer.jpg" alt="" fill sizes="44vw" className="object-cover object-center scale-110" />
        </div>

        {/* Right middle - Keyboards */}
        <div className="absolute top-[35%] right-0 w-[32%] h-[35%] opacity-30 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="/images/keyboards.jpg"
            alt=""
            fill
            sizes="32vw"
            className="object-cover object-center scale-110"
          />
        </div>

        {/* Bottom left - Trumpet */}
        <div className="absolute bottom-0 left-0 w-[35%] h-[35%] opacity-32 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image src="/images/trumpet.jpg" alt="" fill sizes="35vw" className="object-cover object-center scale-110" />
        </div>

        {/* Bottom center - Grand Piano Hall */}
        <div className="absolute bottom-0 left-[30%] w-[40%] h-[35%] opacity-28 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="/images/grand-piano-hall.jpg"
            alt=""
            fill
            sizes="40vw"
            className="object-cover object-center scale-110"
          />
        </div>

        {/* Bottom right - Bass Guitar */}
        <div className="absolute bottom-0 right-0 w-[35%] h-[35%] opacity-32 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="/images/bass-guitar.jpg"
            alt=""
            fill
            sizes="35vw"
            className="object-cover object-center scale-110"
          />
        </div>

        {/* Enhanced center vignette for text visibility */}
        <div className="absolute inset-[20%] md:inset-[22%] bg-gradient-to-br from-black/75 via-black/80 to-black/75 rounded-[3rem] blur-[2px] pointer-events-none" />
      </div>
    </div>
  )
}

export default StudioBackground
