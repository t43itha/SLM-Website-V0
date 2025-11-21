import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Crown, Baby, Globe, Heart, Calendar, MapPin, Phone, ArrowRight } from "lucide-react"

export default function ConnectPage() {
  const ministries = [
    {
      icon: Users,
      title: "Men's Ministry",
      subtitle: "Building Strong, Godly Men",
      description:
        "A brotherhood focused on building strong, godly men who lead with integrity and purpose in their families, workplaces, and communities.",
      activities: [
        "Monthly Brotherhood Meetings",
        "Men's Retreats",
        "Community Service Projects",
        "Leadership Development",
      ],
      meetingTime: "First Saturday of each month, 9:00 AM",
      contact: "men@royalhouseNCC.org",
      color: "from-royal-blue-600 to-royal-blue-700",
      bgColor: "bg-royal-blue-50",
      textColor: "text-royal-blue-600",
    },
    {
      icon: Crown,
      title: "Royal Ladies",
      subtitle: "Empowering Women in Christ",
      description:
        "Empowering women to discover their identity and calling in Christ through fellowship, mentorship, and spiritual growth opportunities.",
      activities: ["Weekly Fellowship Meetings", "Women's Conferences", "Mentorship Programs", "Prayer Groups"],
      meetingTime: "Every Wednesday, 7:00 PM",
      contact: "ladies@royalhouseNCC.org",
      color: "from-purple-600 to-purple-700",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      icon: Baby,
      title: "Youth & Children",
      subtitle: "Nurturing the Next Generation",
      description:
        "Helping young people navigate life with faith and purpose through age-appropriate programs, mentorship, and fun activities.",
      activities: ["Sunday School", "Youth Services", "Summer Camps", "Leadership Training"],
      meetingTime: "Sundays during main service + Saturdays 4:00 PM (Youth)",
      contact: "youth@royalhouseNCC.org",
      color: "from-accent-gold-500 to-accent-gold-600",
      bgColor: "bg-accent-gold-50",
      textColor: "text-accent-gold-600",
    },
    {
      icon: Globe,
      title: "World Missions",
      subtitle: "Reaching Beyond Our Borders",
      description:
        "Reaching beyond our borders to share God's love globally through missions support, outreach programs, and international partnerships.",
      activities: ["Mission Trips", "Missionary Support", "Global Partnerships", "Fundraising Events"],
      meetingTime: "Second Sunday of each month, 2:30 PM",
      contact: "missions@royalhouseNCC.org",
      color: "from-green-600 to-green-700",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
  ]

  const smallGroups = [
    {
      name: "Young Adults Connect",
      description: "Ages 18-35 | Building friendships and growing in faith together",
      time: "Thursdays 7:30 PM",
      location: "Various homes in South London",
    },
    {
      name: "Family Life Groups",
      description: "For families with children | Practical faith for everyday life",
      time: "Sundays 6:00 PM",
      location: "Church premises",
    },
    {
      name: "Seniors Fellowship",
      description: "Ages 55+ | Wisdom, fellowship, and continued growth",
      time: "Tuesdays 2:00 PM",
      location: "Church hall",
    },
    {
      name: "New Believers Class",
      description: "Foundation course for new Christians",
      time: "Saturdays 10:00 AM",
      location: "Church classroom",
    },
  ]

  const volunteerOpportunities = [
    { role: "Worship Team", description: "Musicians, vocalists, and sound technicians", commitment: "Weekly" },
    { role: "Welcome Team", description: "First impressions and hospitality ministry", commitment: "Monthly" },
    { role: "Children's Ministry", description: "Teaching and caring for our young ones", commitment: "Weekly" },
    { role: "Media Team", description: "Photography, videography, and social media", commitment: "As needed" },
    { role: "Prayer Team", description: "Intercession and prayer ministry", commitment: "Weekly" },
    { role: "Outreach Team", description: "Community service and evangelism", commitment: "Monthly" },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-royal-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-royal-blue-900/80 to-royal-blue-900"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Find Your Community</h1>
          <div className="w-24 h-1 bg-accent-gold-400 mx-auto mb-8"></div>
          <p className="text-xl text-royal-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            Discover meaningful connections and opportunities to grow in faith together
          </p>
        </div>
      </section>

      {/* Ministries Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-royal-blue-900 mb-4">Ways to Get Involved</h2>
            <div className="w-16 h-1 bg-accent-gold-400 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">Find your place to serve, grow, and make a difference</p>
          </div>

          <div className="space-y-10">
            {ministries.map((ministry, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <div className="grid lg:grid-cols-4 gap-0">
                  {/* Ministry Icon & Title */}
                  <div
                    className={`bg-gradient-to-br ${ministry.color} p-10 flex flex-col justify-center items-center text-white text-center`}
                  >
                    <ministry.icon className="h-16 w-16 mb-6 opacity-90" />
                    <h3 className="font-serif text-2xl font-bold mb-2">{ministry.title}</h3>
                    <p className="text-sm opacity-90 font-medium uppercase tracking-wider">{ministry.subtitle}</p>
                  </div>

                  {/* Ministry Details */}
                  <div className="lg:col-span-3 p-10">
                    <p className="text-gray-600 leading-relaxed mb-8 text-lg">{ministry.description}</p>

                    {/* Activities */}
                    <div className="mb-8">
                      <h4 className="font-serif font-bold text-royal-blue-900 mb-4 text-lg">What We Do:</h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {ministry.activities.map((activity, idx) => (
                          <div key={idx} className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-accent-gold-500 rounded-full flex-shrink-0" />
                            <span className="text-gray-700">{activity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Meeting Info */}
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div className={`${ministry.bgColor} p-5 rounded-xl`}>
                        <div className="flex items-center space-x-3 mb-2">
                          <Calendar className={`h-5 w-5 ${ministry.textColor}`} />
                          <span className="font-bold text-gray-800">When We Meet</span>
                        </div>
                        <p className="text-gray-600 ml-8">{ministry.meetingTime}</p>
                      </div>
                      <div className={`${ministry.bgColor} p-5 rounded-xl`}>
                        <div className="flex items-center space-x-3 mb-2">
                          <Phone className={`h-5 w-5 ${ministry.textColor}`} />
                          <span className="font-bold text-gray-800">Get Connected</span>
                        </div>
                        <p className="text-gray-600 ml-8">{ministry.contact}</p>
                      </div>
                    </div>

                    <Button className={`bg-gradient-to-r ${ministry.color} text-white hover:opacity-90 px-8 py-6 rounded-full text-lg shadow-lg`}>
                      Join {ministry.title}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Small Groups Section */}
      <section className="py-24 bg-royal-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-royal-blue-900 mb-4">Grow Together</h2>
            <div className="w-16 h-1 bg-accent-gold-400 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Life change happens in community. Our small groups provide opportunities for deeper relationships, Bible
              study, and mutual support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {smallGroups.map((group, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-white">
                <CardHeader>
                  <CardTitle className="text-royal-blue-900 flex items-center justify-between font-serif text-xl">
                    {group.name}
                    <Badge variant="secondary" className="bg-accent-gold-100 text-accent-gold-800 hover:bg-accent-gold-200">
                      Open
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">{group.description}</p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-sm">
                      <Calendar className="h-5 w-5 text-royal-blue-600" />
                      <span className="text-gray-700 font-medium">{group.time}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <MapPin className="h-5 w-5 text-royal-blue-600" />
                      <span className="text-gray-700 font-medium">{group.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-royal-blue-600 hover:bg-royal-blue-700 text-white px-8 py-6 rounded-full text-lg shadow-lg">
              Find a Small Group
            </Button>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-royal-blue-900 mb-4">Use Your Gifts</h2>
            <div className="w-16 h-1 bg-accent-gold-400 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every person has unique gifts and talents that can make a difference. Find your place to serve and grow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {volunteerOpportunities.map((opportunity, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-gray-50">
                <CardContent className="p-8">
                  <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                    <Heart className="h-8 w-8 text-royal-blue-600" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-royal-blue-900 mb-3">{opportunity.role}</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">{opportunity.description}</p>
                  <Badge variant="outline" className="border-accent-gold-500 text-accent-gold-600 font-medium px-4 py-1">
                    {opportunity.commitment}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-royal-blue-600 text-royal-blue-600 hover:bg-royal-blue-600 hover:text-white bg-transparent px-8 py-6 rounded-full text-lg font-semibold transition-all duration-300"
            >
              Discover Your Place to Serve
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-royal-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Ready to Get Connected?</h2>
          <p className="text-xl text-royal-blue-100 mb-10 max-w-2xl mx-auto font-light">
            Take the next step in your faith journey. Join a ministry, find a small group, or discover how you can
            serve.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-accent-gold-500 hover:bg-accent-gold-400 text-white font-bold px-10 py-6 rounded-full text-lg shadow-lg hover:shadow-accent-gold-500/20 border-0">
              Get Connected Today
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white hover:text-royal-blue-900 bg-transparent px-10 py-6 rounded-full text-lg font-medium backdrop-blur-sm"
            >
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
