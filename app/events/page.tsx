"use client"

import StudioBackground from "@/components/studio-background"
import Navbar from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { CalendarDays, Mic, Globe, Instagram, Facebook, Youtube, MapPin } from "lucide-react"
import { Stagger, Rise, HoverLift } from "@/components/anim"
import { useState, useEffect } from "react"
import Image from "next/image"

export default function EventsPage() {
  const [currentImage, setCurrentImage] = useState(0)

  const eventImages = [
    "/images/events/1.jpg",
    // "/images/events/2.jpg",
    "/images/events/3.jpg",
    "/images/events/4.jpg",
    "/images/events/5.jpg",
    "/images/events/6.jpg",
    "/images/events/7.jpg",
    "/images/events/8.jpg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % eventImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [eventImages.length])

  const eventTypes = [
    {
      icon: <Mic className="h-8 w-8 text-gray-300" />,
      title: "Weddings",
      desc: "Customized musical experiences for traditional and modern weddings across India.",
    },
    {
      icon: <CalendarDays className="h-8 w-8 text-gray-300" />,
      title: "Corporate Events",
      desc: "Professional music and event setups for conferences, brand launches, and corporate gatherings in India.",
    },
    {
      icon: <Mic className="h-8 w-8 text-gray-300" />,
      title: "DJ Events",
      desc: "High-energy DJ performances for clubs, private parties, college fests, and large-scale events across India.",
    },
    {
      icon: <Globe className="h-8 w-8 text-gray-300" />,
      title: "Live Concerts",
      desc: "Large-scale live music performances with professional sound and stage production.",
    },
    {
      icon: <CalendarDays className="h-8 w-8 text-gray-300" />,
      title: "College & University Events",
      desc: "Youth-focused DJ and live music events for fests and cultural nights.",
    },
    {
      icon: <Mic className="h-8 w-8 text-gray-300" />,
      title: "Private Parties",
      desc: "Personalized music and event setups for birthdays, anniversaries, and exclusive gatherings.",
    },
    {
      icon: <Globe className="h-8 w-8 text-gray-300" />,
      title: "Club & Lounge Events",
      desc: "Curated DJ and live music performances for nightlife and lounge venues.",
    },
    {
      icon: <CalendarDays className="h-8 w-8 text-gray-300" />,
      title: "Celebrity Management",
      desc: "End-to-end booking and coordination of celebrities, artists, and performers for events across India.",
    },
    {
      icon: <Mic className="h-8 w-8 text-gray-300" />,
      title: "Artist Management",
      desc: "Professional management and booking of national and international artists.",
    },
  ]

  return (
    <main className="relative min-h-screen">
      <StudioBackground />
      <div className="relative z-10">
        <Navbar />

        <section className="relative h-[60vh] md:h-[75vh] lg:h-screen w-full overflow-hidden">
          {eventImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentImage ? "opacity-100 scale-100" : "opacity-0 scale-110"
              }`}
            >
              <Image
                src={img || "/placeholder.svg"}
                alt={`Amogh Event ${index + 1}`}
                fill
                className="object-contain sm:object-cover"
                priority={index === 0}
                sizes="100vw"
              />
            </div>
          ))}

          <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/20">
            <div className="text-center px-4">
              <Rise>
                <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold mb-4 text-balance">Amogh Events</h1>
                <p className="text-base md:text-xl lg:text-2xl text-gray-200 text-balance px-2">
                  From Global Artists to Indian Stages—See What We Create
                </p>
              </Rise>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 relative">
          <div className="absolute inset-0 opacity-20">
            <Image src="/images/events/4.jpg" alt="Background" fill className="object-cover blur-2xl" />
          </div>
          <div className="container mx-auto relative z-10">
            <Rise>
              <div className="max-w-4xl mx-auto bg-black/70 backdrop-blur-md border border-[#FFD300]/30 rounded-lg p-6 md:p-12">
                <p className="text-base md:text-lg leading-relaxed text-gray-200 space-y-4">
                  <span className="block">
                    Amogh Events is a Pan-India event management and musical production company delivering high-quality
                    music events and live concerts across India. We specialize in creating impactful musical experiences
                    with a strong focus on sound, stage production, and artist collaboration.
                  </span>
                  <span className="block">
                    Having worked with international artists and featured foreign bands, we bring global music
                    influences to Indian audiences. From corporate events and weddings to concerts, festivals, and
                    private shows, we are trusted for our professional execution and creative planning.
                  </span>
                  <span className="block">
                    At Amogh Events, music is more than entertainment—it&apos;s an experience crafted with passion and
                    precision, leaving a lasting impression every time.
                  </span>
                </p>
              </div>
            </Rise>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 relative">
          <div className="absolute inset-0 opacity-10">
            <Image src="/images/events/2.jpg" alt="Background" fill className="object-cover blur-3xl" />
          </div>
          <div className="container mx-auto relative z-10">
            <Rise>
              <h2 className="text-2xl md:text-4xl font-bold mb-8 md:mb-12 text-center">Event Types</h2>
            </Rise>

            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
              {eventTypes.map((e, i) => (
                <Rise key={i}>
                  <HoverLift>
                    <Card className="bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden hover:border-[#FFD300]/60 hover:shadow-[0_0_20px_rgba(255,211,0,0.3)] transition-all duration-300 h-full">
                      <CardContent className="p-6 text-center">
                        <div className="mx-auto mb-4">{e.icon}</div>
                        <h3 className="text-lg md:text-xl font-bold mb-2">{e.title}</h3>
                        <p className="text-sm md:text-base text-gray-300">{e.desc}</p>
                      </CardContent>
                    </Card>
                  </HoverLift>
                </Rise>
              ))}
            </Stagger>

            <Rise delay={0.2} className="mt-12 text-center">
              <HoverLift>
                <a
                  href="/contact"
                  className="group relative px-6 md:px-8 py-3 md:py-4 border-2 border-[#FFD300] text-[#FFD300] font-bold rounded-sm transition-all hover:bg-[#FFD300] hover:text-black hover:shadow-[0_0_30px_rgba(255,211,0,0.6)] hover:scale-105 inline-block text-sm md:text-base"
                >
                  Host an Event
                </a>
              </HoverLift>
            </Rise>

            <Rise delay={0.3}>
              <div className="mt-12 md:mt-16 bg-white/5 backdrop-blur-sm border border-[#FFD300]/30 rounded-lg p-6 md:p-12">
                <h2 className="text-xl md:text-3xl font-bold mb-6 md:mb-8 text-center text-[#FFD300]">
                  Connect With Us
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-3xl mx-auto">
                  <a
                    href="https://www.instagram.com/amoghband/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 md:gap-3 p-3 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/60 hover:shadow-[0_0_25px_rgba(255,211,0,0.4)]"
                  >
                    <Instagram size={28} className="text-[#FFD300] md:w-8 md:h-8" />
                    <span className="font-medium text-xs md:text-base">Instagram</span>
                  </a>

                  <a
                    href="https://www.facebook.com/amoghband/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 md:gap-3 p-3 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/60 hover:shadow-[0_0_25px_rgba(255,211,0,0.4)]"
                  >
                    <Facebook size={28} className="text-[#FFD300] md:w-8 md:h-8" />
                    <span className="font-medium text-xs md:text-base">Facebook</span>
                  </a>

                  <a
                    href="https://www.youtube.com/@amoghpandey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 md:gap-3 p-3 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/60 hover:shadow-[0_0_25px_rgba(255,211,0,0.4)]"
                  >
                    <Youtube size={28} className="text-[#FFD300] md:w-8 md:h-8" />
                    <span className="font-medium text-xs md:text-base">YouTube</span>
                  </a>

                  <a
                    href="https://maps.app.goo.gl/UdfPfzvPZTGMgiZh8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 md:gap-3 p-3 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/60 hover:shadow-[0_0_25px_rgba(255,211,0,0.4)]"
                  >
                    <MapPin size={28} className="text-[#FFD300] md:w-8 md:h-8" />
                    <span className="font-medium text-xs md:text-base">Location</span>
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
