"use client"

import Navbar from "@/components/navbar"
import Image from "next/image"
import { Stagger, Rise } from "@/components/anim"
import Link from "next/link"
import { ArrowRight, MapPin, Instagram, Facebook, Youtube, Mail } from "lucide-react"
import { useEffect } from "react"

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="relative min-h-screen">
      {/* Blurred Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        <div className="absolute inset-0 backdrop-blur-3xl bg-black/70" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-4">
          <div className="container mx-auto max-w-6xl">
            {/* Header */}
            <Rise>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 text-center text-[#FFD300]">
                About Vox Studios
              </h1>
              <div className="mb-12 md:mb-16 max-w-4xl mx-auto">
                <p className="text-base md:text-lg text-[#F5F5F5] leading-relaxed text-center">
                  Vox Studios is a space where passion meets perfection and every sound tells a story. Known for its
                  world-class sound engineering and creative energy, Vox Studios is dedicated to transforming musical
                  ideas into timeless art. The studio brings together the warmth of Indian music and the precision of
                  modern sound production, offering a professional environment for artists, filmmakers, and creators to
                  explore their full potential. Every project that begins here carries the signature of authenticity,
                  innovation, and emotional depth that defines Vox Studios.
                </p>
              </div>
            </Rise>

            {/* Section 1: Rakesh Pandey - Image Left, Content Right */}
            <Stagger>
              <Rise>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-24">
                  <div className="relative h-[350px] md:h-[450px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src="/images/rakesh-pandey-new.jpg"
                      alt="Mr. Rakesh Pandey"
                      fill
                      className="object-contain md:object-cover object-center hover:scale-105 transition-all duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={100}
                      priority
                    />
                  </div>
                  <div className="space-y-4 md:space-y-6">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#FFD300]">
                      Mr. Rakesh Pandey - Founder
                    </h2>
                    <p className="text-base md:text-lg text-[#F5F5F5] leading-relaxed">
                      The legacy of Vox Studios begins with its visionary founder, Mr. Rakesh Pandey, a highly respected
                      name in Indian music. With decades of experience and an unmatched command over melody, he has
                      shared the stage with legends such as Padma Vibhushan and Grammy Award-winning Ustad Zakir Hussain,
                      Padma Shri Awardee | National Film Award Winner | Legendary Playback Singer Mohammed Rafi, National
                      Award Winner | Grammy Award Winner | Academy Award (Oscar)- Winning Singer Sukhwinder Singh,
                      and Mohammed Aziz Ji, among many others. His deep understanding of rhythm and artistry continues
                      to inspire generations of musicians and remains the heartbeat of Vox Studios.
                    </p>
                  </div>
                </div>
              </Rise>

              {/* Section 2: Bhanu D - Content Left, Image Right */}
              <Rise>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-24">
                  <div className="space-y-4 md:space-y-6 order-2 md:order-1">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#FFD300]">Bhanu Dhand - Founder</h2>
                    <p className="text-base md:text-lg text-[#F5F5F5] leading-relaxed">
                      Adding another layer of brilliance is Mr. Bhanu Dhand, founder of Vox Studios — a multi-talented
                      creative mind who has mastered several dimensions of the art world. As a producer, director, film
                      writer, singer, lyricist, composer, editor, and mix master, Bhanu Dhand has brought countless
                      ideas to life with cinematic storytelling and musical genius. His versatility and vision have
                      shaped Vox Studios into a powerhouse of creativity, blending emotion and innovation in every frame
                      and frequency.
                    </p>
                  </div>
                  <div className="relative h-[350px] md:h-[450px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl order-1 md:order-2">
                    <Image
                      src="/images/bhanu-d-new.jpg"
                      alt="Bhanu Dhand"
                      fill
                      className="object-contain md:object-cover object-center hover:scale-105 transition-all duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={100}
                    />
                  </div>
                </div>
              </Rise>

              {/* Section 3: Amogh Pandey - Image Left, Content Right */}
              <Rise>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-24">
                  <div className="relative h-[350px] md:h-[450px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
                    <Image
                      src="/images/amogh-pandey.jpg"
                      alt="Amogh Pandey"
                      fill
                      className="object-contain md:object-cover object-center hover:scale-105 transition-all duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={100}
                    />
                  </div>
                  <div className="space-y-4 md:space-y-6">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#FFD300]">Amogh Pandey - CEO</h2>
                    <p className="text-base md:text-lg text-[#F5F5F5] leading-relaxed">
                      Leading Vox Studios into the future is Mr. Amogh Pandey, the CEO and a national music awardee,
                      known for his exceptional skill as a multi-instrumentalist who plays over 25 instruments. With
                      more than 16 years of musical experience, Amogh combines deep-rooted classical knowledge with a
                      modern production approach, creating sounds that transcend genres and borders. His leadership
                      ensures that Vox Studios remains a name synonymous with excellence, originality, and
                      global-standard sound.
                    </p>
                  </div>
                </div>
              </Rise>
            </Stagger>

            <Rise delay={0.4}>
              <div className="bg-white/5 backdrop-blur-sm border border-[#FFD300]/30 rounded-lg p-8 md:p-12 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-[#FFD300]">Connect With Us</h2>

                {/* Social Media Icons */}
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

                {/* Contact Info */}
                <div className="text-center mt-8">
                  <p className="text-[#E5E5E5] text-sm md:text-base">
                    <strong>Address:</strong> Golden Colony, Birring
                    <br />
                    Jalandhar, Punjab, INDIA
                    <br />
                    <strong>Contact Person:</strong> Amogh Pandey
                    <br />
                    <strong>Phone:</strong> +91 88473 18171
                    <br />
                    <strong>Email:</strong> voxstudios.in@gmail.com
                  </p>
                </div>
              </div>
            </Rise>

            {/* Bottom Section - Centered */}
            <Rise delay={0.5}>
              <div className="bg-white/5 backdrop-blur-sm border border-[#FFD300]/30 rounded-lg p-8 md:p-12 text-center mb-12">
                <p className="text-lg md:text-xl text-[#F5F5F5] leading-relaxed mb-6">
                  Situated in Jalandhar, Punjab, India, Vox Studios continues to be a creative home for artists and
                  dreamers alike — a place where sound is not just heard, but truly felt.
                </p>
                <p className="text-xl md:text-2xl lg:text-3xl font-bold text-[#FFD300] mt-8">
                  ✨ At Vox Studios, we don't just record music—we craft experiences that resonate with the world.
                </p>
              </div>

              <div className="text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-[#FFD300] border-2 border-[#FFD300] rounded-sm hover:bg-[#FFD300] hover:text-black transition-all font-bold tracking-wide"
                >
                  Contact Us <ArrowRight size={18} />
                </Link>
              </div>
            </Rise>
          </div>
        </section>
      </div>
    </main>
  )
}
