"use client"

import { OMRLoader } from "@/components/omr-loader"

interface LoadingOverlayProps {
  isVisible: boolean
  message?: string
}

export function LoadingOverlay({ isVisible, message = "Processing..." }: LoadingOverlayProps) {
  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
      <div className="flex flex-col items-center gap-4">
        <OMRLoader />
        {message && <p className="text-white font-medium text-lg">{message}</p>}
      </div>
    </div>
  )
}
