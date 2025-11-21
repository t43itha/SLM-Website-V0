"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Play } from 'lucide-react'

export default function HeroSection() {

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/placeholder.svg?height=1080&width=1920"
        >
          <source src="/slm-hero.mp4" type="video/mp4" />
        </video>
        {/* Warm Overlay */}
        <div className="absolute inset-0 bg-[#292524]/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#292524]/60 via-transparent to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 animate-fade-in-up">
          <span className="text-white/90 text-sm font-medium tracking-wide uppercase font-sans">Welcome Home</span>
        </div>

        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-normal text-white mb-8 animate-fade-in-up animation-delay-200 leading-[0.95] tracking-tight">
          Royalhouse <br />
          <span className="italic font-light">Chapel</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/90 font-light mb-10 animate-fade-in-up animation-delay-400 max-w-2xl leading-relaxed font-sans">
          New Covenant Centre — A place where faith feels like home and everyone belongs.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 animate-fade-in-up animation-delay-600">
          <Button
            size="lg"
            className="bg-[#E76F51] hover:bg-[#F4A261] text-white font-medium px-10 py-7 text-lg rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 border-0"
            asChild
          >
            <Link href="#when-we-gather">
              Join Us Sunday
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white hover:border-white/50 px-10 py-7 text-lg font-medium rounded-full backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
            asChild
          >
            <Link href="https://www.youtube.com/@powerlinetv" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
              <Play className="w-4 h-4 fill-current" />
              Watch Online
            </Link>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10 animate-fade-in-up animation-delay-1000">
        <div className="flex flex-col items-center gap-3 opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
          <span className="text-xs uppercase tracking-widest text-white font-medium">Scroll</span>
          <div className="w-[1px] h-12 bg-white/50"></div>
        </div>
      </div>
    </section>
  )
}
