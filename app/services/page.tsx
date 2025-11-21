import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Users, Heart, Book, Zap, Car, ShipWheelIcon as Wheelchair, Baby, Coffee } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      title: "Sunday Celebration Service",
      time: "11:00 AM - 2:00 PM",
      description:
        "Join us for dynamic worship, practical Bible teaching, and warm fellowship. Our Sunday service includes contemporary music, inspiring messages, and opportunities for prayer and ministry.",
      highlights: ["Contemporary Worship", "Biblical Teaching", "Prayer Ministry", "Children's Programs"],
      color: "from-royal-blue-600 to-royal-blue-700",
      icon: Heart,
    },
    {
      title: "Tuesday Bible Study",
      time: "7:30 PM - 9:00 PM",
      description:
        "Dive deeper into God's Word through interactive study and discussion. Perfect for those wanting to grow in their understanding of Scripture and build meaningful relationships.",
      highlights: ["Interactive Study", "Small Groups", "Q&A Sessions", "Fellowship Time"],
      color: "from-accent-gold-500 to-accent-gold-600",
      icon: Book,
    },
    {
      title: "Friday Miracle Service",
      time: "7:30 PM - 10:00 PM",
      description:
        "Come expecting God to move in power. Our Friday service focuses on prayer, healing, and breakthrough. Witness testimonies of God's miraculous power and receive prayer for your needs.",
      highlights: ["Prayer & Healing", "Testimonies", "Breakthrough Ministry", "Prophetic Ministry"],
      color: "from-purple-600 to-purple-700",
      icon: Zap,
    },
  ]

  const facilities = [
    { icon: Car, title: "Free Parking", description: "Ample parking available on school premises" },
    { icon: Wheelchair, title: "Accessible", description: "Wheelchair accessible with designated spaces" },
    { icon: Baby, title: "Children's Area", description: "Safe, engaging programs for all ages" },
    { icon: Coffee, title: "Refreshments", description: "Tea, coffee, and light refreshments available" },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-royal-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-royal-blue-900/80 to-royal-blue-900"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Come As You Are</h1>
          <div className="w-24 h-1 bg-accent-gold-400 mx-auto mb-8"></div>
          <p className="text-xl text-royal-blue-100 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
            Experience authentic worship and life-changing messages in a welcoming environment
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-accent-gold-500 hover:bg-accent-gold-400 text-white font-bold px-10 py-6 rounded-full shadow-lg hover:shadow-accent-gold-500/20 border-0">
              Plan Your Visit
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white hover:text-royal-blue-900 bg-transparent px-10 py-6 rounded-full font-medium backdrop-blur-sm"
            >
              Get Directions
            </Button>
          </div>
        </div>
      </section>

      {/* Service Schedule */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-royal-blue-900 mb-4">When We Worship Together</h2>
            <div className="w-16 h-1 bg-accent-gold-400 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">Join us for life-transforming worship experiences</p>
          </div>

          <div className="space-y-10">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Service Info */}
                  <div className="lg:col-span-2 p-10">
                    <div className="flex items-start space-x-6 mb-6">
                      <div className={`bg-gradient-to-r ${service.color} p-4 rounded-xl shadow-md`}>
                        <service.icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-royal-blue-900 mb-2">{service.title}</h3>
                        <div className="flex items-center text-royal-blue-600 mb-4 bg-royal-blue-50 inline-flex px-4 py-1.5 rounded-full">
                          <Clock className="h-4 w-4 mr-2" />
                          <span className="font-semibold text-sm">{service.time}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-8 text-lg">{service.description}</p>
                    <div className="grid grid-cols-2 gap-4">
                      {service.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-accent-gold-500 rounded-full" />
                          <span className="text-gray-700 font-medium">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual Element */}
                  <div className={`bg-gradient-to-br ${service.color} p-10 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="text-center text-white relative z-10">
                      <service.icon className="h-20 w-20 mx-auto mb-6 opacity-90" />
                      <div className="text-4xl font-serif font-bold mb-2">{service.time.split(" - ")[0]}</div>
                      <div className="text-sm opacity-90 font-medium uppercase tracking-widest">Every {service.title.split(" ")[0]}</div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* First-Time Visitor Info */}
      <section className="py-24 bg-royal-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-royal-blue-900 mb-4">Planning Your First Visit?</h2>
            <div className="w-16 h-1 bg-accent-gold-400 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">Everything you need to know for a comfortable experience</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Visitor Info */}
            <div className="space-y-8">
              <Card className="p-8 hover:shadow-xl transition-all duration-300 border-0 bg-white">
                <h3 className="font-serif text-2xl font-bold text-royal-blue-900 mb-6">What to Expect</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-royal-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-3 h-3 bg-royal-blue-600 rounded-full" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg mb-1">Dress Code</p>
                      <p className="text-gray-600 leading-relaxed">
                        Come as you are! You'll see everything from casual to formal attire.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-royal-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-3 h-3 bg-royal-blue-600 rounded-full" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg mb-1">Arrival Time</p>
                      <p className="text-gray-600 leading-relaxed">
                        We recommend arriving 10-15 minutes early to find parking and get settled.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-royal-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-3 h-3 bg-royal-blue-600 rounded-full" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg mb-1">Service Length</p>
                      <p className="text-gray-600 leading-relaxed">
                        Sunday services typically last 2-3 hours including worship, teaching, and fellowship.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-royal-blue-600 to-royal-blue-800 text-white border-0 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                <h3 className="font-serif text-2xl font-bold mb-6 relative z-10">Location & Directions</h3>
                <div className="space-y-6 relative z-10">
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-accent-gold-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-lg">Kingsdale Foundation School</p>
                      <p className="text-royal-blue-100">Dulwich, SE21 8SB, London, UK</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Users className="h-6 w-6 text-accent-gold-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-lg">Public Transport</p>
                      <p className="text-royal-blue-100">
                        Bus routes: 3, 37, 196, 322 | Nearest stations: West Dulwich, Tulse Hill
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-8 relative z-10">
                  <Button variant="secondary" className="bg-white text-royal-blue-900 hover:bg-royal-blue-50 font-bold">
                    <MapPin className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white hover:text-royal-blue-900 bg-transparent backdrop-blur-sm"
                  >
                    Contact Us
                  </Button>
                </div>
              </Card>
            </div>

            {/* Facilities */}
            <div>
              <h3 className="font-serif text-3xl font-bold text-royal-blue-900 mb-8">Our Facilities</h3>
              <div className="grid grid-cols-2 gap-6">
                {facilities.map((facility, index) => (
                  <Card
                    key={index}
                    className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-white"
                  >
                    <div className="bg-royal-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <facility.icon className="h-8 w-8 text-royal-blue-600" />
                    </div>
                    <h4 className="font-bold text-royal-blue-900 mb-2 text-lg">{facility.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{facility.description}</p>
                  </Card>
                ))}
              </div>

              {/* Welcome Team */}
              <Card className="mt-8 p-8 bg-accent-gold-50 border border-accent-gold-100 shadow-md">
                <div className="text-center">
                  <div className="bg-accent-gold-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                    <Heart className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="font-serif font-bold text-2xl text-royal-blue-900 mb-3">Welcome Team</h4>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    Our friendly welcome team will be happy to help you find your way and answer any questions.
                  </p>
                  <Button className="bg-royal-blue-600 hover:bg-royal-blue-700 text-white px-8 py-6 rounded-full text-lg shadow-lg">I'm Planning to Visit</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
