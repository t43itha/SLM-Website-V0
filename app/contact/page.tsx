"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Send,
  Heart,
  Calendar,
  Users,
  AlertCircle,
} from "lucide-react"

export default function ContactPage() {
  const [formType, setFormType] = useState("general")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    prayerRequest: "",
    visitDate: "",
    interests: [] as string[],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "07432 031 192",
      subtitle: "Monday-Friday, 9:00 AM - 5:00 PM",
      color: "text-royal-blue-600",
      bgColor: "bg-royal-blue-50",
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@royalhouseNCC.org",
      subtitle: "We'll respond within 24 hours",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: MapPin,
      title: "Location",
      details: "Kingsdale Foundation School",
      subtitle: "Dulwich, SE21 8SB, London",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: "Monday - Friday",
      subtitle: "9:00 AM - 5:00 PM",
      color: "text-accent-gold-600",
      bgColor: "bg-accent-gold-50",
    },
  ]

  const ministryInterests = [
    "Men's Ministry",
    "Royal Ladies",
    "Youth Ministry",
    "Children's Ministry",
    "World Missions",
    "Worship Team",
    "Welcome Team",
    "Prayer Team",
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-royal-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-royal-blue-900/80 to-royal-blue-900"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">We'd Love to Hear From You</h1>
          <div className="w-24 h-1 bg-accent-gold-400 mx-auto mb-8"></div>
          <p className="text-xl text-royal-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            Connect with us for questions, prayer requests, or to learn more about our church family
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-royal-blue-900 mb-4">Get in Touch</h2>
            <div className="w-16 h-1 bg-accent-gold-400 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">Multiple ways to connect with our team</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover:-translate-y-2 transition-all duration-300 hover:shadow-xl border-0 bg-gray-50">
                <CardContent className="p-8">
                  <div
                    className={`${info.bgColor} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm`}
                  >
                    <info.icon className={`h-10 w-10 ${info.color}`} />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-royal-blue-900 mb-2">{info.title}</h3>
                  <p className="font-semibold text-gray-800 mb-1">{info.details}</p>
                  <p className="text-gray-600 text-sm">{info.subtitle}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Emergency Contact */}
          <Card className="bg-red-50 border-red-200 mb-12">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-red-900 mb-2">Pastoral Emergency</h3>
                  <p className="text-red-800 mb-2">
                    For urgent pastoral care outside office hours, please call our emergency line:
                  </p>
                  <p className="font-bold text-red-900 text-lg">07939 098 927</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Forms */}
      <section className="py-24 bg-royal-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Form Selection & Main Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-white border-b border-gray-100 p-8">
                  <CardTitle className="font-serif text-3xl text-royal-blue-900 mb-2">Send Us a Message</CardTitle>
                  <p className="text-gray-600">Choose the type of message you'd like to send</p>
                </CardHeader>
                <CardContent className="p-8">
                  {/* Form Type Selection */}
                  <div className="mb-10">
                    <RadioGroup value={formType} onValueChange={setFormType} className="grid md:grid-cols-3 gap-4">
                      <div className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all ${formType === 'general' ? 'border-royal-blue-500 bg-royal-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                        <RadioGroupItem value="general" id="general" className="text-royal-blue-600" />
                        <div>
                          <Label htmlFor="general" className="font-bold text-royal-blue-900 cursor-pointer block">
                            General Inquiry
                          </Label>
                          <p className="text-xs text-gray-500 mt-1">Questions about our church</p>
                        </div>
                      </div>
                      <div className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all ${formType === 'prayer' ? 'border-royal-blue-500 bg-royal-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                        <RadioGroupItem value="prayer" id="prayer" className="text-royal-blue-600" />
                        <div>
                          <Label htmlFor="prayer" className="font-bold text-royal-blue-900 cursor-pointer block">
                            Prayer Request
                          </Label>
                          <p className="text-xs text-gray-500 mt-1">Submit a prayer request</p>
                        </div>
                      </div>
                      <div className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all ${formType === 'visit' ? 'border-royal-blue-500 bg-royal-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                        <RadioGroupItem value="visit" id="visit" className="text-royal-blue-600" />
                        <div>
                          <Label htmlFor="visit" className="font-bold text-royal-blue-900 cursor-pointer block">
                            First-Time Visitor
                          </Label>
                          <p className="text-xs text-gray-500 mt-1">Planning your first visit</p>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Contact Form */}
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Information */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="font-medium text-gray-700">Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="h-12 border-gray-300 focus:border-royal-blue-500 focus:ring-royal-blue-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="font-medium text-gray-700">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="h-12 border-gray-300 focus:border-royal-blue-500 focus:ring-royal-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="font-medium text-gray-700">Phone</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="h-12 border-gray-300 focus:border-royal-blue-500 focus:ring-royal-blue-500"
                        />
                      </div>
                      {formType === "general" && (
                        <div className="space-y-2">
                          <Label htmlFor="subject" className="font-medium text-gray-700">Subject</Label>
                          <Input
                            id="subject"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="h-12 border-gray-300 focus:border-royal-blue-500 focus:ring-royal-blue-500"
                          />
                        </div>
                      )}
                      {formType === "visit" && (
                        <div className="space-y-2">
                          <Label htmlFor="visitDate" className="font-medium text-gray-700">Planning to Visit</Label>
                          <Input
                            id="visitDate"
                            type="date"
                            value={formData.visitDate}
                            onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                            className="h-12 border-gray-300 focus:border-royal-blue-500 focus:ring-royal-blue-500"
                          />
                        </div>
                      )}
                    </div>

                    {/* Message/Prayer Request */}
                    <div className="space-y-2">
                      {formType === "prayer" ? (
                        <>
                          <Label htmlFor="prayerRequest" className="font-medium text-gray-700">Prayer Request *</Label>
                          <Textarea
                            id="prayerRequest"
                            placeholder="Share your prayer request with us. All requests are kept confidential."
                            value={formData.prayerRequest}
                            onChange={(e) => setFormData({ ...formData, prayerRequest: e.target.value })}
                            rows={5}
                            required
                            className="border-gray-300 focus:border-royal-blue-500 focus:ring-royal-blue-500 resize-none"
                          />
                        </>
                      ) : (
                        <>
                          <Label htmlFor="message" className="font-medium text-gray-700">Message *</Label>
                          <Textarea
                            id="message"
                            placeholder="Tell us how we can help you..."
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            rows={5}
                            required
                            className="border-gray-300 focus:border-royal-blue-500 focus:ring-royal-blue-500 resize-none"
                          />
                        </>
                      )}
                    </div>

                    {/* Ministry Interests for First-Time Visitors */}
                    {formType === "visit" && (
                      <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <Label className="text-base font-bold text-royal-blue-900 mb-4 block">
                          Interested in learning more about: (Optional)
                        </Label>
                        <div className="grid md:grid-cols-2 gap-4">
                          {ministryInterests.map((interest) => (
                            <div key={interest} className="flex items-center space-x-3">
                              <Checkbox
                                id={interest}
                                checked={formData.interests.includes(interest)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setFormData({
                                      ...formData,
                                      interests: [...formData.interests, interest],
                                    })
                                  } else {
                                    setFormData({
                                      ...formData,
                                      interests: formData.interests.filter((i) => i !== interest),
                                    })
                                  }
                                }}
                                className="border-gray-400 text-royal-blue-600 focus:ring-royal-blue-500"
                              />
                              <Label htmlFor={interest} className="text-sm cursor-pointer text-gray-700 font-medium">
                                {interest}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <Button type="submit" size="lg" className="w-full bg-royal-blue-600 hover:bg-royal-blue-700 text-white h-14 text-lg font-semibold shadow-lg hover:shadow-royal-blue-600/20 transition-all">
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <Card className="border-0 shadow-lg overflow-hidden">
                <CardHeader className="bg-royal-blue-900 text-white p-6">
                  <CardTitle className="flex items-center space-x-2 font-serif text-xl">
                    <MapPin className="h-5 w-5 text-accent-gold-400" />
                    <span>Find Us</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="aspect-video bg-gray-200">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2486.2745449629804!2d-0.0844729845988965!3d51.43212347960687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760357c2e9f0d3%3A0x5f7b4f2a0e8c9d6a!2sKingsdale%20Foundation%20School%2C%20Alleyn%20Park%2C%20London%20SE21%208SQ%2C%20UK!5e0!3m2!1sen!2suk!4v1642680000000!5m2!1sen!2suk"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Kingsdale Foundation School Location - Alleyn Park, London SE21 8SQ"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <p className="font-bold text-royal-blue-900 text-lg">Kingsdale Foundation School</p>
                      <p className="text-gray-600">Alleyn Park, London SE21 8SQ, UK</p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Button variant="outline" className="w-full border-royal-blue-200 text-royal-blue-700 hover:bg-royal-blue-50 hover:text-royal-blue-800" asChild>
                        <a
                          href="https://www.google.com/maps/dir/?api=1&destination=Kingsdale+Foundation+School,+Alleyn+Park,+London+SE21+8SQ,+UK"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MapPin className="h-4 w-4 mr-2" />
                          Get Directions
                        </a>
                      </Button>
                      <Button variant="outline" className="w-full border-royal-blue-200 text-royal-blue-700 hover:bg-royal-blue-50 hover:text-royal-blue-800" asChild>
                        <a
                          href="https://www.google.com/maps/place/Kingsdale+Foundation+School/@51.4321235,-0.0844729,17z"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Calendar className="h-4 w-4 mr-2" />
                          View on Map
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="border-b border-gray-100 pb-4">
                  <CardTitle className="font-serif text-xl text-royal-blue-900">Stay Connected</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-gray-600 text-sm mb-6">
                    Follow us on social media for updates, encouragement, and community highlights
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Facebook, name: "Facebook", color: "hover:bg-blue-600 hover:border-blue-600" },
                      { icon: Instagram, name: "Instagram", color: "hover:bg-pink-600 hover:border-pink-600" },
                      { icon: Youtube, name: "YouTube", color: "hover:bg-red-600 hover:border-red-600" },
                      { icon: Twitter, name: "Twitter", color: "hover:bg-blue-400 hover:border-blue-400" },
                    ].map((social) => (
                      <Button
                        key={social.name}
                        variant="outline"
                        size="sm"
                        className={`${social.color} hover:text-white transition-all duration-300 bg-transparent border-gray-200 h-10`}
                      >
                        <social.icon className="h-4 w-4 mr-2" />
                        {social.name}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-gradient-to-br from-royal-blue-600 to-royal-blue-800 text-white border-0 shadow-lg overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <CardContent className="p-8 relative z-10">
                  <div className="text-center">
                    <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                      <Heart className="h-8 w-8 text-accent-gold-400" />
                    </div>
                    <h3 className="font-serif font-bold text-2xl mb-2">Need Prayer?</h3>
                    <p className="text-royal-blue-100 text-sm mb-6 leading-relaxed">
                      Our prayer team is here for you. Submit a confidential prayer request and we will stand with you in faith.
                    </p>
                    <Button className="w-full bg-white text-royal-blue-900 hover:bg-royal-blue-50 font-bold shadow-lg">
                      Request Prayer
                    </Button>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
