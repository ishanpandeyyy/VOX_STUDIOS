"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, MapPin } from "lucide-react"

const events = [
  {
    id: 1,
    title: "Live Recording Session",
    date: "June 15, 2025",
    time: "7:00 PM",
    location: "MELOVOX Main Studio",
    description:
      "Join us for a live recording session featuring local indie band The Resonators. Watch the magic happen in real-time as we capture their new EP.",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: 2,
    title: "Mixing Workshop",
    date: "July 8, 2025",
    time: "2:00 PM",
    location: "MELOVOX Control Room",
    description:
      "Learn professional mixing techniques from our senior engineers. This hands-on workshop will cover EQ, compression, spatial effects, and more.",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: 3,
    title: "Producer Showcase",
    date: "August 22, 2025",
    time: "6:30 PM",
    location: "MELOVOX Lounge",
    description:
      "An evening showcasing the work of our in-house producers. Listen to their latest projects and network with industry professionals.",
    image: "/placeholder.svg?height=400&width=600",
  },
]

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState(events[0])

  return (
    <section id="events" className="py-24 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Upcoming Events</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            {events.map((event) => (
              <Card
                key={event.id}
                className={`cursor-pointer transition-all duration-300 ${selectedEvent.id === event.id ? "bg-purple-900/50 border-purple-500" : "bg-gray-800 border-gray-700 hover:bg-gray-700"}`}
                onClick={() => setSelectedEvent(event)}
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <div className="flex items-center text-gray-400 mb-1">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{event.time}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-2">
            <Card className="bg-gray-800 border-gray-700 overflow-hidden">
              <div className="relative h-64 w-full">
                <Image
                  src={selectedEvent.image || "/placeholder.svg"}
                  alt={selectedEvent.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">{selectedEvent.title}</h3>

                <div className="flex flex-col sm:flex-row sm:items-center mb-6 space-y-2 sm:space-y-0 sm:space-x-6">
                  <div className="flex items-center text-gray-300">
                    <Calendar className="h-5 w-5 mr-2 text-purple-400" />
                    <span>{selectedEvent.date}</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Clock className="h-5 w-5 mr-2 text-purple-400" />
                    <span>{selectedEvent.time}</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <MapPin className="h-5 w-5 mr-2 text-purple-400" />
                    <span>{selectedEvent.location}</span>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">{selectedEvent.description}</p>

                <div className="flex space-x-4">
                  <Button className="bg-purple-700 hover:bg-purple-600">Register Now</Button>
                  <Button variant="outline" className="border-purple-700 text-purple-400 hover:bg-purple-900/20">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Events
