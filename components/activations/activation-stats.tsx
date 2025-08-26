"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Monitor, Globe, Calendar } from "lucide-react"
import type { Activation } from "@/lib/api"

interface ActivationStatsProps {
  activations: Activation[]
}

export function ActivationStats({ activations }: ActivationStatsProps) {
  // Calculate stats
  const totalActivations = activations.length

  const osCounts = activations.reduce(
    (acc, activation) => {
      const os = activation.operatingSystem.toLowerCase()
      if (os.includes("windows")) acc.windows++
      else if (os.includes("mac") || os.includes("darwin")) acc.mac++
      else if (os.includes("android")) acc.android++
      else if (os.includes("ios")) acc.ios++
      else if (os.includes("linux")) acc.linux++
      else acc.other++
      return acc
    },
    { windows: 0, mac: 0, android: 0, ios: 0, linux: 0, other: 0 },
  )

  const uniqueIPs = new Set(activations.map((a) => a.ipAddress)).size
  const uniqueDevices = new Set(activations.map((a) => a.deviceId)).size

  const recentActivations = activations.filter(
    (activation) => new Date(activation.createAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  ).length

  const stats = [
    {
      title: "Total Activations",
      value: totalActivations,
      icon: Calendar,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: "Unique Devices",
      value: uniqueDevices,
      icon: Monitor,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-50 dark:bg-emerald-950",
    },
    {
      title: "Unique IPs",
      value: uniqueIPs,
      icon: Globe,
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-50 dark:bg-amber-950",
    },
    {
      title: "This Week",
      value: recentActivations,
      icon: Calendar,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
  ]

  if (totalActivations === 0) {
    return null
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`p-2 rounded-md ${stat.bgColor}`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
