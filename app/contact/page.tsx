"use client"

import { useState, useEffect } from "react"
import { Sun, Moon, Mail, Phone, MapPin, MessageCircle } from "lucide-react"
import Image from "next/image"

export default function Contact() {
  const [theme, setTheme] = useState<"light" | "dark">("dark")

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setTheme("dark")
      document.documentElement.classList.add("dark")
    } else {
      setTheme("light")
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)

    if (newTheme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark" ? "bg-black text-white" : "bg-gray-50 text-black"
      }`}
    >
      {/* Navigation */}
      <nav
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          theme === "dark"
            ? "bg-black/90 backdrop-blur-md border-gray-800"
            : "bg-white/90 backdrop-blur-md border-gray-200"
        } border-b`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center pt-2">
            <Image
              src={theme === "dark" ? "/relicon-logo-full.png" : "/relicon-logo-full-dark.png"}
              alt="Relicon"
              width={320}
              height={96}
              className="h-32 w-auto"
            />
          </a>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors ${
              theme === "dark" ? "hover:bg-gray-800" : "hover:bg-gray-100"
            }`}
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Contact Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className={`text-xl ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
            Get in touch with the Relicon team
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-12">
            {/* Email Addresses */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Mail className="h-6 w-6 mr-3" />
                Email Us
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="font-semibold">General Inquiries</div>
                  <a href="mailto:info@relicon.co" className="text-[#E50914] hover:underline">
                    info@relicon.co
                  </a>
                </div>
                <div>
                  <div className="font-semibold">Team & Careers</div>
                  <a href="mailto:team@relicon.co" className="text-[#E50914] hover:underline">
                    team@relicon.co
                  </a>
                </div>
                <div>
                  <div className="font-semibold">Product Support</div>
                  <a href="mailto:product@relicon.co" className="text-[#E50914] hover:underline">
                    product@relicon.co
                  </a>
                </div>
                <div>
                  <div className="font-semibold">Customer Success</div>
                  <a href="mailto:customer@relicon.co" className="text-[#E50914] hover:underline">
                    customer@relicon.co
                  </a>
                </div>
                <div>
                  <div className="font-semibold">Partnerships & Business</div>
                  <a href="mailto:partnership@relicon.co" className="text-[#E50914] hover:underline">
                    partnership@relicon.co
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Phone className="h-6 w-6 mr-3" />
                Call Us
              </h2>
              <div>
                <div className="font-semibold">Phone Support</div>
                <div className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>+1 (Coming Soon)</div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <MessageCircle className="h-6 w-6 mr-3" />
                Follow Us
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="text-[#E50914] hover:underline font-medium">
                  Twitter @relicon
                </a>
                <a href="#" className="text-[#E50914] hover:underline font-medium">
                  LinkedIn Relicon
                </a>
                <a href="#" className="text-[#E50914] hover:underline font-medium">
                  Instagram @relicon
                </a>
                <a href="#" className="text-[#E50914] hover:underline font-medium">
                  YouTube Relicon
                </a>
              </div>
            </div>
          </div>

          {/* Location & Map */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <MapPin className="h-6 w-6 mr-3" />
              Future Headquarters
            </h2>
            <div className="mb-6">
              <div className="font-semibold text-xl">San Francisco, CA</div>
              <p className={`mt-2 italic ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                We're planning to establish our headquarters in San Francisco. Stay tuned for updates!
              </p>
            </div>

            {/* Simple Map Placeholder */}
            <div
              className={`w-full h-64 rounded-lg flex items-center justify-center ${
                theme === "dark" ? "bg-gray-800 border border-gray-700" : "bg-gray-200 border border-gray-300"
              }`}
            >
              <div className="text-center">
                <MapPin className="h-12 w-12 mx-auto mb-2 text-[#E50914]" />
                <div className="font-semibold">San Francisco Bay Area</div>
                <div className={`text-sm ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>Future Location</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        className={`py-2 border-t transition-colors duration-300 ${
          theme === "dark" ? "bg-black border-gray-800" : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <Image
            src={theme === "dark" ? "/relicon-logo-full.png" : "/relicon-logo-full-dark.png"}
            alt="Relicon"
            width={320}
            height={96}
            className="h-36 w-auto mb-1"
          />
          <p className={`text-sm text-center ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
            © 2025 Relicon. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
