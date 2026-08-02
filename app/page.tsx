import StudioBackground from "@/components/studio-background"
import Navbar from "@/components/navbar"
import Link from "next/link"
import { ArrowRight, MapPin, Instagram, Facebook, Youtube, Mail } from "lucide-react"
import { Stagger, Rise, HoverLift } from "@/components/anim"
import Image from "next/image"
import ServicesDropdown from "@/components/services-dropdown"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <StudioBackground />
      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 pt-20 md:pt-0">
          <div className="text-center max-w-5xl mx-auto">
            <Rise>
              <div className="flex justify-center mt-5">
                <Image
                  src="/images/vox-logo-neon.png"
                  alt="VOX Studios"
                  width={280}
                  height={280}
                  className="h-32 md:h-48 lg:h-64 xl:h-72 w-auto drop-shadow-[0_0_42px_rgba(255,211,0,0.5)]"
                  priority
                />
              </div>
            </Rise>

            <Rise delay={0.2}>
              <p className="text-lg md:text-2xl lg:text-3xl xl:text-4xl font-light mb-6 md:mb-6 lg:mb-4 tracking-[0.1em] md:tracking-[0.15em] uppercase text-[#F5F5F5]">
                <span>Where Sound </span>
                <span className="text-[#FFD300] font-normal neon-glow">Speaks</span>
              </p>
            </Rise>

            <Rise delay={0.3}>
              <p className="text-sm md:text-base lg:text-lg xl:text-xl text-[#E5E5E5] max-w-3xl mx-auto mb-8 md:mb-10 lg:mb-14 leading-relaxed px-4">
                State-of-the-art recording, mixing, and mastering in an elegant, immersive environment.
              </p>
            </Rise>

            <Rise delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 lg:gap-6 justify-center items-center px-4">
                <ServicesDropdown />

                <Link
                  href="/contact"
                  className="neon-button-outline group px-6 md:px-8 lg:px-10 py-2.5 md:py-3 lg:py-4 font-bold text-sm md:text-base lg:text-lg rounded-sm w-full sm:w-auto"
                >
                  <span className="flex items-center justify-center gap-2">
                    Book Now
                    <ArrowRight size={18} className="md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </div>
            </Rise>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-16 md:py-24 px-4">
          <div className="container mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-12 md:mb-16 text-center neon-glow">What We Do</h2>

            <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  title: "Recording",
                  description: "Pristine capture in acoustically treated rooms.",
                },
                {
                  title: "Mixing & Mastering",
                  description: "Cohesive, release-ready sound for every platform.",
                },
                {
                  title: "Production",
                  description: "From pre-production to final polish with expert guidance.",
                },
              ].map((service, i) => (
                <Rise key={i}>
                  <HoverLift>
                    <div className="service-card bg-black/40 border border-white/10 p-6 md:p-8 hover:bg-black/60 transition-all duration-300 rounded-lg">
                      <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 neon-glow">{service.title}</h3>
                      <p className="mb-4 md:mb-6 text-[#E5E5E5] text-sm md:text-base">{service.description}</p>
                      <Link href="/recording" className="neon-link inline-flex items-center gap-2 text-sm md:text-base">
                        Learn more <ArrowRight size={16} />
                      </Link>
                    </div>
                  </HoverLift>
                </Rise>
              ))}
            </Stagger>
          </div>
        </section>

        {/* Social Media Section */}
        <section className="py-16 md:py-24 px-4 bg-black/30">
          <div className="container mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center neon-glow">Connect With Us</h2>

            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col items-center space-y-8">
                <p className="text-[#E5E5E5] text-center text-base md:text-lg">
                  Follow our social media channels for updates, behind-the-scenes content, and special offers.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 w-full max-w-4xl">
                  <a
                    href="https://www.instagram.com/voxstudios.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/40 hover:shadow-[0_0_20px_rgba(255,211,0,0.4)]"
                  >
                    <Instagram size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">Instagram</span>
                  </a>

                  <a
                    href="https://www.facebook.com/profile.php?id=61586788359522"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/40 hover:shadow-[0_0_20px_rgba(255,211,0,0.4)]"
                  >
                    <Facebook size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">Facebook</span>
                  </a>

                  <a
                    href="https://x.com/VoxStudioIn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/40 hover:shadow-[0_0_20px_rgba(255,211,0,0.4)]"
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
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/40 hover:shadow-[0_0_20px_rgba(255,211,0,0.4)]"
                  >
                    <Youtube size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">YouTube</span>
                  </a>

                  <a
                    href="mailto:voxstudios.in@gmail.com?subject=Inquiry%20from%20VOX%20Studios%20Website&body=Hello%20VOX%20Studios%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/40 hover:shadow-[0_0_20px_rgba(255,211,0,0.4)]"
                  >
                    <Mail size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">Gmail</span>
                  </a>

                  <a
                    href="https://maps.app.goo.gl/R5EE7KpjHPWXcJrk7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-3 p-4 md:p-6 bg-black/30 hover:bg-black/60 rounded-lg transition-all duration-300 border border-white/10 hover:border-[#FFD300]/40 hover:shadow-[0_0_20px_rgba(255,211,0,0.4)]"
                  >
                    <MapPin size={32} className="text-[#FFD300]" />
                    <span className="font-medium text-sm md:text-base">Location</span>
                  </a>
                </div>

                <div className="pt-4 text-center">
                <p className="text-[#E5E5E5] text-sm md:text-base">
                  <strong>Address:</strong> Golden Colony, Birring
                    <br />
                    Jalandhar, Punjab, INDIA
                    <br />
                    <strong>Contact Person:</strong> Amogh Pandey
                    <br />
                    <strong>Phone:</strong> +91 88473 18171 +91 99155 56513
                    <br />
                    <strong>Email:</strong> voxstudios.in@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 md:py-12 border-t border-white/10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              <div>
                <Image
                  src="/images/vox-logo-neon.png"
                  alt="VOX Studios logo"
                  width={100}
                  height={100}
                  className="h-16 md:h-20 w-auto mb-3 md:mb-4"
                />
                <p className="text-[#E5E5E5] text-sm md:text-base">
                  Capturing voices, instruments, and ideas with precision.
                </p>
              </div>

              <div>
                <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 neon-glow">Quick Links</h3>
                <ul className="space-y-2 text-sm md:text-base">
                  <li>
                    <Link href="/about" className="neon-link text-[#F5F5F5] hover:text-[#FFD300]">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/recording" className="neon-link text-[#F5F5F5] hover:text-[#FFD300]">
                      Recording
                    </Link>
                  </li>
                  <li>
                    <Link href="/events" className="neon-link text-[#F5F5F5] hover:text-[#FFD300]">
                      Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/music-school" className="neon-link text-[#F5F5F5] hover:text-[#FFD300]">
                      Music School
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="neon-link text-[#F5F5F5] hover:text-[#FFD300]">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 neon-glow">Contact</h3>
                <ul className="space-y-2 text-[#E5E5E5] text-sm md:text-base">
                  <li>Golden Colony, Birring</li>
                  <li>Jalandhar, Punjab</li>
                  <li>INDIA</li>
                  <li className="pt-2 font-medium">Amogh Pandey</li>
                  <li>+91 88473 18171</li>
                  <li className="break-all">voxstudios.in@gmail.com</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 neon-glow">Hours</h3>
                <ul className="space-y-2 text-[#E5E5E5] text-sm md:text-base">
                  <li>Mon - Fri: 10am - 10pm</li>
                  <li>Saturday: 12pm - 8pm</li>
                  <li>Sunday: By appointment</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
              <p className="text-[#E5E5E5] text-xs md:text-sm text-center md:text-left">
                © {new Date().getFullYear()} VOX Studios. All rights reserved.
              </p>

              <div className="flex space-x-4 md:space-x-6">
                <a
                  href="https://www.instagram.com/voxstudios.in/"
                  className="text-[#F5F5F5] hover:text-[#FFD300] transition-colors"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.948 0-3.204.012-3.584.072-4.949.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.949.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61586788359522"
                  className="text-[#F5F5F5] hover:text-[#FFD300] transition-colors"
                  aria-label="Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                <a
                  href="https://x.com/VoxStudioIn"
                  className="text-[#F5F5F5] hover:text-[#FFD300] transition-colors"
                  aria-label="X"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@TheVoxStudios"
                  className="text-[#F5F5F5] hover:text-[#FFD300] transition-colors"
                  aria-label="YouTube"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                <a
                  href="https://maps.app.goo.gl/R5EE7KpjHPWXcJrk7"
                  className="text-[#F5F5F5] hover:text-[#FFD300] transition-colors"
                  aria-label="Google Maps"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
