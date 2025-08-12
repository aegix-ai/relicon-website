"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Moon, Sun, ArrowLeft, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function WaitlistPage() {
  const [isDark, setIsDark] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    website: "",
    monthlyAdSpend: "",
    additionalInfo: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    if (!isDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log("Waitlist signup:", formData)
    setIsSubmitted(true)
  }

  const goBack = () => {
    window.history.back()
  }

  if (isSubmitted) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center px-6 lg:px-8 ${isDark ? "dark bg-black text-white" : "bg-black text-white"}`}
      >
        <div className="max-w-md mx-auto text-center">
          <CheckCircle className="h-16 w-16 text-[#E50914] mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">You're on the list!</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Thanks for joining the Relicon pilot program. We'll be in touch soon with next steps.
          </p>
          <Button
            onClick={goBack}
            variant="outline"
            className="border-[#E50914] text-[#E50914] hover:bg-[#E50914] hover:text-white bg-transparent"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${isDark ? "dark bg-black text-white" : "bg-gray-50 text-black"}`}
    >
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-sm bg-white/80 dark:bg-black/80 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between pt-2">
            <div className="flex items-center">
              <img
                src={isDark ? "/relicon-logo-full.png" : "/relicon-logo-full-dark.png"}
                alt="Relicon"
                width={540}
                height={150}
                className="h-32 w-auto"
              />
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Waitlist Form */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Join the Pilot Program</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Get lifetime access to Relicon for just $79/month. Limited spots available.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full"
                />
              </div>
              <div>
                <label htmlFor="business" className="block text-sm font-medium mb-2">
                  Business Name *
                </label>
                <Input
                  id="business"
                  name="business"
                  type="text"
                  required
                  value={formData.business}
                  onChange={handleInputChange}
                  placeholder="Your Company"
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address *
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@company.com"
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-medium mb-2">
                Website (Optional)
              </label>
              <Input
                id="website"
                name="website"
                type="url"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="https://yourcompany.com"
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="monthlyAdSpend" className="block text-sm font-medium mb-2">
                Monthly Ad Spend (Optional)
              </label>
              <Input
                id="monthlyAdSpend"
                name="monthlyAdSpend"
                type="text"
                value={formData.monthlyAdSpend}
                onChange={handleInputChange}
                placeholder="$5,000"
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="additionalInfo" className="block text-sm font-medium mb-2">
                Tell us about your business (Optional)
              </label>
              <Textarea
                id="additionalInfo"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleInputChange}
                placeholder="What products do you sell? What's your biggest challenge with video ads?"
                rows={4}
                className="w-full"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="button"
                onClick={goBack}
                variant="outline"
                className="flex-1 border-gray-300 dark:border-gray-600 bg-transparent"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button type="submit" className="flex-1 bg-[#E50914] hover:bg-[#B8070F] text-white">
                Join Pilot Program
              </Button>
            </div>
          </form>

          <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
            <h3 className="font-bold mb-4">What happens next?</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>• We'll review your application within 24 hours</li>
              <li>• Selected pilot users get onboarded immediately</li>
              <li>• Lock in $79/month pricing for life</li>
              <li>• Start seeing results within the first week</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
