"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Package, Key, BarChart3 } from "lucide-react"
import {useI18n} from "@/i18n-context";

export function QuickActions() {
  const router = useRouter()
  const { t } = useI18n()

  const actions = [
    {
      title: t("dashboard.new_product"),
      description: t("dashboard.new_product_subtitle"),
      icon: Package,
      action: () => router.push("/products/new"),
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: t("dashboard.generate_license"),
      description: t("dashboard.generate_license_subtitle"),
      icon: Key,
      action: () => router.push("/products"),
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-50 dark:bg-emerald-950",
    },
    {
      title: t("dashboard.view_analytics"),
      description: t("dashboard.view_analytics_subtitle"),
      icon: BarChart3,
      action: () => router.push("/analytics"),
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
            {t("dashboard.quick_actions")}
        </CardTitle>
        <CardDescription>{t("dashboard.common_tasks")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-3">
          {actions.map((action) => {
            const Icon = action.icon
            return (
              <Button
                key={action.title}
                variant="ghost"
                className="h-auto p-4 flex flex-col items-start gap-2 hover:bg-muted/50"
                onClick={action.action}
              >
                <div className={`p-2 rounded-md ${action.bgColor}`}>
                  <Icon className={`h-4 w-4 ${action.color}`} />
                </div>
                <div className="text-left">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-xs text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
