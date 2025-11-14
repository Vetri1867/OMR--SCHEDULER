"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"

interface ValidationIssue {
  field: string
  message: string
}

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [error, setError] = useState("")
  const [issues, setIssues] = useState<ValidationIssue[]>([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const validateSignup = (): ValidationIssue[] => {
    const validationIssues: ValidationIssue[] = []

    // Name validation
    if (!fullName.trim()) {
      validationIssues.push({ field: "name", message: "Full name is required" })
    } else if (fullName.trim().length < 2) {
      validationIssues.push({ field: "name", message: "Full name must be at least 2 characters" })
    }

    // Email validation
    if (!email.trim()) {
      validationIssues.push({ field: "email", message: "Email is required" })
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      validationIssues.push({ field: "email", message: "Invalid email format" })
    }

    // Password validation
    if (!password) {
      validationIssues.push({ field: "password", message: "Password is required" })
    } else if (password.length < 6) {
      validationIssues.push({ field: "password", message: "Password must be at least 6 characters" })
    } else if (!/[A-Z]/.test(password)) {
      validationIssues.push({ field: "password", message: "Password must contain at least one uppercase letter" })
    } else if (!/[0-9]/.test(password)) {
      validationIssues.push({ field: "password", message: "Password must contain at least one number" })
    }

    // Confirm password validation
    if (!confirmPassword) {
      validationIssues.push({ field: "confirmPassword", message: "Please confirm your password" })
    } else if (password !== confirmPassword) {
      validationIssues.push({ field: "confirmPassword", message: "Passwords do not match" })
    }

    // Check if email already exists
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    if (users.some((u: { email: string }) => u.email === email)) {
      validationIssues.push({ field: "email", message: "Email already registered" })
    }

    return validationIssues
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIssues([])
    setLoading(true)
    setSuccess(false)

    try {
      // Validate signup
      const validationIssues = validateSignup()

      if (validationIssues.length > 0) {
        setIssues(validationIssues)
        setLoading(false)
        return
      }

      // Get existing users
      const users = JSON.parse(localStorage.getItem("users") || "[]")

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        fullName,
        email,
        password,
        createdAt: new Date().toISOString(),
      }

      // Add user to list
      users.push(newUser)
      localStorage.setItem("users", JSON.stringify(users))

      console.log("[v0] User registered:", { email, fullName, id: newUser.id })

      setSuccess(true)

      // Auto-login the new user
      const userData = { email: newUser.email, id: newUser.id, fullName: newUser.fullName }
      localStorage.setItem("user", JSON.stringify(userData))
      sessionStorage.setItem("user", JSON.stringify(userData))

      // Redirect after a brief delay to show success
      setTimeout(() => {
        router.push("/dashboard")
      }, 1000)
    } catch (err) {
      setError("An error occurred during signup")
      console.error("[v0] Signup error:", err)
    } finally {
      setLoading(false)
    }
  }

  const getFieldIssues = (field: string) => issues.filter((issue) => issue.field === field)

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
        <CardDescription className="text-gray-600">Create your account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive" className="animate-slide-in-up bg-red-50 border-red-200">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="bg-green-50 border-green-200 animate-slide-in-up">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800 font-semibold">
              Account created successfully! Redirecting...
            </AlertDescription>
          </Alert>
        )}

        {issues.length > 0 && (
          <Alert variant="destructive" className="bg-red-50 animate-slide-in-up border-red-200">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <div className="font-semibold mb-2">Signup issues found:</div>
              <ul className="list-disc pl-5 space-y-1">
                {issues.map((issue, idx) => (
                  <li key={idx} className="text-sm">
                    {issue.message}
                  </li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
          <div className="space-y-2">
            <label htmlFor="fullName" className="text-sm font-medium text-gray-700">
              Full Name
            </label>
            <Input
              id="fullName"
              type="text"
              placeholder="John Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={loading}
              className={`transition-all duration-300 focus:ring-2 focus:ring-blue-500 border-gray-200 ${getFieldIssues("name").length > 0 ? "border-red-500 focus:ring-red-500" : ""}`}
            />
            {getFieldIssues("name").length > 0 && (
              <p className="text-xs text-red-500 animate-slide-in-up">{getFieldIssues("name")[0].message}</p>
            )}
          </div>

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
              disabled={loading}
              className={`transition-all duration-300 focus:ring-2 focus:ring-blue-500 border-gray-200 ${getFieldIssues("email").length > 0 ? "border-red-500 focus:ring-red-500" : ""}`}
            />
            {getFieldIssues("email").length > 0 && (
              <p className="text-xs text-red-500 animate-slide-in-up">{getFieldIssues("email")[0].message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="Min 6 chars, 1 uppercase, 1 number"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className={`transition-all duration-300 focus:ring-2 focus:ring-blue-500 border-gray-200 ${getFieldIssues("password").length > 0 ? "border-red-500 focus:ring-red-500" : ""}`}
            />
            {getFieldIssues("password").length > 0 && (
              <p className="text-xs text-red-500 animate-slide-in-up">{getFieldIssues("password")[0].message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              className={`transition-all duration-300 focus:ring-2 focus:ring-blue-500 border-gray-200 ${getFieldIssues("confirmPassword").length > 0 ? "border-red-500 focus:ring-red-500" : ""}`}
            />
            {getFieldIssues("confirmPassword").length > 0 && (
              <p className="text-xs text-red-500 animate-slide-in-up">{getFieldIssues("confirmPassword")[0].message}</p>
            )}
          </div>

          {password && (
            <div className="space-y-2 text-xs animate-scale-in bg-gray-50 p-3 rounded-lg border border-gray-200">
              <div
                className={`flex items-center gap-2 transition-colors duration-300 ${password.length >= 6 ? "text-green-600" : "text-gray-500"}`}
              >
                <CheckCircle className="w-3 h-3" />
                At least 6 characters
              </div>
              <div
                className={`flex items-center gap-2 transition-colors duration-300 ${/[A-Z]/.test(password) ? "text-green-600" : "text-gray-500"}`}
              >
                <CheckCircle className="w-3 h-3" />
                One uppercase letter
              </div>
              <div
                className={`flex items-center gap-2 transition-colors duration-300 ${/[0-9]/.test(password) ? "text-green-600" : "text-gray-500"}`}
              >
                <CheckCircle className="w-3 h-3" />
                One number
              </div>
            </div>
          )}

          <Button
            type="submit"
            className="w-full gap-2 mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
            disabled={loading}
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Already have an account?</span>
          </div>
        </div>

        <Link href="/login">
          <Button
            variant="outline"
            className="w-full bg-transparent hover:bg-gray-50 border-gray-300 text-gray-700 transition-all duration-300"
          >
            Sign In
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
