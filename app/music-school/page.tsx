"use client"

import StudioBackground from "@/components/studio-background"
import Navbar from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Music, Users, Award, BookOpen, Mic2, Guitar, Instagram, Facebook, Youtube, MapPin, Mail } from "lucide-react"
import { Stagger, Rise, HoverLift } from "@/components/anim"
import Link from "next/link"
import { useEffect } from "react"

export default function MusicSchoolPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const courses = [
    {
      icon: <Mic2 className="h-10 w-10 text-[#FFD300]" />,
      title: "Vocal Training",
      desc: "Classical & contemporary vocal techniques, breath control, and performance skills.",
    },
    {
      icon: <Guitar className="h-10 w-10 text-[#FFD300]" />,
      title: "Instrumental Classes",
      desc: "Learn guitar, piano, drums, tabla, and 25+ other instruments from expert musicians.",
    },
    {
      icon: <Music className="h-10 w-10 text-[#FFD300]" />,
      title: "Music Production",
      desc: "Recording, mixing, mastering, and sound engineering in a professional studio environment.",
    },
    {
      icon: <BookOpen className="h-10 w-10 text-[#FFD300]" />,
      title: "Music Theory",
      desc: "Comprehensive understanding of notation, harmony, rhythm, and composition.",
    },
    {
      icon: <Users className="h-10 w-10 text-[#FFD300]" />,
      title: "Group Sessions",
      desc: "Band practice, ensemble training, and collaborative music-making experiences.",
    },
    {
      icon: <Award className="h-10 w-10 text-[#FFD300]" />,
      title: "Certification Programs",
      desc: "Structured courses with industry-recognized certification upon completion.",
    },
  ]

  return (
    <main className="relative min-h-screen">
      <StudioBackground />
      <div className="relative z-10">
        <Navbar />

        <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-4">
          <div className="container mx-auto max-w-7xl">
            <Rise>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-center neon-glow">
                Vox Music School
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-[#F5F5F5] text-center max-w-4xl mx-auto mb-12 md:mb-16 leading-relaxed">
                Learn from award-winning musicians and industry professionals. Whether you're a beginner or looking to
                refine your craft, Vox Music School offers comprehensive training across vocals, instruments, and music
                production.
              </p>
            </Rise>

            {/* Courses Grid */}
            <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
              {courses.map((course, i) => (
                <Rise key={i}>
                  <HoverLift>
                    <Card className="bg-black/40 border border-white/10 hover:border-[#FFD300]/40 transition-all h-full">
                      <CardContent className="p-6 md:p-8 text-center">
                        <div className="mx-auto mb-4 flex justify-center">{course.icon}</div>
                        <h2 className="text-lg md:text-xl font-bold mb-3 text-[#FFD300]">{course.title}</h2>
                        <p className="text-[#E5E5E5] text-sm md:text-base leading-relaxed">{course.desc}</p>
                      </CardContent>
                    </Card>
                  </HoverLift>
                </Rise>
              ))}
            </Stagger>

            {/* Why Choose Us */}
            <Rise delay={0.2}>
              <div className="bg-white/5 backdrop-blur-sm border border-[#FFD300]/30 rounded-lg p-8 md:p-12 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-[#FFD300]">
                  Why Choose Vox Music School?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  <div className="flex gap-4">
                    <div className="text-[#FFD300] text-2xl">✓</div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Expert Faculty</h3>
                      <p className="text-[#E5E5E5]">
                        Learn from national award winners and industry veterans with decades of experience
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-[#FFD300] text-2xl">✓</div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Professional Setup</h3>
                      <p className="text-[#E5E5E5]">
                        Train in world-class recording studios with state-of-the-art equipment
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-[#FFD300] text-2xl">✓</div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Flexible Timings</h3>
                      <p className="text-[#E5E5E5]">One-on-one and group sessions available at convenient schedules</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-[#FFD300] text-2xl">✓</div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Performance Opportunities</h3>
                      <p className="text-[#E5E5E5]">Regular recitals, concerts, and recording opportunities</p>
                    </div>
                  </div>
                </div>
              </div>
            </Rise>

            {/* Connect With Us */}
            <Rise delay={0.4}>
              <div className="bg-white/5 backdrop-blur-sm border border-[#FFD300]/30 rounded-lg p-8 md:p-12 mb-12">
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

            {/* CTA */}
            <Rise delay={0.5}>
              <div className="text-center">
                <p className="text-lg md:text-xl text-[#F5F5F5] mb-6">Ready to start your musical journey?</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-[#FFD300] border-2 border-[#FFD300] rounded-sm hover:bg-[#FFD300] hover:text-black transition-all font-bold tracking-wide text-lg"
                >
                  Enroll Now
                </Link>
              </div>
            </Rise>
          </div>
        </section>
      </div>
    </main>
  )
}
