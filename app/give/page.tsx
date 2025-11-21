"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Heart, Home, Globe, CreditCard, Smartphone, Building } from "lucide-react"

export default function GivePage() {
  const [givingType, setGivingType] = useState("tithe")
  const [amount, setAmount] = useState("")
  const [buildingProgress] = useState(65)

  const givingOptions = [
    {
      id: "tithe",
      title: "Tithes & Offerings",
      description: "Support our ongoing ministry, pastoral care, and community outreach programs",
      icon: Heart,
      color: "text-royal-blue-600",
    },
    {
      id: "building",
      title: "Building Fund",
      description: "Help us establish a permanent home for our growing church family",
      icon: Home,
      color: "text-green-600",
    },
    {
      id: "missions",
      title: "World Missions",
      description: "Support missionaries and global outreach initiatives",
      icon: Globe,
      color: "text-purple-600",
    },
  ]

  const quickAmounts = [25, 50, 100, 250, 500]

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-24 bg-royal-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-royal-blue-900/80 to-royal-blue-900"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Generosity Changes Everything</h1>
          <div className="w-24 h-1 bg-accent-gold-400 mx-auto mb-8"></div>
          <p className="text-xl text-royal-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            Your partnership helps us touch lives and transform communities with God's love
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Giving Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl overflow-hidden">
              <CardHeader className="bg-white border-b border-gray-100 p-8">
                <CardTitle className="font-serif text-3xl text-royal-blue-900">Make Your Gift</CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                {/* Giving Type Selection */}
                <div>
                  <Label className="text-lg font-bold text-royal-blue-900 mb-4 block">Choose Your Giving Type</Label>
                  <RadioGroup value={givingType} onValueChange={setGivingType} className="space-y-4">
                    {givingOptions.map((option) => (
                      <div
                        key={option.id}
                        className={`flex items-start space-x-4 p-5 border rounded-xl cursor-pointer transition-all ${givingType === option.id ? 'border-royal-blue-500 bg-royal-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                        onClick={() => setGivingType(option.id)}
                      >
                        <RadioGroupItem value={option.id} id={option.id} className="mt-1 text-royal-blue-600" />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <option.icon className={`h-5 w-5 ${option.color}`} />
                            <Label htmlFor={option.id} className="font-bold text-gray-900 cursor-pointer text-lg">
                              {option.title}
                            </Label>
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">{option.description}</p>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Amount Selection */}
                <div>
                  <Label className="text-lg font-bold text-royal-blue-900 mb-4 block">Select Amount</Label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
                    {quickAmounts.map((quickAmount) => (
                      <Button
                        key={quickAmount}
                        variant={amount === quickAmount.toString() ? "default" : "outline"}
                        onClick={() => setAmount(quickAmount.toString())}
                        className={`h-14 text-lg font-medium transition-all ${amount === quickAmount.toString() ? 'bg-royal-blue-600 hover:bg-royal-blue-700 text-white shadow-md' : 'border-gray-300 text-gray-700 hover:border-royal-blue-500 hover:text-royal-blue-600'}`}
                      >
                        £{quickAmount}
                      </Button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium text-lg">£</span>
                    <Input
                      type="number"
                      placeholder="Enter custom amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-10 h-14 text-lg border-gray-300 focus:border-royal-blue-500 focus:ring-royal-blue-500"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <Label className="text-lg font-bold text-royal-blue-900 mb-4 block">Payment Method</Label>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center space-y-1 bg-white border-gray-300 hover:border-royal-blue-500 hover:bg-royal-blue-50 transition-all"
                    >
                      <CreditCard className="h-6 w-6 text-royal-blue-600" />
                      <span className="font-medium text-gray-900">Credit/Debit Card</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center space-y-1 bg-white border-gray-300 hover:border-royal-blue-500 hover:bg-royal-blue-50 transition-all"
                    >
                      <Smartphone className="h-6 w-6 text-royal-blue-600" />
                      <span className="font-medium text-gray-900">Mobile Payment</span>
                    </Button>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  size="lg"
                  className="w-full bg-accent-gold-500 hover:bg-accent-gold-400 text-white font-bold h-16 text-xl shadow-lg hover:shadow-accent-gold-500/20 transition-all rounded-xl"
                  disabled={!amount}
                >
                  Give £{amount || "0"} Now
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Building Fund Progress */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-royal-blue-900 text-white p-6">
                <CardTitle className="flex items-center space-x-3 font-serif text-xl">
                  <Building className="h-6 w-6 text-accent-gold-400" />
                  <span>Building Fund Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="font-semibold text-gray-700">Progress</span>
                    <span className="text-royal-blue-600 font-bold text-2xl">{buildingProgress}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent-gold-500 to-accent-gold-400 rounded-full transition-all duration-1000"
                      style={{ width: `${buildingProgress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm font-medium text-gray-500">
                    <span>£260,000 raised</span>
                    <span>Goal: £400,000</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed bg-royal-blue-50 p-4 rounded-lg border border-royal-blue-100">
                    Every gift brings us closer to our permanent home where we can expand our ministries.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Impact Story */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="font-serif text-xl text-royal-blue-900">Your Impact</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div className="bg-royal-blue-50 p-6 rounded-xl border border-royal-blue-100 relative">
                    <div className="absolute top-4 left-4 text-royal-blue-200 text-4xl font-serif leading-none">"</div>
                    <p className="text-sm text-gray-700 italic relative z-10 pl-2">
                      Thanks to your faithful giving, we were able to support the Johnson family during their time of
                      need, providing groceries and assistance while the father recovered from surgery.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="text-3xl font-bold text-royal-blue-600 mb-1">150+</div>
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Families Helped</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="text-3xl font-bold text-green-600 mb-1">12</div>
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">Programs Funded</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Other Ways to Give */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="font-serif text-xl text-royal-blue-900">Other Ways to Give</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-accent-gold-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <strong className="text-royal-blue-900 block mb-1">Bank Transfer</strong>
                    <p className="text-sm text-gray-600">Contact office for account details</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-accent-gold-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <strong className="text-royal-blue-900 block mb-1">In Person</strong>
                    <p className="text-sm text-gray-600">During any service - cash or check</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-accent-gold-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <strong className="text-royal-blue-900 block mb-1">Questions?</strong>
                    <p className="text-sm text-gray-600">Call us at 07432 031 192</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
