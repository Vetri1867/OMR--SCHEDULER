"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Loader2 } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      // Get all users from localStorage (for demo - in production use Supabase)
      const users = JSON.parse(localStorage.getItem("users") || "[]")

      // Find user with matching email and password
      const user = users.find((u: { email: string; password: string }) => u.email === email && u.password === password)

      if (!user) {
        setError("Invalid email or password")
        setLoading(false)
        return
      }

      const userData = { email: user.email, id: user.id, fullName: user.fullName }
      localStorage.setItem("user", JSON.stringify(userData))
      sessionStorage.setItem("user", JSON.stringify(userData))

      console.log("[v0] User logged in:", userData)

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (err) {
      setError("An error occurred during login")
      console.error("[v0] Login error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-0 shadow-2xl animate-slide-in-down bg-white/95 backdrop-blur-sm">
      <CardHeader className="space-y-2 text-center pb-2">
        <div className="animate-scale-in flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg">OMR</span>
          </div>
        </div>
        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          OMR Scheduler
        </CardTitle>
        <CardDescription className="text-gray-600">Sign in to your account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive" className="animate-slide-in-up bg-red-50 border-red-200">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              className="transition-all duration-300 focus:ring-2 focus:ring-blue-500 border-gray-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              className="transition-all duration-300 focus:ring-2 focus:ring-blue-500 border-gray-200"
            />
          </div>

          <Button
            type="submit"
            className="w-full gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
            disabled={loading}
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">New user?</span>
          </div>
        </div>

        <Link href="/signup">
          <Button
            variant="outline"
            className="w-full bg-transparent hover:bg-gray-50 border-gray-300 text-gray-700 transition-all duration-300"
          >
            Create an account
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
