"use client"

import type React from "react"
import { useState, useEffect } from "react"
import StudioBackground from "@/components/studio-background"
import Navbar from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Youtube } from "lucide-react"
import { Rise, Stagger } from "@/components/anim"

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("https://formsubmit.co/ajax/thevoxstudioss@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _template: "table",
        }),
      })

      if (response.ok) {
        alert("Thank you! Your message has been sent successfully. We will get back to you soon.")
        setFormData({ name: "", email: "", subject: "", message: "" })
      } else {
        alert("Something went wrong. Please try again.")
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Failed to send message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="relative min-h-screen">
      <StudioBackground />
      <div className="relative z-10">
        <Navbar />

        <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-4">
          <div className="container mx-auto">
            <Rise>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 text-center">Contact Us</h1>
            </Rise>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
              <div>
                <Stagger>
                  <Rise>
                    <h2 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6">Get In Touch</h2>
                    <p className="mb-6 md:mb-8 text-sm md:text-base">
                      Whether you're ready to book a recording session, attend an event, or just want to explore our
                      space, our team is here to help.
                    </p>
                  </Rise>

                  <Rise>
                    <div className="space-y-4 md:space-y-6 text-gray-300 text-sm md:text-base">
                      <div className="flex items-start">
                        <MapPin className="h-5 w-5 md:h-6 md:w-6 text-gray-400 mr-3 md:mr-4 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-semibold mb-1">Address</h3>
                          <p>
                            Golden Colony, Birring
                            <br />
                            Jalandhar, Punjab
                            <br />
                            INDIA
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Mail className="h-5 w-5 md:h-6 md:w-6 text-gray-400 mr-3 md:mr-4 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-semibold mb-1">Email</h3>
                          <p className="break-all">voxstudios.in@gmail.com</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Phone className="h-5 w-5 md:h-6 md:w-6 text-gray-400 mr-3 md:mr-4 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-semibold mb-1">Phone</h3>
                          <p>+91 88473 18171</p>
                          <p className="text-sm text-gray-400 mt-1">Amogh Pandey</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Clock className="h-5 w-5 md:h-6 md:w-6 text-gray-400 mr-3 md:mr-4 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-semibold mb-1">Studio Hours</h3>
                          <p>
                            Mon - Fri: 10am - 10pm
                            <br />
                            Sat: 12pm - 8pm
                            <br />
                            Sun: By appointment
                          </p>
                        </div>
                      </div>
                    </div>
                  </Rise>
                </Stagger>
              </div>

              <div className="bg-white/5 p-6 md:p-8 rounded-lg border border-white/10">
                <form onSubmit={handleSubmit}>
                  <Stagger className="space-y-4 md:space-y-6">
                    <Rise>
                      <div>
                        <label htmlFor="name" className="block mb-2 text-sm font-medium">
                          Your Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="bg-black/50 border-white/20 placeholder-gray-500"
                        />
                      </div>
                    </Rise>

                    <Rise>
                      <div>
                        <label htmlFor="email" className="block mb-2 text-sm font-medium">
                          Your Email *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="bg-black/50 border-white/20 placeholder-gray-500"
                        />
                      </div>
                    </Rise>

                    <Rise>
                      <div>
                        <label htmlFor="subject" className="block mb-2 text-sm font-medium">
                          Subject *
                        </label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="How can we help you?"
                          required
                          className="bg-black/50 border-white/20 placeholder-gray-500"
                        />
                      </div>
                    </Rise>

                    <Rise>
                      <div>
                        <label htmlFor="message" className="block mb-2 text-sm font-medium">
                          Message *
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project..."
                          rows={5}
                          required
                          className="bg-black/50 border-white/20 placeholder-gray-500"
                        />
                      </div>
                    </Rise>

                    <Rise>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-white/10 hover:bg-white/15 border border-white/15 disabled:opacity-50"
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </Rise>
                  </Stagger>
                </form>
              </div>
            </div>

            <Rise delay={0.3}>
              <div className="mt-16 bg-white/5 backdrop-blur-sm border border-[#FFD300]/30 rounded-lg p-8 md:p-12 max-w-5xl mx-auto">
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
                    href="https://www.facebook.com/voxstudios.in/"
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
