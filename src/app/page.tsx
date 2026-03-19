"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, UtensilsCrossed, Sparkles, Users, ArrowRight, CheckCircle, Coffee, Salad, IceCream } from "lucide-react"
import { useEffect, useRef } from "react"
import RotatingCell3D from "@/components/RotatingCell3D"

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY

      // Parallax effect for hero section
      if (heroRef.current) {
        const heroElements = heroRef.current.querySelectorAll('[data-parallax]')
        heroElements.forEach((el) => {
          const speed = parseFloat((el as HTMLElement).dataset.parallax || '0')
          const yPos = -(scrollY * speed)
            ; (el as HTMLElement).style.transform = `translateY(${yPos}px)`
        })
      }

      // 3D card reveal on scroll
      if (servicesRef.current) {
        const cards = servicesRef.current.querySelectorAll('[data-card]')
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect()
          const isVisible = rect.top < window.innerHeight * 0.8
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

  const services = [
    {
      icon: UtensilsCrossed,
      title: "Mexican Tacos",
      description: "Authentic tacos prepared with fresh ingredients and traditional recipes."
    },
    {
      icon: Coffee,
      title: "Sandwiches & Burgers",
      description: "A gourmet selection of sandwiches and Mexican burgers for all tastes."
    },
    {
      icon: Salad,
      title: "Gega Plates",
      description: "Our signature dishes with generous portions and explosive flavors."
    }
  ]

  const benefits = [
    "Fresh and high-quality ingredients",
    "Authentic Mexican recipes",
    "Fast and friendly service",
    "Modern and welcoming atmosphere"
  ]

  return (
    <main className="overflow-hidden">
      <RotatingCell3D />
      {/* Hero Section with 3D Effects */}
      <section ref={heroRef} className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-yellow-50 py-20 md:py-32">
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-orange-500/5 blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-yellow-400/10 blur-3xl animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="flex flex-col justify-center" data-parallax="0.1">
              <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl animate-fade-in">
                Savor Authentic{" "}
                <span className="text-orange-600 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-yellow-500">Mexican Cuisine</span>
              </h1>
              <p className="mb-8 text-lg text-muted-foreground md:text-xl animate-fade-in-delayed">
                Welcome to Tacos aTable in Marrakech! Discover our authentic tacos,
                Mexican burgers and signature dishes prepared with passion and fresh ingredients.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row animate-fade-in-more-delayed">
                <Button asChild size="lg" className="text-base group hover-3d bg-orange-600 hover:bg-orange-700">
                  <Link href="/contact">
                    <Calendar className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                    Book a Table
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base group hover-3d-outline border-orange-600 text-orange-600 hover:bg-orange-50">
                  <Link href="/services">
                    View Menu
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px]" data-parallax="0.2">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/20 to-yellow-500/20 blur-2xl animate-pulse-slow"></div>
              <div className="relative h-full transform-3d hover:scale-105 transition-transform duration-500">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764268398891.png"
                  alt="Tacos aTable Restaurant"
                  fill
                  className="rounded-2xl object-cover shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with 3D Cards */}
      <section ref={servicesRef} className="py-20 md:py-24 relative">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Specialities</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A varied menu of Mexican delights to thrill your taste buds
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card
                key={index}
                data-card
                className="card-3d transition-all duration-500 hover:shadow-2xl border-2 hover:border-orange-500/20"
              >
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500/10 icon-3d">
                    <service.icon className="h-6 w-6 text-orange-600" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline" className="hover-3d-outline border-orange-600 text-orange-600">
              <Link href="/services">
                Discover the Full Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us with 3D Effects */}
      <section className="bg-muted/50 py-20 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl animate-float-slow"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative h-[400px] group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/10 to-transparent blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative h-full transform-3d hover:scale-105 transition-transform duration-500">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764268351016.png"
                  alt="Restaurant Interior"
                  fill
                  className="rounded-2xl object-cover shadow-xl"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">
                Why choose Tacos aTable?
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Our restaurant combines Mexican authenticity, quality ingredients and a warm atmosphere
                to offer you an unforgettable culinary experience in Marrakech.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 benefit-item"
                  >
                    <CheckCircle className="h-6 w-6 flex-shrink-0 text-orange-600" />
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild size="lg" className="hover-3d bg-orange-600 hover:bg-orange-700">
                  <Link href="/about">
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with 3D Card */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="cta-card bg-gradient-to-br from-orange-600 to-orange-500 text-primary-foreground shadow-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <CardContent className="p-12 text-center relative z-10">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                Hungry for authentic tacos?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
                Come discover our Mexican specialities in our modern restaurant
                in the heart of Marrakech. Open daily from 11:30 AM to 12:30 AM.
              </p>
              <Button asChild size="lg" variant="secondary" className="text-base hover-3d">
                <Link href="/contact">
                  <Calendar className="mr-2 h-5 w-5" />
                  Visit Us
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}