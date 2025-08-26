import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Monitor, Smartphone, Laptop } from "lucide-react"
import type { Activation } from "@/lib/api"
import {useI18n} from "@/i18n-context";

interface RecentActivityProps {
  activations: Activation[]
}

export function RecentActivity({ activations }: RecentActivityProps) {
  const { t } = useI18n()
  const getOSIcon = (os: string) => {
    const osLower = os.toLowerCase()
    if (osLower.includes("windows")) return Monitor
    if (osLower.includes("mac") || osLower.includes("darwin")) return Laptop
    if (osLower.includes("android") || osLower.includes("ios")) return Smartphone
    return Monitor
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
            {t("dashboard.recent_activity")}
        </CardTitle>
        <CardDescription>{t("dashboard.recent_activity_subtitle")}</CardDescription>
      </CardHeader>
      <CardContent>
        {activations.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>{t("dashboard.no_recent_activity")}</p>
            <p className="text-sm">{t("dashboard.no_recent_activity_helper")}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activations.map((activation) => {
              const OSIcon = getOSIcon(activation.operatingSystem)
              return (
                <div key={activation.base.id} className="flex items-center gap-4 p-3 rounded-lg border bg-card">
                  <div className="p-2 rounded-md bg-muted">
                    <OSIcon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium truncate">{t("activations.device")}: {activation.deviceId}</p>
                      <Badge variant="secondary" className="text-xs">
                        {activation.operatingSystem}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{t("activations.ip")}: {activation.ipAddress}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{formatDate(activation.base.createAt)}</p>
                    <p className="text-xs text-muted-foreground">{t("activations.license")}: #{activation.licenseId}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
