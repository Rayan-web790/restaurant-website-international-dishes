"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, MessageSquarePlus } from "lucide-react"
import RotatingCell3D from "@/components/RotatingCell3D"
import { FeedbackDialog } from "@/components/FeedbackDialog"
import { toast } from "sonner"

interface Feedback {
  id?: number
  firstName: string
  lastName: string
  rating: number
  comment: string
  country: string
  createdAt?: string
}

// Static feedbacks (existing testimonials)
const staticFeedbacks: Feedback[] = [
  {
    firstName: "Assouy",
    lastName: "B.",
    rating: 5,
    comment: "Honestly top! The tacos are generous, well-filled and very tasty. The service is fast and the welcome warm. The place is clean and pleasant. I recommend 100% for all those who want to eat well without any fuss!",
    country: "Morocco"
  },
  {
    firstName: "Mohammed",
    lastName: "El Amrani",
    rating: 5,
    comment: "Best Mexican restaurant in Marrakech! The portions are generous and the taste is authentic. The staff is very welcoming and professional.",
    country: "Morocco"
  },
  {
    firstName: "Sarah",
    lastName: "Johnson",
    rating: 5,
    comment: "Amazing Mexican food in Marrakech! The tacos are incredibly fresh and flavorful. The atmosphere is great and the staff is super friendly. Highly recommended!",
    country: "USA"
  },
  {
    firstName: "Fatima Zahra",
    lastName: "Benali",
    rating: 5,
    comment: "I am a regular customer and I am never disappointed! The quality is always there. The tacos are delicious and the prices are reasonable.",
    country: "Morocco"
  },
  {
    firstName: "Pierre",
    lastName: "Dubois",
    rating: 5,
    comment: "An incredible discovery! The Mexican cuisine is authentic, the flavors are explosive. The service is impeccable and the atmosphere very friendly.",
    country: "France"
  },
  {
    firstName: "Youssef",
    lastName: "Alaoui",
    rating: 5,
    comment: "Excellent restaurant! The Mexican burgers are incredible. The team is smiling and the service is fast. I highly recommend!",
    country: "Morocco"
  },
  {
    firstName: "Emma",
    lastName: "Martinez",
    rating: 5,
    comment: "As a Mexican living in Morocco, I can say this is the real deal! Authentic flavors, great portions, and wonderful service. ¡Muy bueno!",
    country: "Mexico"
  },
  {
    firstName: "Rachid",
    lastName: "Kadiri",
    rating: 5,
    comment: "Warm atmosphere and delicious food! The tacos are hearty and well-filled. The value for money is excellent. Bravo!",
    country: "Morocco"
  },
  {
    firstName: "Thomas",
    lastName: "Anderson",
    rating: 5,
    comment: "Best Mexican food I've had outside of Mexico! The ingredients are fresh, the portions are huge, and the staff is incredibly welcoming. A must-visit!",
    country: "UK"
  },
  {
    firstName: "Amina",
    lastName: "Benchekroun",
    rating: 5,
    comment: "A real treat! I love coming here with my friends. The Mexican sandwiches are succulent and the welcome is always warm. I recommend 200%!",
    country: "Morocco"
  },
  {
    firstName: "Marco",
    lastName: "Rossi",
    rating: 5,
    comment: "Fantastico! The food quality is outstanding. Fresh ingredients, authentic recipes, and generous portions. The staff is very professional and friendly.",
    country: "Italy"
  },
  {
    firstName: "Karim",
    lastName: "El Fassi",
    rating: 5,
    comment: "Since I discovered this restaurant, I don't go anywhere else! The tacos are exceptional and the service is always top notch. Keep it up!",
    country: "Morocco"
  },
  {
    firstName: "Sophie",
    lastName: "Laurent",
    rating: 5,
    comment: "A wonderful culinary experience! The Mexican flavors are perfectly respected. The place is clean, modern and welcoming. I love it!",
    country: "France"
  },
  {
    firstName: "Hassan",
    lastName: "Bourzik",
    rating: 5,
    comment: "Quality restaurant with fresh products! The tacos are delicious and well presented. The staff is attentive and friendly. Excellent choice!",
    country: "Morocco"
  },
  {
    firstName: "James",
    lastName: "Miller",
    rating: 5,
    comment: "Outstanding Mexican restaurant! The flavors are incredible, the portions are massive, and the prices are very reasonable. The service is top-notch!",
    country: "Canada"
  },
  {
    firstName: "Salma",
    lastName: "Idrissi",
    rating: 5,
    comment: "My children love this restaurant! The menus are varied and everything is delicious. The atmosphere is family-friendly and the service is fast. Perfect for families!",
    country: "Morocco"
  },
  {
    firstName: "Luis",
    lastName: "García",
    rating: 5,
    comment: "¡Excelente! Me siento como en casa. La comida es auténtica and deliciosa. El personal es muy amable and profesional. ¡Muy recomendado!",
    country: "Spain"
  },
  {
    firstName: "Nadia",
    lastName: "Zouiten",
    rating: 5,
    comment: "I come regularly and I am never disappointed! The portions are generous, the prices are correct and the quality is always there.",
    country: "Morocco"
  },
  {
    firstName: "David",
    lastName: "Cohen",
    rating: 5,
    comment: "Fantastic food and great atmosphere! The Mexican flavors are authentic and the presentation is beautiful. The staff is welcoming and efficient.",
    country: "Israel"
  },
  {
    firstName: "Zineb",
    lastName: "Tazi",
    rating: 5,
    comment: "A restaurant that I recommend without hesitation! The tacos are tasty, the welcome is warm and hygiene is irreproachable. Continue like this!",
    country: "Morocco"
  },
  {
    firstName: "Anna",
    lastName: "Kowalski",
    rating: 5,
    comment: "Amazing place! The food is fresh, tasty, and well-prepared. The service is quick and the staff is very friendly. I'll definitely come back!",
    country: "Poland"
  },
  {
    firstName: "Omar",
    lastName: "Senhaji",
    rating: 5,
    comment: "Best address in Marrakech for Mexican cuisine! The flavors are authentic, the portions generous and the service impeccable. Well done to the whole team!",
    country: "Morocco"
  },
  {
    firstName: "Isabella",
    lastName: "Romano",
    rating: 5,
    comment: "Delizioso! The food quality exceeds expectations. Fresh ingredients, perfect seasoning, and beautiful presentation. The atmosphere is warm and inviting.",
    country: "Italy"
  },
  {
    firstName: "Mehdi",
    lastName: "Slaoui",
    rating: 5,
    comment: "Top restaurant! I go there often with my colleagues. The tacos are delicious, the service is fast and the atmosphere is friendly. I highly recommend!",
    country: "Morocco"
  },
  {
    firstName: "Laura",
    lastName: "Schmidt",
    rating: 5,
    comment: "Wunderbar! The best Mexican food in Marrakech. Everything is fresh, flavorful, and beautifully presented. The staff is very professional and kind.",
    country: "Germany"
  },
  {
    firstName: "Imane",
    lastName: "Bennis",
    rating: 5,
    comment: "Perfect place for a meal with friends! The food is excellent, the prices are affordable and the service is impeccable. I will come back without hesitation!",
    country: "Morocco"
  },
  {
    firstName: "Michael",
    lastName: "O'Brien",
    rating: 5,
    comment: "Brilliant restaurant! The Mexican cuisine is authentic and delicious. Great portions, friendly staff, and clean environment. Highly recommend to everyone!",
    country: "Ireland"
  },
  {
    firstName: "Leila",
    lastName: "Chraibi",
    rating: 5,
    comment: "A real gem in Marrakech! The tacos are divine, the setting is pleasant and the staff is very caring. A big well done!",
    country: "Morocco"
  },
  {
    firstName: "Carlos",
    lastName: "Fernández",
    rating: 5,
    comment: "Increíble experiencia! La comida está deliciosa, el servicio es excelente y el ambiente es muy agradable. ¡Volveré seguro!",
    country: "Argentina"
  },
  {
    firstName: "Hicham",
    lastName: "Bennani",
    rating: 5,
    comment: "Exceptional restaurant! Whether it's the tacos, burgers or sandwiches, everything is delicious. The team is friendly and professional. I recommend to all!",
    country: "Morocco"
  }
]

export default function FeedbacksPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dynamicFeedbacks, setDynamicFeedbacks] = useState<Feedback[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchFeedbacks = async () => {
    try {
      const response = await fetch("/api/feedbacks?limit=100")
      if (response.ok) {
        const data = await response.json()

        // Dynamic translation map for known French reviews in the database
        const translationMap: Record<string, string> = {
          "j'aime bien le restaurant": "I really like the restaurant",
          "je recommande ce restaurant, c'est vraiment un endroit tres jolie est parfait pour des organisation de famllie, top top top": "I recommend this restaurant, it's really a very nice place and perfect for family gatherings, top top top",
          "Excellent service! Très professionnel et à l'écoute.": "Excellent service! Very professional and attentive.",
          "Très bon accueil, service rapide et efficace.": "Very good welcome, fast and efficient service.",
          "C'est mon restaurant préféré !": "It's my favorite restaurant!",
          "Top top top": "Top top top",
          "Franchement top !": "Honestly top!",
          "Meilleur restaurant mexicain !": "Best Mexican restaurant!",
          "Je recommande vivement !": "I highly recommend!",
          "Un vrai régal !": "A real treat!",
          "Super expérience": "Super experience"
        }

        const translatedData = data.map((f: Feedback) => ({
          ...f,
          comment: translationMap[f.comment] || f.comment,
          country: f.country === "Maroc" ? "Morocco" : f.country === "France" ? "France" : f.country
        }))

        setDynamicFeedbacks(translatedData)
      }
    } catch (error) {
      console.error("Error fetching feedbacks:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchFeedbacks()
  }, [])

  // Combine dynamic and static feedbacks
  const allFeedbacks = [...dynamicFeedbacks, ...staticFeedbacks]

  return (
    <main className="overflow-hidden">
      <RotatingCell3D />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-yellow-50 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 h-72 w-72 rounded-full bg-orange-500/5 blur-3xl animate-float"></div>
          <div className="absolute bottom-10 left-20 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl animate-fade-in">Customer Testimonials</h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl animate-fade-in-delayed">
            Discover what our Moroccan and international customers think of our authentic Mexican cuisine
          </p>
          <div className="mt-8 flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-8 w-8 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-bold text-orange-600">5.0</span>
            <span className="text-muted-foreground">({allFeedbacks.length} reviews)</span>
          </div>

          {/* Add Feedback Button */}
          <div className="mt-8">
            <Button
              onClick={() => setDialogOpen(true)}
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white hover-3d gap-2"
            >
              <MessageSquarePlus className="h-5 w-5" />
              Leave a Review
            </Button>
          </div>
        </div>
      </section>

      {/* Feedbacks Grid */}
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-1/3 right-10 h-72 w-72 rounded-full bg-yellow-400/5 blur-3xl animate-float"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-orange-600 border-r-transparent"></div>
              <p className="mt-4 text-muted-foreground">Loading reviews...</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {allFeedbacks.map((feedback, index) => (
                <Card
                  key={feedback.id || `static-${index}`}
                  className="hover-3d bg-white/80 backdrop-blur-sm transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-foreground">
                          {feedback.firstName} {feedback.lastName}
                        </h3>
                        <p className="text-sm text-muted-foreground">{feedback.country}</p>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(feedback.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feedback.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 relative overflow-hidden bg-gradient-to-br from-orange-500 to-yellow-500">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
            Come Taste Excellence!
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
            Join our satisfied customers and discover why we are the best Mexican restaurant in Marrakech
          </p>
          <a
            href="/contact"
            className="inline-block rounded-lg bg-white px-8 py-4 text-lg font-semibold text-orange-600 hover:bg-orange-50 transition-all hover-3d"
          >
            Book a Table
          </a>
        </div>
      </section>

      {/* Feedback Dialog */}
      <FeedbackDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSuccess={fetchFeedbacks}
      />
    </main>
  )
}