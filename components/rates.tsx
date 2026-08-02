"use client"

import { Button } from "@/components/ui/button"

const Rates = () => {
  return (
    <section id="rates" className="py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold mb-8 text-center">Studio Rates</h2>

        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8 mb-12">
          <p className="text-gray-300 text-lg mb-6">
            MELOVOX is one of the oldest independent recording studios in the region, and we are open to everyone that
            needs a reliable, well-maintained professional recording environment!
          </p>

          <p className="text-gray-300 mb-6">
            We've worked with award-winning independent producers needing a space to dry hire, and emerging artists &
            independent labels seeking a recording space and team to work and create with.
          </p>

          <p className="text-gray-300 mb-6">
            Whatever the project we offer flexibility, and can help with budgeting, including discounts for multiple
            dates and payment plans to help spread the cost.
          </p>

          <h3 className="text-xl font-semibold text-purple-400 mb-4">Studio Hire Rack Rates (without Engineer)</h3>

          <ul className="space-y-2 mb-6">
            <li className="flex justify-between items-center border-b border-gray-700 pb-2">
              <span>Studio 10 hour Day Rate:</span>
              <span className="font-semibold">$590.00 inclusive of GST</span>
            </li>
            <li className="flex justify-between items-center border-b border-gray-700 pb-2">
              <span>Studio 5 hour Half Day Rate:</span>
              <span className="font-semibold">$350.00 inclusive of GST</span>
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-purple-400 mb-4">What the Rates Include</h3>

          <p className="text-gray-300 mb-6">
            Everything in the studio – including one of the region's largest collections of microphones and analog
            outboard equipment, a Grand Piano, Drum Kits, Snares, Cymbals, Percussion, Guitars, Keyboards, Synths, and
            all other instruments/amps at no extra cost, with zero hidden charges! You can either dry hire the studio or
            we can suggest several freelancer engineers for your project.
          </p>

          <h3 className="text-xl font-semibold text-purple-400 mb-4">"Hire Now, Pay Later" with AfterPay!</h3>

          <p className="text-gray-300 mb-6">
            We are happy to offer AfterPay payments through Square for all full-day and half-day studio dry hire fees.
            Contact us to discuss our 'buy now, pay later' options!
          </p>

          <h3 className="text-xl font-semibold text-purple-400 mb-4">Associated Producer Engineers</h3>

          <p className="text-gray-300 mb-6">
            We have a number of extremely-talented associated Producers & Engineers that we can suggest for your
            project. Prices vary between $25 to $60 per hour, depending on experience, credits and awards.
          </p>

          <h3 className="text-xl font-semibold text-purple-400 mb-4">
            For those 'Independent Freelance Producer Engineers'
          </h3>

          <p className="text-gray-300 mb-6">
            We understand this competitive industry of ours, so it's safe to say we offer exceptional industry rates to
            Independent Freelance Producer/Engineers looking for a reliable space with great acoustics and some very,
            very, very good equipment! Contact us to discuss your next project, and how we can help.
          </p>

          <h3 className="text-xl font-semibold text-purple-400 mb-4">Let's Have a Chat</h3>

          <p className="text-gray-300 mb-8">
            For shorter or longer sessions, including multiple days and prices, or if you just want to come down for a
            coffee and studio tour, please give us a call on (555) 123-4567, or email us at music@melovox.com
          </p>

          <div className="flex justify-center">
            <Button
              className="bg-purple-700 hover:bg-purple-600 px-8 py-6 text-lg"
              onClick={() => (window.location.href = "#contact")}
            >
              Discuss Rates
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Rates
