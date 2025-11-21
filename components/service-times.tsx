"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Calendar } from "lucide-react"

export default function ServiceTimes() {
  const [nextService, setNextService] = useState("")

  useEffect(() => {
    // Calculate next service time
    const now = new Date()
    const sunday = new Date()
    sunday.setDate(now.getDate() + ((7 - now.getDay()) % 7))
    sunday.setHours(11, 0, 0, 0)

    if (now.getDay() === 0 && now.getHours() < 11) {
      sunday.setDate(now.getDate())
    }

    setNextService(
      sunday.toLocaleDateString("en-GB", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    )
  }, [])

  return (
    <section id="when-we-gather" className="py-24 bg-[#FAFAF9]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Schedule */}
          <div>
            <h2 className="font-display text-4xl font-normal text-[#1A1A1A] mb-8">Weekly Schedule</h2>
            <div className="space-y-6">
              {/* Sunday */}
              <div className="group bg-white rounded-2xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-medium text-[#1A1A1A]">Sunday Celebration</h3>
                  <span className="text-[#E76F51] font-medium bg-[#E76F51]/10 px-3 py-1 rounded-full text-sm">11:00 AM</span>
                </div>
                <p className="text-[#6B7280]">Worship, Teaching & Fellowship</p>
              </div>

              {/* Tuesday */}
              <div className="group bg-white rounded-2xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-medium text-[#1A1A1A]">Tuesday Bible Study</h3>
                  <span className="text-[#F4A261] font-medium bg-[#F4A261]/10 px-3 py-1 rounded-full text-sm">7:30 PM</span>
                </div>
                <p className="text-[#6B7280]">Interactive Study & Discussion</p>
              </div>

              {/* Friday */}
              <div className="group bg-white rounded-2xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-medium text-[#1A1A1A]">Friday Miracle Service</h3>
                  <span className="text-[#2A9D8F] font-medium bg-[#2A9D8F]/10 px-3 py-1 rounded-full text-sm">7:30 PM</span>
                </div>
                <p className="text-[#6B7280]">Prayer, Healing & Breakthrough</p>
              </div>
            </div>
          </div>

          {/* Right: Location */}
          <div>
            <h2 className="font-display text-4xl font-normal text-[#1A1A1A] mb-8">Location</h2>
            <div className="bg-white rounded-2xl p-10 shadow-[0_2px_8px_rgba(0,0,0,0.04)] h-full flex flex-col justify-between relative overflow-hidden">
              {/* Decorative blob */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#E76F51]/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-[#E76F51]/10 rounded-full flex items-center justify-center text-[#E76F51]">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <span className="text-2xl font-medium text-[#1A1A1A]">Kingsdale Foundation School</span>
                </div>
                <p className="text-[#6B7280] text-lg mb-10 pl-16 leading-relaxed">
                  Alleyn Park, Dulwich<br />
                  London SE21 8SB
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <Button className="bg-[#1A1A1A] text-white hover:bg-[#292524] w-full h-12 rounded-xl shadow-md hover:shadow-lg transition-all">
                  Get Directions
                </Button>
                <Button variant="outline" className="border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F5F5F4] w-full h-12 rounded-xl">
                  Add to Calendar
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
