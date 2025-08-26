"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { enhancedApi } from "@/lib/api-client"
import { Wifi, WifiOff } from "lucide-react"

export function ApiStatus() {
  const [isOnline, setIsOnline] = useState(true)
  const [isChecking, setIsChecking] = useState(false)

  useEffect(() => {
    const checkApiHealth = async () => {
      setIsChecking(true)
      const healthy = await enhancedApi.healthCheck()
      setIsOnline(healthy)
      setIsChecking(false)
    }

    // Check immediately
    checkApiHealth()

    // Check every 30 seconds
    const interval = setInterval(checkApiHealth, 30000)

    return () => clearInterval(interval)
  }, [])

  if (isChecking) {
    return (
      <Badge variant="secondary" className="gap-1">
        <Wifi className="h-3 w-3 animate-pulse" />
        Checking...
      </Badge>
    )
  }

  return (
    <Badge variant={isOnline ? "default" : "destructive"} className="gap-1">
      {isOnline ? (
        <>
          <Wifi className="h-3 w-3" />
          API Online
        </>
      ) : (
        <>
          <WifiOff className="h-3 w-3" />
          API Offline
        </>
      )}
    </Badge>
  )
}
