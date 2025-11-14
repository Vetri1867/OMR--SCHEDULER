"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"
import { LoadingOverlay } from "@/components/loading-overlay"

interface CreateScheduleModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onScheduleCreated?: () => void
}

export function CreateScheduleModal({ open, onOpenChange, onScheduleCreated }: CreateScheduleModalProps) {
  const [examName, setExamName] = useState("")
  const [examDate, setExamDate] = useState("")
  const [examTime, setExamTime] = useState("")
  const [examDuration, setExamDuration] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showCreatingAnimation, setShowCreatingAnimation] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)
    setLoading(true)

    try {
      // Validate fields
      if (!examName.trim()) {
        setError("Exam name is required")
        setLoading(false)
        return
      }
      if (!examDate) {
        setError("Exam date is required")
        setLoading(false)
        return
      }
      if (!examTime) {
        setError("Exam time is required")
        setLoading(false)
        return
      }
      if (!examDuration) {
        setError("Exam duration is required")
        setLoading(false)
        return
      }

      // Get current user
      let userStr = localStorage.getItem("user")
      if (!userStr) {
        userStr = sessionStorage.getItem("user")
      }

      if (!userStr) {
        setError("User not authenticated")
        setLoading(false)
        return
      }

      const user = JSON.parse(userStr)

      // Create schedule object
      const schedule = {
        id: Date.now().toString(),
        userId: user.id,
        examName: examName.trim(),
        examDate,
        examTime,
        examDuration,
        createdAt: new Date().toISOString(),
      }

      // Get existing schedules
      const schedules = JSON.parse(localStorage.getItem("schedules") || "[]")

      // Add new schedule
      schedules.push(schedule)
      localStorage.setItem("schedules", JSON.stringify(schedules))

      console.log("[v0] Schedule created:", schedule)

      setLoading(false)
      setShowCreatingAnimation(true)
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setSuccess(true)

      // Reset form
      setTimeout(() => {
        setExamName("")
        setExamDate("")
        setExamTime("")
        setExamDuration("")
        setSuccess(false)
        setShowCreatingAnimation(false)
        onOpenChange(false)
        onScheduleCreated?.()
      }, 1000)
    } catch (err) {
      setError("Failed to create schedule")
      console.error("[v0] Schedule creation error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <LoadingOverlay isVisible={showCreatingAnimation} message="Creating your schedule..." />

      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="animate-scale-in bg-white/95 backdrop-blur-sm">
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-2xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Create Exam Schedule
            </DialogTitle>
            <DialogDescription>Add details for your upcoming exam</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4 animate-slide-in-up">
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
                  Schedule created successfully!
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
                <label className="text-sm font-medium text-gray-700">Exam Name</label>
                <Input
                  placeholder="e.g., Mathematics Final"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  disabled={loading}
                  className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: "0.15s" }}>
                <label className="text-sm font-medium text-gray-700">Exam Date</label>
                <Input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  disabled={loading}
                  className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
                <label className="text-sm font-medium text-gray-700">Exam Time</label>
                <Input
                  type="time"
                  value={examTime}
                  onChange={(e) => setExamTime(e.target.value)}
                  disabled={loading}
                  className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: "0.25s" }}>
                <label className="text-sm font-medium text-gray-700">Duration (minutes)</label>
                <Input
                  type="number"
                  placeholder="e.g., 180"
                  value={examDuration}
                  onChange={(e) => setExamDuration(e.target.value)}
                  disabled={loading}
                  className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-4 animate-slide-in-up" style={{ animationDelay: "0.3s" }}>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  disabled={loading}
                  className="flex-1 transition-all duration-300"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {loading ? "Creating..." : "Create Schedule"}
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
