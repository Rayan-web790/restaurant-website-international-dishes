"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle, X, Send, Loader2 } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hello! I am the virtual assistant of Tacos aTable. How can I help you today?",
      sender: "bot",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const isValidQuestion = (message: string): boolean => {
    const lowerMessage = message.toLowerCase().trim()

    // Check if message is too short
    if (lowerMessage.length < 3) return false

    // List of valid keywords related to restaurant
    const validKeywords = [
      'menu', 'card', 'dish', 'eat', 'price', 'rate', 'cost', 'how much',
      'address', 'where', 'location', 'situated', 'find', 'hour', 'time',
      'open', 'close', 'reserv', 'table', 'contact', 'phone', 'call',
      'reach', 'taco', 'special', 'signature', 'gega', 'deliver',
      'takeaway', 'allergies', 'ingredient', 'halal', 'veggie', 'payment',
      'pay', 'card', 'cash', 'hello', 'hi', 'salam',
      'thanks', 'thank', 'shukran', 'group', 'event', 'party', 'birthday',
      'recommend', 'advice', 'best', 'popular', 'sandwich', 'nuggets',
      'cordon', 'bbq', 'mexico', 'chicken', 'meat', 'mixed', 'supreme', 'gringo',
      'help', 'assist', 'question', 'info', 'information', 'service'
    ]

    // Check if message contains at least one valid keyword
    return validKeywords.some(keyword => lowerMessage.includes(keyword))
  }

  const getResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()

    // Check if question is valid/logical
    if (!isValidQuestion(userMessage)) {
      return "I'm sorry, I don't quite understand your question. 🤔\n\nFor any question or assistance, do not hesitate to contact our restaurant directly:\n\n📞 Phone: 0776-617874\n\nWe are available daily from 11:30 AM to 12:30 AM to help you!"
    }

    // Menu / Carte
    if (message.includes("menu") || message.includes("card") || message.includes("dish") || message.includes("eat")) {
      return "Our menu includes:\n\n🌮 Mexican Tacos: Starting from 45 DHS\n🥪 Sandwiches: 45-65 DHS\n🍔 Gega Dishes: 65-80 DHS\n🍗 Sides: Nuggets, Onion Rings, Mozzarella Sticks\n\nWe offer over 30 varieties of tacos and sandwiches! Check our Menu page for all details."
    }

    // Prix
    if (message.includes("price") || message.includes("rate") || message.includes("cost") || message.includes("how much")) {
      return "Our rates:\n\n🌮 Tacos: 45-65 DHS\n🥪 Sandwiches: 45-65 DHS\n🍖 Gega (Signature dishes): 65-80 DHS\n🍟 Sides: 20-80 DHS\n\nOur tacos and sandwiches are available in 2 sizes. Excellent value for money!"
    }

    // Localisation
    if (message.includes("address") || message.includes("where") || message.includes("location") || message.includes("situated") || message.includes("find")) {
      return "📍 We are located at:\n\nEL MARWA Residence\n47 Loubnane Street\nMarrakesh 40000, Morocco\n\nEasy access in the heart of Marrakech! Come visit us to discover our Mexican specialties."
    }

    // Horaires
    if (message.includes("hour") || message.includes("time") || message.includes("open") || message.includes("close")) {
      return "🕐 Our opening hours:\n\n✅ Every day of the week\n⏰ 11:30 AM – 12:30 AM (half past midnight)\n\nWe are open 7 days a week to satisfy your Mexican food cravings at any time!"
    }

    // Réservation
    if (message.includes("reserv") || message.includes("table") || message.includes("book")) {
      return "To book a table:\n\n📞 Call us: 0776-617874\n💻 Use our online form\n\nWe accept reservations for:\n• Tables of 2 to 8+ people\n• Groups and events\n• Takeaway orders\n\nWould you like to be redirected to our reservation form?"
    }

    // Contact
    if (message.includes("contact") || message.includes("phone") || message.includes("call") || message.includes("reach")) {
      return "📞 Phone: 0776-617874\n📧 Email: contact@tacosomexico.ma\n📍 Address: EL MARWA Residence, 47 Loubnane Street, Marrakesh\n\nWe are available daily from 11:30 AM to 12:30 AM. Don't hesitate to call us!"
    }

    // Tacos spécifiques
    if (message.includes("taco")) {
      return "Our most popular tacos:\n\n🌟 O'Supreme: 50-60 DHS\n🔥 O'Gringo: 50-60 DHS\n🧀 O'Gourmet: 50-60 DHS\n bacon O'BBQ: 65 DHS\n🌶️ O'Mexico (signature): 65 DHS\n\nAll prepared with fresh and authentic ingredients! Choice of meats: chicken, ground beef, mixed, tenders, cordon bleu..."
    }

    // Spécialités
    if (message.includes("special") || message.includes("signature") || message.includes("gega")) {
      return "Our GEGA dishes (Signature):\n\n⭐ Chicken Gega: 65-75 DHS\n⭐ Ground Beef Gega: 65-75 DHS\n⭐ Nuggets Gega: 70-80 DHS\n⭐ Cordon Bleu Gega: 70-80 DHS\n⭐ Mixed Gega: 70-80 DHS\n\nGenerous portions with explosive flavors!"
    }

    // Livraison
    if (message.includes("livrai") || message.includes("deliver") || message.includes("takeaway")) {
      return "🍕 Service available:\n\n✅ Takeaway\n✅ Order on-site\n\nFor takeaway orders, call us at 0776-617874 or come directly to the restaurant. Your order will be ready quickly!"
    }

    // Ingrédients / Allergies
    if (message.includes("allergies") || message.includes("ingredient") || message.includes("halal") || message.includes("veggie")) {
      return "🥗 Regarding our ingredients:\n\nWe use fresh and top quality ingredients. For any questions about allergies or special diets, feel free to:\n\n📞 Call us: 0776-617874\n💬 Mention your needs when booking\n\nOur team will be happy to advise you!"
    }

    // Paiement
    if (message.includes("payment") || message.includes("pay") || message.includes("card") || message.includes("cash")) {
      return "💳 Accepted payment methods:\n\n✅ Cash\n✅ Bank cards\n\nAll common payment methods are accepted for your convenience!"
    }

    // Salutations
    if (message.includes("hello") || message.includes("hi") || message.includes("bonjour") || message.includes("hi") || message.includes("salam")) {
      return "Hello! 🌮 Welcome to Tacos aTable!\n\nHow can I help you?\n\n• Consult the menu\n• Know our rates\n• Book a table\n• Our hours and location\n• Any other question\n\nDon't hesitate to ask me your questions!"
    }

    // Remerciements
    if (message.includes("thanks") || message.includes("thank") || message.includes("shukran")) {
      return "You're welcome! 😊 It's a pleasure to help you!\n\nDon't hesitate if you have other questions. We look forward to seeing you at Tacos aTable! 🌮✨"
    }

    // Au revoir
    if (message.includes("bye") || message.includes("goodbye") || message.includes("tchao") || message.includes("adieu")) {
      return "Goodbye and see you soon at Tacos aTable! 🌮\n\nWe hope to see you very soon to taste our Mexican specialties! Have a great day! 👋"
    }

    // Groupe / Événement
    if (message.includes("group") || message.includes("event") || message.includes("party") || message.includes("birthday")) {
      return "🎉 Nominations for groups:\n\nWe welcome with pleasure:\n• Groups of friends\n• Corporate events\n• Birthdays\n• Family celebrations\n\nFor groups of 8+ people, call us at 0776-617874 for optimal organization!"
    }

    // Recommandations
    if (message.includes("recommend") || message.includes("advice") || message.includes("best") || message.includes("popular")) {
      return "🌟 Our bestsellers:\n\n1. O'aTable (our signature): 65 DHS\n2. Chicken Gega: 65-75 DHS\n3. O'Supreme: 50-60 DHS\n4. American Sandwich: 55-65 DHS\n5. O'Gringo: 50-60 DHS\n\nAll our customers love these dishes! Impossible to go wrong! 😋"
    }

    // Réponse par défaut pour questions non comprises
    return "I'm not sure I understand your question correctly. 🤔\n\nFor personalized assistance, feel free to contact us directly:\n\n📞 Phone: 0776-617874\n\nWe are available daily from 11:30 AM to 12:30 AM!\n\nOr ask me a question about:\n🍽️ Menu and prices\n📍 Location and hours\n📞 Table reservation"
  }

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getResponse(inputValue),
        sender: "bot",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full shadow-2xl hover-3d bg-orange-600 hover:bg-orange-700"
        >
          <MessageCircle className="h-7 w-7" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 z-50 flex h-[600px] w-[400px] flex-col shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b bg-orange-600 p-4 text-primary-foreground rounded-t-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Tacos aTable Assistant</h3>
                <p className="text-xs opacity-90">Online</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${message.sender === "user"
                    ? "bg-orange-600 text-primary-foreground"
                    : "bg-white border shadow-sm"
                    }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {message.timestamp.toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border shadow-sm rounded-2xl px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-orange-600" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t p-4 bg-white rounded-b-lg">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                size="icon"
                disabled={!inputValue.trim() || isTyping}
                className="hover-3d bg-orange-600 hover:bg-orange-700"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  )
}