import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Crown, Globe, Baby } from "lucide-react"

export default function MinistriesPreview() {
  const ministries = [
    {
      icon: Users,
      title: "Men's Ministry",
      description: "Building strong, godly men who lead with integrity and purpose",
      color: "text-[#E76F51]",
      bgColor: "bg-[#E76F51]/10",
      hoverBg: "group-hover:bg-[#E76F51]",
      hoverText: "group-hover:text-white",
    },
    {
      icon: Crown,
      title: "Royal Ladies",
      description: "Empowering women to discover their identity and calling.",
      color: "text-[#F4A261]",
      bgColor: "bg-[#F4A261]/10",
      hoverBg: "group-hover:bg-[#F4A261]",
      hoverText: "group-hover:text-white",
    },
    {
      icon: Globe,
      title: "World Missions",
      description: "Reaching beyond our borders to share love globally.",
      color: "text-[#2A9D8F]",
      bgColor: "bg-[#2A9D8F]/10",
      hoverBg: "group-hover:bg-[#2A9D8F]",
      hoverText: "group-hover:text-white",
    },
    {
      icon: Baby,
      title: "Youth & Children",
      description: "Nurturing the next generation in faith and friendship.",
      color: "text-[#E9C46A]",
      bgColor: "bg-[#E9C46A]/10",
      hoverBg: "group-hover:bg-[#E9C46A]",
      hoverText: "group-hover:text-white",
    },
  ]

  return (
    <section className="py-24 bg-[#FAFAF9]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="font-display text-4xl font-normal text-[#1A1A1A] mb-4">Find Your Place</h2>
            <p className="text-xl text-[#6B7280] max-w-xl font-light">
              Discover meaningful ways to connect, grow, and make a difference.
            </p>
          </div>
          <Button variant="outline" className="border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F5F5F4] mt-6 md:mt-0 rounded-full px-8">
            View All Ministries
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ministries.map((ministry, index) => (
            <Card
              key={index}
              className="group cursor-pointer bg-white border-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300 rounded-2xl hover:-translate-y-2"
            >
              <CardContent className="p-8 h-full flex flex-col items-center text-center">
                <div
                  className={`${ministry.bgColor} ${ministry.color} ${ministry.hoverBg} ${ministry.hoverText} w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-all duration-300`}
                >
                  <ministry.icon className="h-8 w-8 transition-colors duration-300" />
                </div>
                <h3 className="font-display text-xl text-[#1A1A1A] mb-3">{ministry.title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{ministry.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
