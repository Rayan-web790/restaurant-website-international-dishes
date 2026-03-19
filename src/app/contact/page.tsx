"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react"
import RotatingCell3D from "@/components/RotatingCell3D"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    preferredDate: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Submit clicked!", formData)
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientInfo: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
          },
          service: formData.service,
          preferredDate: formData.preferredDate,
          message: formData.message || null,
        }),
      })

      // Check if response is ok first
      if (!response.ok) {
        // Try to parse error message
        let errorMessage = 'Une erreur est survenue'
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorMessage
        } catch {
          // If JSON parsing fails, use status text
          errorMessage = response.statusText || errorMessage
        }
        throw new Error(errorMessage)
      }

      // Only parse JSON if response is ok
      const data = await response.json()

      setSubmitted(true)

      // Reset form after 5 seconds
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          service: "",
          preferredDate: "",
          message: ""
        })
      }, 5000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <main className="overflow-hidden">
      <RotatingCell3D />
      {/* Hero Section with 3D Effects */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-yellow-50 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 h-72 w-72 rounded-full bg-orange-500/5 blur-3xl animate-float"></div>
          <div className="absolute bottom-10 left-20 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl animate-fade-in">Contactez-nous</h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl animate-fade-in-delayed">
            Notre équipe est à votre disposition pour répondre à vos questions et réserver votre table.
            Venez découvrir l'authentique cuisine mexicaine à Marrakech !
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-10 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl animate-float-slow"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Contact Info with 3D Cards */}
            <div className="space-y-8 lg:col-span-2">
              <div>
                <h2 className="mb-6 text-2xl font-bold">Contact Information</h2>
                <div className="space-y-6">
                  <Card className="hover-3d">
                    <CardContent className="flex gap-4 p-6">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-orange-500/10">
                        <MapPin className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="mb-1 font-semibold">Address</h3>
                        <p className="text-sm text-muted-foreground">
                          EL MARWA Residence<br />
                          47 Loubnane Street<br />
                          Marrakesh 40000, Morocco
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-3d">
                    <CardContent className="flex gap-4 p-6">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-orange-500/10">
                        <Phone className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="mb-1 font-semibold">Phone</h3>
                        <p className="text-sm text-muted-foreground">
                          0776-617874
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-3d">
                    <CardContent className="flex gap-4 p-6">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-orange-500/10">
                        <Mail className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="mb-1 font-semibold">Email</h3>
                        <p className="text-sm text-muted-foreground">
                          contact@tacosomexico.ma
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-3d">
                    <CardContent className="flex gap-4 p-6">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-orange-500/10">
                        <Clock className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="mb-1 font-semibold">Opening Hours</h3>
                        <div className="text-sm text-muted-foreground">
                          <p>Daily:</p>
                          <p className="font-semibold text-orange-600">11:30 AM – 12:30 AM</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Map with 3D Effect */}
              <Card className="overflow-hidden transform-3d hover:scale-105 transition-transform duration-500">
                <div className="relative h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.6576047267636!2d-7.99!3d31.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM3JzQ4LjAiTiA3wrA1OSczNi4wIlc!5e0!3m2!1sen!2sma!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  ></iframe>
                </div>
              </Card>
            </div>

            {/* Contact Form with 3D Card */}
            <div className="lg:col-span-3">
              <Card className="service-card-3d border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Table Reservation</CardTitle>
                  <CardDescription>
                    Fill out this form to book your table or for any information request
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <div className="rounded-lg bg-green-50 p-8 text-center animate-fade-in">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-green-900">
                        Message sent successfully!
                      </h3>
                      <p className="text-green-700">
                        We will contact you very shortly to confirm your reservation.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            placeholder="John"
                            value={formData.firstName}
                            onChange={(e) => handleChange("firstName", e.target.value)}
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={(e) => handleChange("lastName", e.target.value)}
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="ahmed.alami@email.com"
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="0661234567"
                            value={formData.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="service">Reservation type *</Label>
                          <Select
                            value={formData.service}
                            onValueChange={(value) => handleChange("service", value)}
                            required
                            disabled={isSubmitting}
                          >
                            <SelectTrigger id="service">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="table-2">Table for 2 people</SelectItem>
                              <SelectItem value="table-4">Table for 4 people</SelectItem>
                              <SelectItem value="table-6">Table for 6 people</SelectItem>
                              <SelectItem value="table-8">Table for 8+ people</SelectItem>
                              <SelectItem value="groupe">Group reservation</SelectItem>
                              <SelectItem value="emporter">Takeaway</SelectItem>
                              <SelectItem value="information">Information request</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="preferredDate">Desired date & time *</Label>
                          <Input
                            id="preferredDate"
                            type="datetime-local"
                            value={formData.preferredDate}
                            onChange={(e) => handleChange("preferredDate", e.target.value)}
                            min={new Date().toISOString().slice(0, 16)}
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message (optional)</Label>
                        <Textarea
                          id="message"
                          placeholder="Additional information, allergies, special requests..."
                          rows={5}
                          value={formData.message}
                          onChange={(e) => handleChange("message", e.target.value)}
                          disabled={isSubmitting}
                        />
                      </div>

                      {error && (
                        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                          {error}
                        </div>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-orange-600 hover:bg-orange-700"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Send Request
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}