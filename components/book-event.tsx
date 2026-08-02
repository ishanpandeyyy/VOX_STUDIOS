import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users } from "lucide-react"

const BookEvent = () => {
  const eventTypes = [
    {
      id: 1,
      title: "Recording Session",
      description:
        "Book our studio for your next recording project. Our professional engineers and state-of-the-art equipment will help you achieve the perfect sound.",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: 2,
      title: "Live Performance",
      description:
        "Host a live performance or listening party in our acoustically treated space. Perfect for intimate shows and special events.",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: 3,
      title: "Music Video Production",
      description:
        "Use our studio as the backdrop for your next music video. Our space offers versatile lighting and multiple set options.",
      image: "/placeholder.svg?height=400&width=600",
    },
  ]

  return (
    <section id="events" className="py-24 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Book an Event</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {eventTypes.map((event) => (
            <Card key={event.id} className="bg-gray-800 border-gray-700 overflow-hidden">
              <div className="relative h-48 w-full">
                <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                <p className="text-gray-300 mb-6">{event.description}</p>
                <Button className="w-full bg-purple-700 hover:bg-purple-600">Book Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-gray-800/50 border border-gray-700 rounded-lg p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center space-x-4">
              <div className="bg-purple-700/20 p-3 rounded-full">
                <Users className="h-8 w-8 text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Need Session Musicians?</h3>
                <p className="text-gray-300">Our house band is available to support your recording project</p>
              </div>
            </div>
            <Link href="/our-band">
              <Button className="bg-purple-700 hover:bg-purple-600 whitespace-nowrap">View Our Band</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookEvent
