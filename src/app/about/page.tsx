"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, ChefHat, Heart, Users, Target, Sparkles } from "lucide-react"
import { useEffect, useRef } from "react"
import RotatingCell3D from "@/components/RotatingCell3D"

export default function AboutPage() {
  const teamRef = useRef<HTMLDivElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      // Animate team cards on scroll
      if (teamRef.current) {
        const cards = teamRef.current.querySelectorAll('[data-team-card]')
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect()
          const isVisible = rect.top < window.innerHeight * 0.85
          if (isVisible) {
            card.classList.add('card-visible')
          }
        })
      }

      // Animate value cards on scroll
      if (valuesRef.current) {
        const cards = valuesRef.current.querySelectorAll('[data-value-card]')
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

  const team = [
    {
      name: "Chef Omar Benali",
      role: "Executive Chef",
      specialization: "Authentic Mexican Cuisine",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop",
      qualifications: [
        "Culinary training in Mexico City",
        "15 years of experience in Mexican cuisine",
        "Specialist in traditional tacos",
        "Expert in authentic flavors"
      ]
    },
    {
      name: "Ahmed El Kari",
      role: "Sous-Chef",
      specialization: "Homemade Marinades & Sauces",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764269371341.png?width=800&height=800&resize=contain",
      qualifications: [
        "Graduate in culinary arts",
        "10 years of experience",
        "Specialist in Mexican marinades",
        "Creator of our house sauces"
      ]
    }
  ]

  const values = [
    {
      icon: Heart,
      title: "Authenticity",
      description: "Authentic Mexican recipes prepared with passion and expertise"
    },
    {
      icon: Award,
      title: "Quality",
      description: "Fresh and premium quality ingredients for exceptional flavors"
    },
    {
      icon: Users,
      title: "Friendliness",
      description: "A warm and welcoming atmosphere to share good moments"
    },
    {
      icon: Target,
      title: "Satisfaction",
      description: "Your culinary pleasure is our absolute priority"
    }
  ]

  return (
    <main className="overflow-hidden">
      <RotatingCell3D />
      {/* Hero Section with 3D Effects */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-yellow-50 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-20 h-72 w-72 rounded-full bg-orange-500/5 blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-20 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col justify-center">
              <h1 className="mb-6 text-4xl font-bold md:text-5xl animate-fade-in">About Tacos aTable</h1>
              <p className="mb-6 text-lg text-muted-foreground animate-fade-in-delayed">
                Founded with a passion for authentic Mexican cuisine, Tacos aTable has become
                a culinary landmark in Marrakech. Our mission is to make you discover the
                true flavors of Mexico in a modern and friendly setting.
              </p>
              <p className="text-lg text-muted-foreground animate-fade-in-more-delayed">
                We combine traditional recipes, fresh quality ingredients and a warm
                service to offer you an unforgettable gastronomic experience. From our
                authentic tacos to our Mexican burgers, every dish is prepared with love and expertise.
              </p>
            </div>
            <div className="relative h-[400px] lg:h-[500px] group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/20 to-yellow-500/20 blur-2xl group-hover:blur-3xl transition-all"></div>
              <div className="relative h-full transform-3d hover:scale-105 transition-transform duration-500">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764268398891.png?width=800&height=600"
                  alt="Tacos aTable Restaurant"
                  fill
                  className="rounded-2xl object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section with 3D Cards */}
      <section ref={valuesRef} className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-10 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl animate-float-slow"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Values</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              The principles that guide our kitchen daily
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card
                key={index}
                data-value-card
                className="card-3d text-center border-2 hover:border-orange-500/20 group"
              >
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-500/10 group-hover:bg-orange-500/20 transition-all duration-300 icon-3d">
                    <value.icon className="h-7 w-7 text-orange-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section with 3D Cards */}
      <section ref={teamRef} className="bg-muted/30 py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute bottom-20 right-10 h-80 w-80 rounded-full bg-orange-500/5 blur-3xl animate-float"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Team</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Passionate and talented chefs, dedicated to your culinary pleasure
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card
                key={index}
                data-team-card
                className="team-card-3d overflow-hidden border-2 hover:border-orange-500/20"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="mb-1 text-2xl font-bold">{member.name}</h3>
                  <p className="mb-2 text-orange-600">{member.role}</p>
                  <Badge variant="secondary" className="mb-4">
                    <Sparkles className="mr-1 h-3 w-3" />
                    {member.specialization}
                  </Badge>
                  <div className="space-y-2">
                    {member.qualifications.map((qual, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ChefHat className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-600" />
                        <span>{qual}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Gallery Section with 3D Gallery */}
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-20 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Restaurant</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A modern and warm space to savor our specialties
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative h-64 overflow-hidden rounded-2xl shadow-lg group transform-3d hover:scale-105 transition-transform duration-500">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764268351016.png?width=600&height=400"
                alt="Main Dining Area"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">Main Dining Area</h3>
              </div>
            </div>
            <div className="relative h-64 overflow-hidden rounded-2xl shadow-lg group transform-3d hover:scale-105 transition-transform duration-500">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764268371420.png?width=600&height=400"
                alt="Comfortable Space"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">Comfortable Space</h3>
              </div>
            </div>
            <div className="relative h-64 overflow-hidden rounded-2xl shadow-lg group transform-3d hover:scale-105 transition-transform duration-500">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764268398891.png?width=600&height=400"
                alt="Restaurant Front"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">Our Frontage</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}