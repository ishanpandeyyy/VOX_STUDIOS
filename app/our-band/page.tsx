import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Mail } from "lucide-react"

export default function OurBandPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <Link href="/#events">
            <Button variant="ghost" className="flex items-center gap-2 hover:bg-gray-800">
              <ArrowLeft className="h-5 w-5" />
              Back to Home
            </Button>
          </Link>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center">Our Band</h1>

        <div className="max-w-4xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Band performing"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Band in studio"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          <h2 className="text-3xl font-semibold text-purple-400">About Our House Band</h2>

          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              The MELOVOX House Band is a collective of professional session musicians who are available to support your
              recording projects. With decades of combined experience across multiple genres, our musicians can add the
              perfect touch to your tracks.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Our band members have worked with artists across the spectrum, from indie to mainstream, and bring
              versatility and expertise to every session. Whether you need a full band arrangement or just a specific
              instrument, our musicians are ready to collaborate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-[250px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=500&width=500"
                alt="Drummer"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4">
                <h3 className="font-semibold">Alex Thompson</h3>
                <p className="text-sm text-gray-300">Drums & Percussion</p>
              </div>
            </div>
            <div className="relative h-[250px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=500&width=500"
                alt="Bassist"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4">
                <h3 className="font-semibold">Sarah Johnson</h3>
                <p className="text-sm text-gray-300">Bass Guitar</p>
              </div>
            </div>
            <div className="relative h-[250px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=500&width=500"
                alt="Guitarist"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4">
                <h3 className="font-semibold">Michael Rodriguez</h3>
                <p className="text-sm text-gray-300">Lead Guitar</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-[250px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=500&width=500"
                alt="Keyboardist"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4">
                <h3 className="font-semibold">Emily Chen</h3>
                <p className="text-sm text-gray-300">Keys & Synths</p>
              </div>
            </div>
            <div className="relative h-[250px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=500&width=500"
                alt="Vocalist"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4">
                <h3 className="font-semibold">James Wilson</h3>
                <p className="text-sm text-gray-300">Vocals</p>
              </div>
            </div>
            <div className="relative h-[250px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=500&width=500"
                alt="Producer"
                fill
                className="object-contain md:object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4">
                <h3 className="font-semibold">Olivia Martinez</h3>
                <p className="text-sm text-gray-300">Producer & Arranger</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-purple-400">Our Expertise</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Rhythm Section</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>• Drums & Percussion</li>
                  <li>• Bass Guitar</li>
                  <li>• Rhythm Guitar</li>
                  <li>• Keyboards</li>
                </ul>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Lead Instruments</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>• Lead Guitar</li>
                  <li>• Piano</li>
                  <li>• Synthesizers</li>
                  <li>• Solo Instruments</li>
                </ul>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Additional Musicians</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>• String Section</li>
                  <li>• Brass Section</li>
                  <li>• Background Vocals</li>
                  <li>• Specialty Instruments</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-purple-400">Working With Our Band</h2>
            <p className="text-gray-300 leading-relaxed">
              Our house band can be booked as individual musicians or as a complete ensemble, depending on your project
              needs. We offer flexible scheduling and competitive rates, making it easy to enhance your recordings with
              professional musicians.
            </p>
            <p className="text-gray-300 leading-relaxed">
              All band members are experienced studio musicians who understand the importance of serving the song and
              working efficiently in a recording environment. They can work from charts, by ear, or collaborate on
              arrangements to suit your vision.
            </p>
          </div>

          <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="/placeholder.svg?height=800&width=1600"
              alt="Full band recording session"
              fill
              className="object-contain md:object-cover"
              sizes="100vw"
            />
          </div>

          <div className="flex justify-center pt-8">
            <Link href="/#contact">
              <Button className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 px-8 py-6 text-lg">
                <Mail className="h-5 w-5" />
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
