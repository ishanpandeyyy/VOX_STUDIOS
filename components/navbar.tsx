"use client"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, MapPin, Mail } from "lucide-react"
import Image from "next/image"

const Navbar = () => {
  const [showNav, setShowNav] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isRotating, setIsRotating] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleIconClick = () => {
    setShowNav(!showNav)
    setIsRotating(true)
    setTimeout(() => setIsRotating(false), 600)
  }

  const closeNav = () => setShowNav(false)

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/about", label: "ABOUT" },
    { href: "/recording", label: "RECORDING" },
    { href: "/events", label: "EVENTS" },
    { href: "/music-school", label: "MUSIC SCHOOL" },
    { href: "/contact", label: "CONTACT" },
  ]

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-black/40 backdrop-blur-md py-2" : "bg-transparent py-3"
        }`}
        style={{ fontFamily: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif" }}
      >
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="flex justify-between items-center">
            {/* Logo - Always on the far left */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center">
                <Image
                  src="/images/vox-logo-neon.png"
                  alt="VOX Studios"
                  width={scrolled ? 45 : 55}
                  height={scrolled ? 45 : 55}
                  className="object-contain transition-all duration-300 w-11 sm:w-12 md:w-14"
                  priority
                />
              </Link>
            </div>

            {/* Right side buttons - Always on the far right */}
            <div className="flex items-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 flex-shrink-0">
              <button onClick={handleIconClick} className="relative group transition-all duration-300 flex flex-col gap-1.5 justify-center w-8 h-8 md:w-9 md:h-9">
                <span className={`block h-0.5 w-6 md:w-7 bg-white opacity-80 group-hover:opacity-100 transition-all ${isRotating ? "rotate-45 translate-y-2" : "rotate-0"}`} style={{ transitionDuration: "0.6s" }}></span>
                <span className={`block h-0.5 w-6 md:w-7 bg-white opacity-80 group-hover:opacity-100 transition-all ${isRotating ? "opacity-0" : "opacity-100"}`} style={{ transitionDuration: "0.6s" }}></span>
                <span className={`block h-0.5 w-6 md:w-7 bg-white opacity-80 group-hover:opacity-100 transition-all ${isRotating ? "-rotate-45 -translate-y-2" : "rotate-0"}`} style={{ transitionDuration: "0.6s" }}></span>
              </button>

              {/* Book Now Button */}
              <Link
                href="/contact"
                className="px-3 sm:px-4 md:px-5 lg:px-6 py-1.5 sm:py-2 md:py-2.5 text-xs sm:text-xs md:text-sm rounded-sm transition-all duration-300 bg-transparent text-white border-2 border-white hover:bg-[#FFD300] hover:text-black hover:border-[#FFD300] hover:shadow-[0_0_20px_rgba(255,211,0,0.5)] font-bold tracking-[0.1em] whitespace-nowrap"
              >
                BOOK NOW
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {showNav && (
        <>
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[60]" onClick={closeNav} />

          <div
            className="fixed top-16 md:top-24 left-0 right-0 z-[70] bg-transparent backdrop-blur-lg py-8 md:py-12"
            style={{ fontFamily: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="container mx-auto px-4 md:px-6 relative">
              <button
                onClick={closeNav}
                className="absolute left-4 md:left-6 top-0 flex items-center gap-2 text-white hover:text-[#FFD300] transition-colors text-sm md:text-base"
              >
                <ArrowLeft size={20} className="md:w-6 md:h-6" />
                <span className="font-bold tracking-[0.1em]">BACK</span>
              </button>

              <div className="flex flex-col items-center justify-center space-y-4 md:space-y-6 mb-8 md:mb-12">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeNav}
                    className="text-xl md:text-2xl lg:text-3xl font-bold text-white hover:text-[#FFD300] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="flex justify-center space-x-6 md:space-x-8 pt-6 md:pt-8 border-t border-white/10">
                <a
                  href="https://www.instagram.com/voxstudios.in/"
                  className="text-white hover:text-[#FFD300] transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,211,0,0.6)]"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.281-.073-1.689-.073-4.948 0-3.204.013-3.663.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href="#"
                  className="text-white hover:text-[#FFD300] transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,211,0,0.6)]"
                  aria-label="Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                <a
                  href="https://x.com/VoxStudioIn"
                  className="text-white hover:text-[#FFD300] transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,211,0,0.6)]"
                  aria-label="X"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@TheVoxStudios"
                  className="text-white hover:text-[#FFD300] transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,211,0,0.6)]"
                  aria-label="YouTube"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                <a
                  href="mailto:voxstudios.in@gmail.com"
                  className="text-white hover:text-[#FFD300] transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,211,0,0.6)]"
                  aria-label="Gmail"
                >
                  <Mail className="w-6 h-6 md:w-7 md:h-7" />
                </a>

                <a
                  href="https://maps.app.goo.gl/R5EE7KpjHPWXcJrk7"
                  className="text-white hover:text-[#FFD300] transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,211,0,0.6)]"
                  aria-label="Google Maps"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="w-6 h-6 md:w-7 md:h-7" />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Navbar
