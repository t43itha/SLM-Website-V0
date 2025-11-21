import { Button } from "@/components/ui/button"
import { Heart, Users, Globe } from "lucide-react"

export default function WelcomeMessage() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Content */}
          <div>
            <h2 className="font-display text-5xl font-normal text-[#1A1A1A] mb-8 leading-tight">
              A sanctuary for <br />
              <span className="text-[#E76F51] italic">your soul.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-[#6B7280] font-light leading-relaxed mb-10">
              <p>
                At Royalhouse Chapel, we believe in creating spaces where you can breathe, belong, and become. It's not about perfection; it's about presence.
              </p>
              <p>
                Whether you're taking your first steps in faith or have been walking this path for years, you'll find a warm, welcoming family ready to journey alongside you.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 py-8 border-t border-[#E5E7EB] mb-10">
              <div>
                <div className="text-4xl font-medium text-[#1A1A1A] mb-1">15+</div>
                <div className="text-xs font-medium text-[#9CA3AF] uppercase tracking-widest">Years of Grace</div>
              </div>
              <div>
                <div className="text-4xl font-medium text-[#1A1A1A] mb-1">500+</div>
                <div className="text-xs font-medium text-[#9CA3AF] uppercase tracking-widest">Family Members</div>
              </div>
              <div>
                <div className="text-4xl font-medium text-[#1A1A1A] mb-1">3</div>
                <div className="text-xs font-medium text-[#9CA3AF] uppercase tracking-widest">Mission Fields</div>
              </div>
            </div>

            <Button
              size="lg"
              className="bg-[#E76F51] hover:bg-[#F4A261] text-white px-10 py-7 rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              Learn More About Us
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative shadow-2xl">
               <img
                src="/placeholder.svg?height=1000&width=800"
                alt="Community gathering"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 to-transparent"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] max-w-xs hidden md:block">
              <p className="font-display text-xl text-[#1A1A1A] mb-2">Come as you are.</p>
              <p className="text-[#6B7280] text-sm leading-relaxed">Join us this Sunday at 11 AM for a time of refreshing and renewal.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
