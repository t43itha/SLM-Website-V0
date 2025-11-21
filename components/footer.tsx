import Link from "next/link"
import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Footer() {
  return (
    <footer className="bg-[#1C1917] text-[#FAFAF9] border-t border-[#292524]">
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3">
              <div className="bg-[#E76F51] p-2.5 rounded-full">
                <Heart className="h-5 w-5 text-white fill-white" />
              </div>
              <span className="font-display font-medium text-2xl tracking-tight">Royalhouse</span>
            </div>
            <p className="text-[#A8A29E] text-sm leading-relaxed font-light">
              A community of faith, hope, and love in the heart of South London.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-lg mb-8 text-white">Discover</h4>
            <div className="space-y-4">
              {["Service Times", "About Us", "Give Online", "Contact Us"].map((link) => (
                <Link key={link} href="#" className="block text-[#A8A29E] hover:text-[#E76F51] transition-colors text-sm font-light">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-8 text-white">Visit Us</h4>
            <div className="space-y-6 text-sm text-[#A8A29E] font-light">
              <p className="leading-relaxed">Kingsdale Foundation School<br />Alleyn Park, Dulwich<br />London SE21 8SB</p>
              <div className="space-y-2">
                <p className="hover:text-white transition-colors cursor-pointer">07432 031 192</p>
                <p className="hover:text-white transition-colors cursor-pointer">info@royalhouseNCC.org</p>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display text-lg mb-8 text-white">Connect</h4>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Youtube, Twitter].map((Icon, index) => (
                <Link
                  key={index}
                  href="#"
                  className="bg-[#292524] p-3 rounded-full text-[#A8A29E] hover:text-white hover:bg-[#E76F51] transition-all duration-300"
                >
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#292524] mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[#57534E] text-sm font-light">© 2025 Royalhouse Chapel NCC. All rights reserved.</p>
          <div className="flex space-x-8 text-sm text-[#57534E] font-light">
            <Link href="#" className="hover:text-[#A8A29E] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#A8A29E] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
