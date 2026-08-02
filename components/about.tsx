import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const About = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">About MELOVOX</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-purple-400">Where Melody Speaks</h3>
            <p className="text-gray-300 leading-relaxed">
              MELOVOX is a state-of-the-art recording studio dedicated to bringing your musical vision to life. Founded
              by industry professionals with decades of experience, we combine technical expertise with a deep passion
              for music.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Our studio offers a unique blend of vintage warmth and modern precision, creating the perfect environment
              for artists to express themselves. From intimate solo recordings to full band productions, MELOVOX
              provides the space, equipment, and expertise to elevate your sound.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We believe that great music comes from collaboration, comfort, and creativity. That's why we've designed
              our space to be both technically superior and artistically inspiring.
            </p>
            <div className="pt-4">
              <Link href="/our-story">
                <Button className="bg-purple-700 hover:bg-purple-600">Our Story</Button>
              </Link>
            </div>
          </div>

          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
            <Image src="/placeholder.svg?height=800&width=600" alt="MELOVOX Studio" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
