import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Book, Users, Zap, ArrowRight } from "lucide-react"

export default function AboutPage() {
  const beliefs = [
    {
      icon: Book,
      title: "The Bible",
      description: "We believe the Bible is God's inspired Word and our ultimate authority for faith and life",
    },
    {
      icon: Heart,
      title: "Salvation",
      description: "We believe in salvation by grace through faith in Jesus Christ alone",
    },
    {
      icon: Users,
      title: "The Trinity",
      description: "We believe in one God eternally existing in three persons: Father, Son, and Holy Spirit",
    },
    {
      icon: Zap,
      title: "Holy Spirit",
      description: "We believe in the baptism in the Holy Spirit with the evidence of speaking in tongues",
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-royal-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-royal-blue-900/80 to-royal-blue-900"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Our Story, Your Future</h1>
          <div className="w-24 h-1 bg-accent-gold-400 mx-auto mb-8"></div>
          <p className="text-xl text-royal-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            Discover the heart behind Royalhouse Chapel and the vision that drives us forward
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl font-bold text-royal-blue-900 mb-8">Why We Exist</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8 font-light">
              Royalhouse Chapel exists to touch our generation with the power of God. We are a vibrant Pentecostal
              church committed to creating an environment where people can encounter God's presence, discover their
              purpose, and develop into mature disciples of Jesus Christ.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed font-light">
              Our mission extends beyond our walls as we seek to impact South London and the nations with the
              transformative message of the Gospel.
            </p>
          </div>
        </div>
      </section>

      {/* Beliefs Section */}
      <section className="py-24 bg-royal-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-royal-blue-900 mb-4">Our Foundation</h2>
            <div className="w-16 h-1 bg-accent-gold-400 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">The core beliefs that guide our faith and ministry</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {beliefs.map((belief, index) => (
              <Card key={index} className="text-center hover:-translate-y-2 transition-all duration-300 hover:shadow-xl border-0 bg-white">
                <CardContent className="p-8">
                  <div className="bg-royal-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-royal-blue-100 transition-colors">
                    <belief.icon className="h-10 w-10 text-royal-blue-600" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-royal-blue-900 mb-3">{belief.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{belief.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-royal-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-gold-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Where We're Headed</h2>
              <p className="text-lg text-royal-blue-100 leading-relaxed mb-6 font-light">
                We envision a church that serves as a beacon of hope in South London, where lives are transformed,
                families are restored, and communities are impacted by God's love.
              </p>
              <p className="text-lg text-royal-blue-100 leading-relaxed mb-10 font-light">
                Our goal is to establish a permanent home that will serve as a center for worship, discipleship, and
                outreach for generations to come.
              </p>
              <Button size="lg" className="bg-accent-gold-500 hover:bg-accent-gold-400 text-white font-bold px-8 py-6 rounded-full shadow-lg hover:shadow-accent-gold-500/20 transition-all duration-300">
                Support Our Building Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="/placeholder.svg?height=600&width=800"
                  alt="Church vision"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
