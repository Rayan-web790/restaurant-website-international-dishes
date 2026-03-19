"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { UtensilsCrossed, Coffee, IceCream, Sandwich, Beef, ChefHat, Flame, Star } from "lucide-react"
import { useEffect, useRef } from "react"
import RotatingCell3D from "@/components/RotatingCell3D"
import Image from "next/image"

export default function ServicesPage() {
  const servicesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (servicesRef.current) {
        const cards = servicesRef.current.querySelectorAll('[data-service-card]')
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect()
          const isVisible = rect.top < window.innerHeight * 0.85
          if (isVisible) {
            card.classList.add('card-visible')
          }
        })
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuCategories = [
    {
      icon: Sandwich,
      category: "Our Sandwiches",
      items: [
        { name: "Ground Beef", price: "45 DHS / 60 DHS" },
        { name: "Chicken", price: "45 DHS / 60 DHS" },
        { name: "Mixed", price: "50 DHS / 60 DHS" },
        { name: "Kebab", price: "50 DHS / 60 DHS" },
        { name: "KBM", price: "50 DHS / 60 DHS" },
        { name: "Parisian", price: "50 DHS / 60 DHS" },
        { name: "Tasty", price: "50 DHS / 60 DHS" },
        { name: "American", price: "55 DHS / 65 DHS" },
        { name: "Blinde", price: "55 DHS / 65 DHS" }
      ]
    },
    {
      icon: UtensilsCrossed,
      category: "Our Tacos",
      items: [
        { name: "Chicken", price: "45 DHS / 60 DHS" },
        { name: "Tenders", price: "50 DHS / 60 DHS" },
        { name: "Ground Beef", price: "45 DHS / 60 DHS" },
        { name: "Mixed", price: "50 DHS / 60 DHS" },
        { name: "Cordon Bleu", price: "50 DHS / 60 DHS" },
        { name: "O'Supreme", price: "50 DHS / 60 DHS" },
        { name: "O'Yummy", price: "50 DHS / 60 DHS" },
        { name: "O'Oriental", price: "50 DHS / 60 DHS" },
        { name: "O'Gourmet", price: "50 DHS / 60 DHS" },
        { name: "O'Savouyard", price: "50 DHS / 60 DHS" },
        { name: "O'Texas", price: "50 DHS / 60 DHS" },
        { name: "O'Crousti", price: "50 DHS / 60 DHS" },
        { name: "O'Gringo", price: "50 DHS / 60 DHS" },
        { name: "O'Frenchy", price: "50 DHS / 60 DHS" },
        { name: "O'Regal", price: "50 DHS / 60 DHS" },
        { name: "O'BBQ", price: "65 DHS" },
        { name: "O'Capik", price: "65 DHS" },
        { name: "O'Besti", price: "50 DHS / 60 DHS" },
        { name: "O'aTable", price: "65 DHS" }
      ]
    },
    {
      icon: Beef,
      category: "Our Gega (Signature Plates)",
      items: [
        { name: "Gega Chicken", price: "65 DHS / 75 DHS" },
        { name: "Gega Ground Beef", price: "65 DHS / 75 DHS" },
        { name: "Gega Nuggets", price: "70 DHS / 80 DHS" },
        { name: "Gega Cordon Bleu", price: "70 DHS / 80 DHS" },
        { name: "Gega Mixed", price: "70 DHS / 80 DHS" },
        { name: "Gega Tenders", price: "70 DHS / 80 DHS" }
      ]
    },
    {
      icon: Star,
      category: "Side Dishes",
      items: [
        { name: "Nuggets (6 pieces)", price: "35 DHS" },
        { name: "Nuggets (10 pieces)", price: "45 DHS" },
        { name: "Nuggets (20 pieces)", price: "70 DHS" },
        { name: "Chili Cheese Nuggets (6 pieces)", price: "35 DHS" },
        { name: "Chili Cheese Nuggets (10 pieces)", price: "45 DHS" },
        { name: "Chili Cheese Nuggets (20 pieces)", price: "80 DHS" },
        { name: "Onion Rings (6 pieces)", price: "20 DHS" },
        { name: "Onion Rings (10 pieces)", price: "30 DHS" },
        { name: "Onion Rings (20 pieces)", price: "50 DHS" },
        { name: "Mozzarella Stick (6 pieces)", price: "30 DHS" },
        { name: "Mozzarella Stick (10 pieces)", price: "40 DHS" },
        { name: "Mozzarella Stick (20 pieces)", price: "70 DHS" }
      ]
    }
  ]

  return (
    <main className="overflow-hidden">
      <RotatingCell3D />
      {/* Hero Section with 3D Effects */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-yellow-50 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl animate-float"></div>
          <div className="absolute bottom-10 left-20 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h1 className="mb-6 text-4xl font-bold md:text-5xl animate-fade-in">Our Menu</h1>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl animate-fade-in-delayed">
              Discover our selection of authentic tacos, flavorfull sandwiches and signature dishes
              prepared with fresh ingredients of premium quality.
            </p>
          </div>

          {/* Menu Image */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="relative h-[600px] transform-3d hover:scale-105 transition-transform duration-500 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764268472067.png"
                alt="Tacos aTable Menu"
                fill
                className="object-contain bg-black"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu by Category with 3D Effects */}
      <div ref={servicesRef}>
        {menuCategories.map((category, catIndex) => (
          <section
            key={catIndex}
            className={`${catIndex % 2 === 1 ? "bg-muted/30" : ""} py-16 md:py-20 relative overflow-hidden`}
          >
            {catIndex % 2 === 0 && (
              <div className="absolute inset-0">
                <div className="absolute top-1/2 right-10 h-72 w-72 rounded-full bg-orange-500/5 blur-3xl animate-float-slow"></div>
              </div>
            )}

            <div className="container mx-auto px-4 relative z-10">
              <div className="flex items-center justify-center gap-4 mb-12">
                <category.icon className="h-10 w-10 text-orange-600" />
                <h2 className="text-center text-3xl font-bold md:text-4xl">{category.category}</h2>
              </div>

              <div className="max-w-4xl mx-auto">
                <Card
                  data-service-card
                  className="service-card-3d border-2 hover:border-orange-500/30"
                >
                  <CardContent className="p-8">
                    <div className="grid gap-4 md:grid-cols-2">
                      {category.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center p-3 rounded-lg hover:bg-orange-50 transition-colors"
                        >
                          <span className="font-medium">{item.name}</span>
                          <span className="text-orange-600 font-bold whitespace-nowrap ml-4">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA Section with 3D Card */}
      <section className="relative bg-gradient-to-br from-orange-600 to-orange-500 py-16 text-primary-foreground md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 h-64 w-64 rounded-full bg-white/10 blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-10 h-80 w-80 rounded-full bg-white/5 blur-3xl animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Want to try our Mexican specialities?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
            Come visit us at the restaurant or contact us with any questions.
            We are open daily from 11:30 AM to 12:30 AM.
          </p>
          <Button asChild size="lg" variant="secondary" className="hover-3d">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}