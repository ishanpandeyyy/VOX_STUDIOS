"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function ServicesDropdown() {
  const [isOpen, setIsOpen] = useState(false)

  const services = [
    {
      href: "/recording",
      label: "Recording",
      icon: "🎙️",
      description: "Professional vocal and instrument recording with state-of-the-art equipment",
    },
    {
      href: "/events",
      label: "Events",
      icon: "🪩",
      description: "Live event recording and sound engineering for unforgettable moments",
    },
    {
      href: "/music-school",
      label: "Music School",
      icon: "🎓",
      description: "Learn music from industry professionals in our premium facilities",
    },
  ]

  const handleClose = () => setIsOpen(false)

  return (
    <>
      {/* Background blur overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 backdrop-blur-md bg-black/50 z-40 transition-opacity duration-300 animate-in fade-in"
          onClick={handleClose}
        />
      )}

      <div className="relative w-full sm:w-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="neon-button group px-6 md:px-8 lg:px-10 py-2.5 md:py-3 lg:py-4 font-bold text-sm md:text-base lg:text-lg rounded-sm w-full sm:w-auto hover:shadow-lg hover:shadow-[#FFD300]/50 transition-all duration-300"
        >
          <span className="flex items-center justify-center gap-2">
            Our Services
            <ChevronDown
              size={18}
              className={`md:w-5 md:h-5 transition-all duration-500 ${
                isOpen ? "rotate-180 text-[#FFD300]" : "text-white"
              }`}
            />
          </span>
        </button>

        {/* Full screen modal with large cards */}
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-300 overflow-y-auto">
            <div className="w-full max-w-6xl my-auto bg-gradient-to-b from-black/95 to-black/90 border-2 border-[#FFD300]/40 rounded-lg sm:rounded-2xl shadow-2xl shadow-[#FFD300]/30 overflow-hidden backdrop-blur-sm animate-in slide-in-from-bottom-4 duration-500">
              {/* Header with back and close buttons */}
              <div className="flex items-center justify-between p-4 sm:p-6 md:p-8 border-b border-[#FFD300]/20">
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200 flex items-center gap-2"
                >
                  <ArrowRight size={20} className="text-white rotate-180" />
                  <span className="hidden sm:inline text-white font-medium">Back</span>
                </button>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#FFD300] flex-1 text-center">Our Services</h2>
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
                >
                  <X size={20} className="text-white" />
                </button>
              </div>

              {/* Services grid */}
              <div className="p-4 sm:p-6 md:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={handleClose}
                      className="group"
                    >
                      <Card className="service-card bg-white/5 border border-white/10 h-full hover:border-[#FFD300]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#FFD300]/20 cursor-pointer overflow-hidden">
                        <CardContent className="p-5 sm:p-6 md:p-8 flex flex-col items-center text-center h-full">
                          {/* Icon */}
                          <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                            {service.icon}
                          </div>

                          {/* Title */}
                          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 text-white group-hover:text-[#FFD300] transition-colors duration-300">
                            {service.label}
                          </h3>

                          {/* Description */}
                          <p className="text-gray-300 text-xs sm:text-sm md:text-base mb-3 sm:mb-4 flex-grow line-clamp-3">
                            {service.description}
                          </p>

                          {/* Arrow indicator */}
                          <div className="flex items-center gap-2 text-[#FFD300] opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <span className="text-xs sm:text-sm font-semibold">Explore</span>
                            <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Footer gradient line */}
              <div className="h-1 bg-gradient-to-r from-[#FFD300] via-[#FFD300]/50 to-transparent" />
            </div>
          </div>
        )}
      </div>
    </>
  )
}
