"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"
import { LoadingOverlay } from "@/components/loading-overlay"

interface SettingsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user?: { email: string; fullName: string }
}

export function SettingsModal({ open, onOpenChange, user }: SettingsModalProps) {
  const [fullName, setFullName] = useState(user?.fullName || "")
  const [email, setEmail] = useState(user?.email || "")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showSavingAnimation, setShowSavingAnimation] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)
    setLoading(true)

    try {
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

      const currentUser = JSON.parse(userStr)

      // Validate name
      if (!fullName.trim()) {
        setError("Full name is required")
        setLoading(false)
        return
      }

      // If password is being changed, validate it
      if (newPassword) {
        if (!currentPassword) {
          setError("Current password is required to change password")
          setLoading(false)
          return
        }
        if (newPassword.length < 6) {
          setError("New password must be at least 6 characters")
          setLoading(false)
          return
        }
        if (newPassword !== confirmPassword) {
          setError("New passwords do not match")
          setLoading(false)
          return
        }
      }

      // Update user data
      const updatedUser = {
        ...currentUser,
        fullName: fullName.trim(),
      }

      setLoading(false)
      setShowSavingAnimation(true)
      await new Promise((resolve) => setTimeout(resolve, 2000))

      localStorage.setItem("user", JSON.stringify(updatedUser))
      sessionStorage.setItem("user", JSON.stringify(updatedUser))

      console.log("[v0] Settings updated:", updatedUser)

      setSuccess(true)

      setTimeout(() => {
        setCurrentPassword("")
        setNewPassword("")
        setConfirmPassword("")
        setSuccess(false)
        setShowSavingAnimation(false)
        onOpenChange(false)
      }, 1000)
    } catch (err) {
      setError("Failed to update settings")
      console.error("[v0] Settings update error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <LoadingOverlay isVisible={showSavingAnimation} message="Saving your settings..." />

      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="animate-scale-in bg-white/95 backdrop-blur-sm max-w-md">
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Account Settings
            </DialogTitle>
            <DialogDescription>Manage your account information</DialogDescription>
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
                  Settings updated successfully!
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={loading}
                  className="transition-all duration-300 focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="space-y-2 animate-slide-in-up" style={{ animationDelay: "0.15s" }}>
                <label className="text-sm font-medium text-gray-700">Email</label>
                <Input value={email} disabled className="bg-gray-100 cursor-not-allowed" />
                <p className="text-xs text-gray-500">Email cannot be changed</p>
              </div>

              <div className="border-t pt-4 space-y-2 animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
                <h3 className="font-semibold text-gray-700">Change Password (Optional)</h3>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Current Password</label>
                  <Input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    disabled={loading}
                    placeholder="Enter current password"
                    className="transition-all duration-300 focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">New Password</label>
                  <Input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={loading}
                    placeholder="Enter new password"
                    className="transition-all duration-300 focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Confirm New Password</label>
                  <Input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={loading}
                    placeholder="Confirm new password"
                    className="transition-all duration-300 focus:ring-2 focus:ring-green-500"
                  />
                </div>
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
                  className="flex-1 gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 transition-all duration-300"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
