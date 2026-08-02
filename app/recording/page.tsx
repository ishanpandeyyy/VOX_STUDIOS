"use client"

import StudioBackground from "@/components/studio-background"
import Navbar from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, Music, Headphones, Podcast, Instagram, Facebook, Youtube, MapPin, Mail } from "lucide-react"
import { Stagger, Rise, HoverLift } from "@/components/anim"
import Link from "next/link"
import { useEffect } from "react"

export default function RecordingPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const services = [
    {
      icon: <Mic size={48} className="text-gray-300" />,
      title: "Vocal Recording",
      desc: "Smooth, powerful, and performance-ready.",
    },
    {
      icon: <Music size={48} className="text-gray-300" />,
      title: "Instrument Recording",
      desc: "Balanced acoustics for guitars, drums, and live sets.",
    },
    {
      icon: <Headphones size={48} className="text-gray-300" />,
      title: "Mixing & Mastering",
      desc: "Radio-ready sound with professional polish.",
    },
    {
      icon: <Podcast size={48} className="text-gray-300" />,
      title: "Podcasts & Voiceovers",
      desc: "High-quality audio for creators, YouTubers, and brands.",
    },
  ]

  return (
    <main className="relative min-h-screen music-cursor">
      <StudioBackground />
      <div className="relative z-10">
        <Navbar />

        <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-4">
          <div className="container mx-auto">
            <Rise>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 text-center">Recording</h1>
            </Rise>

            <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {services.map((s, idx) => (
                <Rise key={idx}>
                  <HoverLift>
                    <Card className="service-card bg-white/5 border-white/10">
                      <CardContent className="p-6 md:p-8">
                        <div className="flex flex-col items-center text-center mb-4 md:mb-6">
                          {s.icon}
                          <h3 className="text-xl md:text-2xl font-semibold mt-4">{s.title}</h3>
                        </div>
                        <p className="text-gray-300 text-sm md:text-base">{s.desc}</p>
                      </CardContent>
                    </Card>
                  </HoverLift>
                </Rise>
              ))}
            </Stagger>

            <Rise delay={0.2} className="mt-8 md:mt-10 text-center">
              <Link
                href="/contact"
                className="golden-button inline-block px-6 md:px-8 py-2.5 md:py-3 font-bold text-sm md:text-base rounded-sm transition-all duration-300"
              >
                Book Your Session
              </Link>
            </Rise>

            <Rise delay={0.3}>
              <div className="mt-16 bg-white/5 backdrop-blur-sm border border-[#FFD300]/30 rounded-lg p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-[#FFD300]">Connect With Us</h2>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6 max-w-4xl mx-auto">
                  <a
                    href="https://www.instagram.com/voxstudios.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 hover:shadow-[0_0_20px_rgba(255,211,0,0.5)] rounded-lg transition-all border border-white/10 hover:border-[#FFD300]/40"
                  >
                    <Instagram size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">Instagram</span>
                  </a>

                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 hover:shadow-[0_0_20px_rgba(255,211,0,0.5)] rounded-lg transition-all border border-white/10 hover:border-[#FFD300]/40"
                  >
                    <Facebook size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">Facebook</span>
                  </a>

                  <a
                    href="https://x.com/VoxStudioIn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 hover:shadow-[0_0_20px_rgba(255,211,0,0.5)] rounded-lg transition-all border border-white/10 hover:border-[#FFD300]/40"
                  >
                    <svg className="w-8 h-8 text-[#FFD300]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span className="font-medium text-sm md:text-base">X</span>
                  </a>

                  <a
                    href="https://www.youtube.com/@TheVoxStudios"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 hover:shadow-[0_0_20px_rgba(255,211,0,0.5)] rounded-lg transition-all border border-white/10 hover:border-[#FFD300]/40"
                  >
                    <Youtube size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">YouTube</span>
                  </a>

                  <a
                    href="mailto:voxstudios.in@gmail.com"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 hover:shadow-[0_0_20px_rgba(255,211,0,0.5)] rounded-lg transition-all border border-white/10 hover:border-[#FFD300]/40"
                  >
                    <Mail size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">Gmail</span>
                  </a>

                  <a
                    href="https://maps.app.goo.gl/R5EE7KpjHPWXcJrk7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 hover:shadow-[0_0_20px_rgba(255,211,0,0.5)] rounded-lg transition-all border border-white/10 hover:border-[#FFD300]/40"
                  >
                    <MapPin size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">Location</span>
                  </a>
                </div>
              </div>
            </Rise>
          </div>
        </section>
      </div>
    </main>
  )
}
