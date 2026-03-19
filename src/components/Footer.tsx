import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t bg-muted/50 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-20 right-20 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 h-72 w-72 rounded-full bg-yellow-400/5 blur-3xl animate-float-delayed"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div className="transform hover:translate-y-[-4px] transition-transform duration-300">
            <div className="mb-4 flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-primary-foreground">
                <span className="text-xl font-bold">T</span>
              </div>
              <span className="text-xl font-semibold">Tacos aTable</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Authentic Mexican cuisine restaurant in Marrakech. Discover our tacos, sandwiches and signature dishes.
            </p>
          </div>

          {/* Contact Info */}
          <div className="transform hover:translate-y-[-4px] transition-transform duration-300">
            <h3 className="mb-4 text-sm font-semibold">Contact</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2 hover:text-foreground transition-colors">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>EL MARWA Residence<br />47 Loubnane Street<br />Marrakesh 40000, Morocco</span>
              </div>
              <div className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>0776-617874</span>
              </div>
              <div className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>contact@tacosatable.ma</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="transform hover:translate-y-[-4px] transition-transform duration-300">
            <h3 className="mb-4 text-sm font-semibold">Opening Hours</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-orange-600">Daily</p>
                  <p>11:30 AM – 12:30 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="transform hover:translate-y-[-4px] transition-transform duration-300">
            <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
            <nav className="space-y-2 text-sm">
              <Link href="/" className="block text-muted-foreground hover:text-orange-600 hover:translate-x-1 transition-all">
                Home
              </Link>
              <Link href="/services" className="block text-muted-foreground hover:text-orange-600 hover:translate-x-1 transition-all">
                Menu
              </Link>
              <Link href="/about" className="block text-muted-foreground hover:text-orange-600 hover:translate-x-1 transition-all">
                About
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-orange-600 hover:translate-x-1 transition-all">
                Contact
              </Link>
            </nav>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-orange-600 hover:scale-110 transition-all" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-orange-600 hover:scale-110 transition-all" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-orange-600 hover:scale-110 transition-all" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Tacos aTable. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}