"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Monitor, Smartphone, Laptop, Globe, Calendar, HardDrive } from "lucide-react"
import type { Activation } from "@/lib/api"

interface ActivationsListProps {
  activations: Activation[]
}

export function ActivationsList({ activations }: ActivationsListProps) {
  const getOSIcon = (os: string) => {
    const osLower = os.toLowerCase()
    if (osLower.includes("windows")) return Monitor
    if (osLower.includes("mac") || osLower.includes("darwin")) return Laptop
    if (osLower.includes("android") || osLower.includes("ios")) return Smartphone
    return Monitor
  }

  const getOSBadgeColor = (os: string) => {
    const osLower = os.toLowerCase()
    if (osLower.includes("windows")) return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
    if (osLower.includes("mac") || osLower.includes("darwin"))
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    if (osLower.includes("android")) return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    if (osLower.includes("ios")) return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    if (osLower.includes("linux")) return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
    return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    return {
      date: date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      time: date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    }
  }

  const getLocationFromIP = (ip: string) => {
    // This is a placeholder - in a real app you might use a geolocation service
    if (ip.startsWith("192.168.") || ip.startsWith("10.") || ip.startsWith("172.")) {
      return "Local Network"
    }
    return "External"
  }

  if (activations.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Activity className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No activations yet</h3>
          <p className="text-muted-foreground text-center">This license hasn't been activated on any devices yet</p>
        </CardContent>
      </Card>
    )
  }

  // Sort activations by creation date (newest first)
  const sortedActivations = [...activations].sort(
    (a, b) => new Date(b.createAt).getTime() - new Date(a.createAt).getTime(),
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Activation History</h2>
        <Badge variant="secondary">{activations.length} total activations</Badge>
      </div>

      <div className="grid gap-4">
        {sortedActivations.map((activation, index) => {
          const OSIcon = getOSIcon(activation.operatingSystem)
          const { date, time } = formatDateTime(activation.createAt)
          const location = getLocationFromIP(activation.ipAddress)

          return (
            <Card key={activation.id} className="hover:shadow-sm transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-muted">
                      <OSIcon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-base">Activation #{index + 1}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Calendar className="h-3 w-3" />
                        {date} at {time}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={getOSBadgeColor(activation.operatingSystem)}>{activation.operatingSystem}</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <HardDrive className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="text-muted-foreground">Device ID:</span>
                      <p className="font-mono text-xs mt-1 break-all">{activation.deviceId}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="text-muted-foreground">IP Address:</span>
                      <p className="font-mono text-xs mt-1">{activation.ipAddress}</p>
                      <p className="text-xs text-muted-foreground">{location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <span className="text-muted-foreground">Status:</span>
                      <p className="text-xs mt-1">
                        <Badge variant="outline" className="text-xs">
                          Active
                        </Badge>
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
