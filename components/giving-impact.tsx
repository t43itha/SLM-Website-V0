"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Heart, Home, Users, ArrowRight } from "lucide-react"

export default function GivingImpact() {
  const [buildingProgress] = useState(65)

  const impactStats = [
    {
      icon: Users,
      number: "150+",
      label: "Families Supported",
      color: "text-blue-600",
    },
    {
      icon: Home,
      number: "£250K",
      label: "Building Fund Raised",
      color: "text-green-600",
    },
    {
      icon: Heart,
      number: "12",
      label: "Community Programs",
      color: "text-purple-600",
    },
  ]

  return (
    <section className="py-24 bg-[#264653] text-white relative overflow-hidden">
      {/* Abstract shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2A9D8F]/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#E76F51]/20 rounded-full blur-3xl -ml-20 -mb-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display text-4xl font-normal mb-6">Generosity Changes Lives</h2>
            <p className="text-xl text-white/80 font-light mb-10 leading-relaxed">
              Every gift is a seed sown into fertile ground. Together, we're building a legacy of hope and transformation for generations to come.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <Users className="h-8 w-8 text-[#E9C46A]" />
                </div>
                <div>
                  <div className="text-3xl font-display mb-1">150+</div>
                  <div className="text-sm text-white/60 uppercase tracking-widest font-medium">Families Supported</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <Home className="h-8 w-8 text-[#E76F51]" />
                </div>
                <div>
                  <div className="text-3xl font-display mb-1">£250K</div>
                  <div className="text-sm text-white/60 uppercase tracking-widest font-medium">Building Fund Raised</div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <Button className="bg-[#E76F51] hover:bg-[#F4A261] text-white px-10 py-7 rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all border-0">
                Give Now
              </Button>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-10 py-7 rounded-full font-medium backdrop-blur-sm">
                Learn More
              </Button>
            </div>
          </div>

          {/* Progress Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/10 shadow-2xl">
            <div className="mb-10">
              <h3 className="font-display text-2xl mb-2">Building Our Home</h3>
              <p className="text-white/70 font-light">Help us establish a permanent sanctuary.</p>
            </div>

            <div className="space-y-4 mb-10">
              <div className="flex justify-between text-sm font-medium tracking-wide">
                <span className="text-[#E9C46A]">{buildingProgress}% Complete</span>
                <span className="text-white/50">Goal: £400k</span>
              </div>
              <div className="h-3 bg-black/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#E76F51] to-[#E9C46A] rounded-full transition-all duration-1000"
                  style={{ width: `${buildingProgress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <span className="block text-3xl font-display mb-1">£0</span>
                <span className="text-sm text-white/50">Raised this month</span>
              </div>
              <div>
                <span className="block text-3xl font-display mb-1">124</span>
                <span className="text-sm text-white/50">Faithful Givers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
