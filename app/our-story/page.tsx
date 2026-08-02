import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function OurStoryPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <Link href="/#about">
            <Button variant="ghost" className="flex items-center gap-2 hover:bg-gray-800">
              <ArrowLeft className="h-5 w-5" />
              Back to Home
            </Button>
          </Link>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center">Our Story</h1>

        <div className="max-w-4xl mx-auto space-y-12">
          <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="/placeholder.svg?height=800&width=1600"
              alt="MELOVOX Studio"
              fill
              className="object-contain md:object-cover"
              sizes="100vw"
            />
          </div>

          <h2 className="text-3xl font-semibold text-purple-400">The MELOVOX Journey</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                VOX STUDIOS was founded in 2015 by a collective of music producers, sound engineers, and musicians who
                shared a vision: to create a recording space where technical excellence meets creative inspiration.
              </p>
              <p className="text-gray-300 leading-relaxed">
                What began as a small project studio in a converted warehouse has grown into one of the city's premier
                recording facilities. Our journey has been defined by a relentless pursuit of sonic perfection and a
                deep respect for the creative process.
              </p>
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=600&width=600"
                alt="MELOVOX Studio Early Days"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1 relative h-[300px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=600&width=600"
                alt="MELOVOX Recording Session"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <p className="text-gray-300 leading-relaxed">
                Over the years, we've had the privilege of working with artists across all genres, from emerging local
                talents to established international acts. Each project has contributed to our story and helped shape
                our approach to recording and production.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our studio has been meticulously designed to balance technical precision with creative comfort. We've
                invested in world-class equipment while maintaining the warm, inviting atmosphere that artists need to
                perform at their best.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-purple-400">Our Philosophy</h2>
            <p className="text-gray-300 leading-relaxed">
              At VOX STUDIOS, we believe that great recordings come from a combination of technical excellence and creative
              comfort. Our approach is centered around creating an environment where artists can fully express
              themselves while benefiting from our technical expertise and premium equipment.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We understand that each project is unique, and we tailor our services to meet the specific needs of each
              client. Whether you're recording a solo EP or a full band album, our team is committed to helping you
              achieve your vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-[200px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="MELOVOX Studio Room"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="relative h-[200px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="MELOVOX Control Room"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="relative h-[200px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="MELOVOX Equipment"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-purple-400">Looking Forward</h2>
            <p className="text-gray-300 leading-relaxed">
              Today, VOX STUDIOS stands as a testament to our founding vision. We remain committed to providing exceptional
              recording experiences and helping artists bring their musical visions to life. As we look to the future,
              we continue to invest in new technologies and techniques while honoring the timeless principles of great
              recording.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We invite you to become part of our story. Whether you're an established artist or just beginning your
              musical journey, VOX STUDIOS is here to help you capture your sound and share it with the world.
            </p>
          </div>

          <div className="flex justify-center pt-8">
            <Link href="/#contact">
              <Button className="bg-purple-700 hover:bg-purple-600 px-8 py-6 text-lg">Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
