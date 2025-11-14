"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, Calendar, Settings, TrendingUp, Trash2 } from "lucide-react"
import { OMRLoader } from "@/components/omr-loader"
import { CreateScheduleModal } from "@/components/create-schedule-modal"
import { SettingsModal } from "@/components/settings-modal"
import { LoadingOverlay } from "@/components/loading-overlay"

interface User {
  email: string
  id: string
  fullName: string
}

interface Schedule {
  id: string
  userId: string
  examName: string
  examDate: string
  examTime: string
  examDuration: string
  createdAt: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [schedules, setSchedules] = useState<Schedule[]>([])
  const [loading, setLoading] = useState(true)
  const [createScheduleOpen, setCreateScheduleOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [isCreatingSchedule, setIsCreatingSchedule] = useState(false)
  const [isOpeningSettings, setIsOpeningSettings] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const loadSchedules = () => {
    if (!user) return
    const allSchedules = JSON.parse(localStorage.getItem("schedules") || "[]")
    const userSchedules = allSchedules.filter((s: Schedule) => s.userId === user.id)
    setSchedules(userSchedules)
  }

  const handleDeleteSchedule = (scheduleId: string) => {
    const allSchedules = JSON.parse(localStorage.getItem("schedules") || "[]")
    const filtered = allSchedules.filter((s: Schedule) => s.id !== scheduleId)
    localStorage.setItem("schedules", JSON.stringify(filtered))
    loadSchedules()
  }

  useEffect(() => {
    let userStr = localStorage.getItem("user")
    if (!userStr) {
      userStr = sessionStorage.getItem("user")
    }

    console.log("[v0] Dashboard - Checking auth:", { userStr, found: !!userStr })

    if (!userStr) {
      console.log("[v0] No user found, redirecting to login")
      router.push("/login")
      return
    }

    try {
      const userData = JSON.parse(userStr)
      setUser(userData)
      console.log("[v0] User authenticated:", userData.email)
    } catch (err) {
      console.error("[v0] Error parsing user data:", err)
      router.push("/login")
    } finally {
      setLoading(false)
    }
  }, [router])

  useEffect(() => {
    if (user) {
      loadSchedules()
    }
  }, [user])

  const handleLogout = async () => {
    console.log("[v0] User logging out")
    setIsLoggingOut(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    localStorage.removeItem("user")
    sessionStorage.removeItem("user")
    router.push("/login")
  }

  const handleCreateScheduleClick = async () => {
    setIsCreatingSchedule(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setCreateScheduleOpen(true)
    setIsCreatingSchedule(false)
  }

  const handleSettingsClick = async () => {
    setIsOpeningSettings(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSettingsOpen(true)
    setIsOpeningSettings(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="text-center space-y-6 relative z-10 animate-fade-in">
          <OMRLoader />
          <p className="text-white text-lg font-medium">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden animate-fade-in">
      <LoadingOverlay isVisible={isCreatingSchedule} message="Loading schedule creator..." />
      <LoadingOverlay isVisible={isOpeningSettings} message="Loading settings..." />
      <LoadingOverlay isVisible={isLoggingOut} message="Logging out..." />

      <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <CreateScheduleModal
        open={createScheduleOpen}
        onOpenChange={setCreateScheduleOpen}
        onScheduleCreated={loadSchedules}
      />
      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} user={user} />

      <div className="max-w-6xl mx-auto p-6 relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 animate-slide-in-down">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
                <span className="text-white font-bold">OMR</span>
              </div>
              <h1 className="text-4xl font-bold text-white">OMR Scheduler</h1>
            </div>
            <p className="text-blue-200 mt-2">
              Welcome, <span className="font-semibold text-blue-300">{user.fullName}</span>
            </p>
          </div>
          <Button
            onClick={handleLogout}
            className="gap-2 bg-red-600 hover:bg-red-700 text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
            disabled={isLoggingOut}
          >
            <LogOut className="w-4 h-4" />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </Button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="animate-slide-in-up hover:shadow-2xl transition-all duration-300 bg-white/10 backdrop-blur-sm border-white/20 hover:border-blue-400/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <div className="p-2 bg-blue-500/30 rounded-lg">
                  <Calendar className="w-5 h-5 text-blue-400" />
                </div>
                Schedule Exam
              </CardTitle>
              <CardDescription className="text-blue-100/70">Create a new exam schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handleCreateScheduleClick}
                disabled={isCreatingSchedule}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                {isCreatingSchedule ? "Opening..." : "Create Schedule"}
              </Button>
            </CardContent>
          </Card>

          <Card
            className="animate-slide-in-up hover:shadow-2xl transition-all duration-300 bg-white/10 backdrop-blur-sm border-white/20 hover:border-indigo-400/50"
            style={{ animationDelay: "0.1s" }}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <div className="p-2 bg-indigo-500/30 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-indigo-400" />
                </div>
                My Schedules
              </CardTitle>
              <CardDescription className="text-blue-100/70">
                View your exam schedules ({schedules.length})
              </CardDescription>
            </CardHeader>
            <CardContent>
              {schedules.length === 0 ? (
                <div className="text-center py-8 text-blue-200/60">No schedules created yet</div>
              ) : (
                <div className="space-y-3">
                  {schedules.map((schedule) => (
                    <div
                      key={schedule.id}
                      className="bg-white/5 p-4 rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300 animate-slide-in-up flex justify-between items-start"
                    >
                      <div>
                        <p className="text-white font-semibold">{schedule.examName}</p>
                        <p className="text-sm text-blue-200/60">
                          {schedule.examDate} at {schedule.examTime}
                        </p>
                        <p className="text-xs text-blue-200/50">Duration: {schedule.examDuration} min</p>
                      </div>
                      <Button
                        onClick={() => handleDeleteSchedule(schedule.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card
            className="animate-slide-in-up hover:shadow-2xl transition-all duration-300 bg-white/10 backdrop-blur-sm border-white/20 hover:border-cyan-400/50"
            style={{ animationDelay: "0.2s" }}
          >
            <CardHeader>
              <CardTitle className="text-white">Upcoming Exams</CardTitle>
              <CardDescription className="text-blue-100/70">Your scheduled exams</CardDescription>
            </CardHeader>
            <CardContent>
              {schedules.length === 0 ? (
                <div className="text-center py-8 text-blue-200/60">No upcoming exams</div>
              ) : (
                <div className="space-y-2">
                  {schedules
                    .sort((a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime())
                    .slice(0, 3)
                    .map((schedule) => (
                      <div key={schedule.id} className="text-sm text-blue-100">
                        <p className="font-medium">{schedule.examName}</p>
                        <p className="text-blue-200/60">{new Date(schedule.examDate).toLocaleDateString()}</p>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card
            className="animate-slide-in-up hover:shadow-2xl transition-all duration-300 bg-white/10 backdrop-blur-sm border-white/20 hover:border-green-400/50"
            style={{ animationDelay: "0.3s" }}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <div className="p-2 bg-green-500/30 rounded-lg">
                  <Settings className="w-5 h-5 text-green-400" />
                </div>
                Account Settings
              </CardTitle>
              <CardDescription className="text-blue-100/70">Manage your account</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handleSettingsClick}
                disabled={isOpeningSettings}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50"
              >
                {isOpeningSettings ? "Opening..." : "Settings"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
