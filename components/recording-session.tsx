import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, Music, Headphones, Users } from "lucide-react"

const RecordingSession = () => {
  return (
    <section id="recording" className="py-24 px-4 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Recording Sessions</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 grid grid-cols-2 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Mic size={40} className="text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Vocal Recording</h3>
                <p className="text-gray-400">Professional vocal capture with premium microphones</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Music size={40} className="text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Instrument Tracking</h3>
                <p className="text-gray-400">Pristine instrument recording with expert mic placement</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Headphones size={40} className="text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Mixing & Mastering</h3>
                <p className="text-gray-400">Professional sound polishing for release-ready tracks</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Users size={40} className="text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Full Band Sessions</h3>
                <p className="text-gray-400">Spacious live room for complete band recordings</p>
              </CardContent>
            </Card>
          </div>

          <div className="order-1 md:order-2 space-y-6">
            <h3 className="text-2xl font-semibold text-purple-400">Capture Your Sound</h3>
            <p className="text-gray-300 leading-relaxed">
              At MELOVOX, we offer comprehensive recording services tailored to your project's needs. Our acoustically
              treated rooms and signal chain have been meticulously designed to capture the purest sound possible.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Whether you're recording vocals, instruments, or a full band, our experienced engineers will guide you
              through the process, ensuring your vision is realized with the highest quality standards.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We pride ourselves on creating a comfortable, creative environment where artists can perform at their
              best. From pre-production planning to final delivery, we're with you every step of the way.
            </p>
            <div className="pt-4">
              <Link href="/book-session">
                <Button className="bg-purple-700 hover:bg-purple-600">Book a Session</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RecordingSession
