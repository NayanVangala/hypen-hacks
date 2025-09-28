"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { TelemetryOverview } from "@/components/telemetry-overview"
import { TelemetryCharts } from "@/components/telemetry-charts"
import { TelemetryReports } from "@/components/telemetry-reports"

export default function TelemetryPage() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Telemetry Overview */}
          <TelemetryOverview />

          <div className="space-y-6">
            {/* Charts Section - Full width on top */}
            <div className="w-full">
              <TelemetryCharts />
            </div>

            {/* Reports Section - Distributed evenly at bottom */}
            <div className="w-full">
              <TelemetryReports />
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
