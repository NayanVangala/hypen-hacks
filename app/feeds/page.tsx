"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { LiveFeedGrid } from "@/components/live-feed-grid"

export default function FeedsPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Live Video Feeds</h1>
              <p className="text-muted-foreground">Real-time video streams from active emergency response drones</p>
            </div>
          </div>

          <div className="emergency-card p-6">
            <LiveFeedGrid />
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
