"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, ExternalLink, Zap } from "lucide-react"
import {
  heroContent,
  ctaButtons,
  featuresContent,
  pricingContent,
  codeDemoContent,
  apiDemoContent,
  footerContent,
  navItems,
} from "@/data/content"

export default function Home() {
  const [apiResult, setApiResult] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)

  const handleApiCall = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/express");
      const data = await response.json();
      setApiResult(data.message);
    } catch (error) {
      setApiResult(apiDemoContent.errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const primaryCta = ctaButtons.find((b) => b.variant === "primary")!
  const outlineCta = ctaButtons.find((b) => b.variant === "outline")!
  const logoNav = navItems.find((n) => n.label === "EdgeOne Pages")!
  const githubNav = navItems.find((n) => n.label === "GitHub")!

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a href={logoNav.href} target="_blank" rel="noopener noreferrer">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6rounded-full flex items-center justify-center">
                <img src="/eo-logo-blue.svg" alt="EdgeOne Pages" width={32} height={32} />
              </div>
              <h1 className="text-lg font-semibold">{logoNav.label}</h1>
            </div>
            </a>
            <a
              href={githubNav.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Hero Section */}
          <div className="space-y-4">
            <h1 className="text-5xl font-bold leading-tight">
              {heroContent.title}
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {heroContent.description}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href={primaryCta.href} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-[#1c66e5] hover:bg-[#1c66e5]/90 text-white px-8 py-3 text-lg cursor-pointer"
            >
              <Zap className="w-5 h-5 mr-2" />
              {primaryCta.label}
            </Button>
            </a>
            <a href={outlineCta.href} target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="lg"
              className="border-gray-600 hover:bg-gray-800 text-white px-8 py-3 text-lg cursor-pointer"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              {outlineCta.label}
            </Button>
            </a>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {featuresContent.map((feature) => (
              <Card key={feature.title} className="bg-gray-900 border-gray-700 text-left">
                <CardHeader>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pricing Section */}
          <div className="pt-8">
            <h2 className="text-3xl font-bold mb-8">Pricing Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingContent.map((plan) => (
                <Card
                  key={plan.name}
                  className={`bg-gray-900 border-gray-700 text-left ${
                    plan.highlighted ? "ring-2 ring-[#1c66e5]" : ""
                  }`}
                >
                  <CardHeader>
                    <CardTitle className="text-white">{plan.name}</CardTitle>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-white">{plan.price}</span>
                      <span className="text-gray-400">{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ul className="space-y-2">
                      {plan.features.map((feat) => (
                        <li key={feat} className="text-sm text-gray-300 flex items-center">
                          <span className="w-1.5 h-1.5 bg-[#1c66e5] rounded-full mr-2 shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full cursor-pointer ${
                        plan.highlighted
                          ? "bg-[#1c66e5] hover:bg-[#1c66e5]/90 text-white"
                          : "bg-gray-800 hover:bg-gray-700 text-white"
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Code Block */}
          <Card className="bg-gray-900 border-gray-700 text-left">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-mono text-gray-400">
                {codeDemoContent.filePath}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-sm text-gray-200 font-mono leading-relaxed">
                {codeDemoContent.code}
              </pre>
            </CardContent>
          </Card>

          {/* API Call Section */}
          <Card className="bg-gray-900 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <Button
                  onClick={handleApiCall}
                  disabled={isLoading}
                  className="bg-[#1c66e5] hover:bg-[#1c66e5]/90 text-white cursor-pointer"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  ) : (
                    <Play className="w-4 h-4 mr-2" />
                  )}
                  {apiDemoContent.buttonLabel}
                </Button>
                {apiResult && (
                  <div className="text-left">
                    <p className="text-sm text-gray-400 mb-2">{apiDemoContent.resultLabel}</p>
                    <p className="text-green-400 font-mono bg-gray-800 px-3 py-2 rounded">
                      {apiResult}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-gray-400">
            <p>{footerContent.text}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
