"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, ArrowRight, Brain, Rocket, Target, Play, TrendingUp, Users, CheckCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("dark")
  const [email, setEmail] = useState("")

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

  const handleWaitlistClick = () => {
    window.location.href = "/waitlist"
  }

  const benefits = [
    {
      icon: Brain,
      title: "Relicon Intelligence",
      description: "Learns your brand, grows with you, becomes your lifelong marketing team",
    },
    {
      icon: Play,
      title: "Hyperpersonalized Ads",
      description: "Every video crafted specifically for your brand and audience psychology",
    },
    {
      icon: TrendingUp,
      title: "Evolves Daily",
      description: "Gets smarter from billions of data points across all users",
    },
    {
      icon: Target,
      title: "Guaranteed Results",
      description: "Built to convert, not just create pretty videos",
    },
  ]

  return (
    <div className="min-h-screen transition-colors duration-300">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-sm bg-white/90 dark:bg-black/90 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 pt-2">
            <div className="flex items-center">
              <Image
                src={theme === "dark" ? "/relicon-logo-full.png" : "/relicon-logo-full-dark.png"}
                alt="Relicon"
                width={400}
                height={120}
                className="h-32 w-auto"
              />
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#benefits" className="hover:text-[#E50914] transition-colors font-medium">
                How It Works
              </a>
              <a href="#pricing" className="hover:text-[#E50914] transition-colors font-medium">
                Pricing
              </a>
              <a href="#faq" className="hover:text-[#E50914] transition-colors font-medium">
                FAQ
              </a>
              <a href="/contact" className="hover:text-[#E50914] transition-colors font-medium">
                Contact Us
              </a>
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-gray-800 dark:hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 bg-gray-100 dark:bg-black text-gray-900 dark:text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Influence, Engineered.</h1>
          <p className="text-xl md:text-2xl text-gray-900 dark:text-white mb-8 max-w-3xl mx-auto">
            Relicon fuses technology and psychology to create short-form ads that captivate and convert - no guesswork,
            just results. It knows exactly what works.
          </p>

          <div className="mb-8">
            <Button
              onClick={handleWaitlistClick}
              size="lg"
              className="bg-[#E50914] hover:bg-[#B8070F] text-white px-8 py-3 text-lg font-medium transition-all duration-200 hover:scale-105"
            >
              Join Waitlist
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400">Limited pilot spots at $79/month</p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-32 px-6 lg:px-8 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Stop Wasting Money</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Every dollar you spend on agencies that don't deliver is a dollar stolen from your growth. Feel the
            difference of guaranteed results.
          </p>
          <div className="grid md:grid-cols-2 gap-20">
            <div className="p-8 bg-gray-100 dark:bg-black rounded-2xl border border-gray-300 dark:border-gray-800">
              <X className="h-12 w-12 text-[#E50914] mb-6 mx-auto" />
              <h3 className="text-2xl font-bold mb-4">Agencies & Freelancers</h3>
              <ul className="text-left space-y-3">
                <li>• $3K-$10K+ monthly fees</li>
                <li>• Zero guarantees</li>
                <li>• Slow, generic work</li>
                <li>• You're gambling</li>
              </ul>
            </div>
            <div className="p-8 bg-[#E50914] text-white rounded-2xl">
              <CheckCircle className="h-12 w-12 text-white mb-6 mx-auto" />
              <h3 className="text-2xl font-bold mb-4">Relicon</h3>
              <ul className="text-left space-y-3">
                <li>• $79/month (pilot pricing)</li>
                <li>• Performance guaranteed</li>
                <li>• Works 24/7</li>
                <li>• Learns you, grows with you</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 lg:px-8 bg-gray-50 dark:bg-black text-gray-900 dark:text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple Pricing</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            No hidden fees. No surprises. Just the power to transform your business at a price that makes sense.
          </p>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl border-2 border-gray-300 dark:border-gray-700">
              <h3 className="text-2xl font-bold mb-4">Enterprise</h3>
              <div className="text-4xl font-bold mb-6">
                $2,000<span className="text-lg text-gray-500">/month</span>
              </div>
              <ul className="space-y-2 mb-6">
                <li>• Unlimited ads</li>
                <li>• Priority support</li>
                <li>• Custom integrations</li>
                <li>• Dedicated manager</li>
              </ul>
              <Button variant="outline" className="w-full bg-transparent">
                Contact Sales
              </Button>
            </div>
            <div className="p-8 bg-[#E50914] text-white rounded-2xl border-2 border-[#E50914] relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-black text-white px-4 py-1 rounded-full text-sm font-medium">
                LIMITED TIME
              </div>
              <h3 className="text-2xl font-bold mb-4">Pilot Program</h3>
              <div className="mb-6">
                <div className="text-2xl line-through text-red-200 mb-1">$199/month</div>
                <div className="text-4xl font-bold">
                  $79<span className="text-lg">/month</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li>• Unlimited hyperpersonalized video ads</li>
                <li>• 24/7 intelligent optimization</li>
                <li>• Advanced performance analytics</li>
                <li>• Direct founder support</li>
                <li>• Lifetime $79 pricing lock</li>
                <li>• 30-day money-back guarantee</li>
                <li>• Priority feature access</li>
                <li>• Multi-platform deployment</li>
              </ul>
              <Button
                variant="outline"
                className="w-full bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#E50914]"
                onClick={handleWaitlistClick}
              >
                Join Pilot Program
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-32 px-6 lg:px-8 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Relicon Intelligence</h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto">
              Experience the power of having a marketing genius that never sleeps, never quits, and only gets smarter.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group p-8 bg-gray-100 dark:bg-black rounded-2xl border border-gray-300 dark:border-gray-800 hover:border-[#E50914] transition-all duration-300 hover:-translate-y-1"
              >
                <benefit.icon className="h-12 w-12 text-[#E50914] mb-6" />
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-8 bg-gray-50 dark:bg-black text-gray-900 dark:text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Built For</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            If you're tired of throwing money at marketing that doesn't work, you've found your solution.
          </p>
          <div className="grid md:grid-cols-3 gap-16">
            <div className="p-6">
              <Users className="h-12 w-12 text-[#E50914] mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-4">DTC Brands</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Direct-to-consumer brands ready to scale with ads that actually convert
              </p>
            </div>
            <div className="p-6">
              <Rocket className="h-12 w-12 text-[#E50914] mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-4">Ecom & Dropshipping</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Online stores tired of wasting money on agencies that don't deliver
              </p>
            </div>
            <div className="p-6">
              <TrendingUp className="h-12 w-12 text-[#E50914] mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-4">Growth-Focused SMBs</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Small to mid-sized businesses ready for intelligent advertising
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-8 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Revolutionizing Advertising</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            We didn't just build another tool. We engineered the future of advertising intelligence.
          </p>
          <div className="bg-gray-100 dark:bg-black p-8 rounded-2xl border border-gray-300 dark:border-gray-800">
            <p className="text-lg text-gray-600 dark:text-gray-300 italic">
              "After burning $50K+ on agencies with zero results, we built our own solution. Now it's yours."
            </p>
            <div className="mt-6">
              <div className="font-bold">Relicon Founding Team</div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Placeholder */}
      <section className="py-24 px-6 lg:px-8 bg-gray-50 dark:bg-black text-gray-900 dark:text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-8">Trusted by leading brands</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 bg-gray-300 dark:bg-gray-700 rounded flex items-center justify-center">
                <span className="text-sm font-medium">Logo {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-32 px-6 lg:px-8 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">FAQ</h2>
          <p className="text-xl text-center mb-16 max-w-2xl mx-auto">
            Everything you need to know about joining the advertising revolution.
          </p>
          <div className="space-y-12">
            <div className="border-b border-gray-300 dark:border-gray-700 pb-8">
              <h3 className="text-xl font-bold mb-4">How is this different from agencies?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Agencies charge $3K-$10K+ with zero guarantees. Relicon costs $79/month, works 24/7, and gets smarter
                every day.
              </p>
            </div>
            <div className="border-b border-gray-300 dark:border-gray-700 pb-8">
              <h3 className="text-xl font-bold mb-4">What if it doesn't work?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                30-day money-back guarantee. If you don't see better results, we refund everything.
              </p>
            </div>
            <div className="border-b border-gray-300 dark:border-gray-700 pb-8">
              <h3 className="text-xl font-bold mb-4">How fast will I see results?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Most clients see improved performance within 7 days. Relicon starts working immediately.
              </p>
            </div>
            <div className="border-b border-gray-300 dark:border-gray-700 pb-8">
              <h3 className="text-xl font-bold mb-4">Is $79 really lifetime?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Yes. Pilot members lock in $79 forever. Our way of rewarding early believers.
              </p>
            </div>
            <div className="pb-8">
              <h3 className="text-xl font-bold mb-4">Which platforms?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Facebook, Instagram, TikTok, YouTube Shorts. More platforms added based on demand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 lg:px-8 bg-[#E50914]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Get Your AI CMO</h2>
          <p className="text-xl text-red-100 mb-12 max-w-2xl mx-auto">
            Join the pilot. Lock in $79/month forever. Start winning.
          </p>
          <Button
            onClick={handleWaitlistClick}
            size="lg"
            variant="outline"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#E50914] px-8 py-3 text-lg font-medium transition-all duration-200"
          >
            Join Waitlist
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-2 px-6 lg:px-8 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-black text-gray-900 dark:text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-2 md:mb-0">
              <Image
                src={theme === "dark" ? "/relicon-logo-full.png" : "/relicon-logo-full-dark.png"}
                alt="Relicon"
                width={400}
                height={120}
                className="h-36 w-auto"
              />
            </div>

            <div className="flex items-center space-x-8 mb-1 md:mb-0">
              <a href="#benefits" className="hover:text-[#E50914] transition-colors">
                How It Works
              </a>
              <a href="#pricing" className="hover:text-[#E50914] transition-colors">
                Pricing
              </a>
              <a href="#faq" className="hover:text-[#E50914] transition-colors">
                FAQ
              </a>
              <a href="#" className="hover:text-[#E50914] transition-colors">
                Privacy
              </a>
            </div>

            <div className="text-sm">© 2025 Relicon. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
