import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Key, Shield, Activity } from "lucide-react"
import {useI18n} from "@/i18n-context";

interface StatsCardsProps {
  stats: {
    totalProducts: number
    totalLicenses: number
    activeLicenses: number
    recentActivations: number
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
  const { t } = useI18n()

  const cards = [
    {
      title: t("dashboard.total_products"),
      value: stats.totalProducts,
      icon: Package,
      description: t("dashboard.products_in_account"),
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: t("dashboard.total_licenses"),
      value: stats.totalLicenses,
      icon: Key,
      description: t("dashboard.generated_licenses"),
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-50 dark:bg-emerald-950",
    },
    {
      title: t("dashboard.active_licenses"),
      value: stats.activeLicenses,
      icon: Shield,
      description: t("dashboard.currently_active"),
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-50 dark:bg-amber-950",
    },
    {
      title: t("dashboard.total_activations"),
      value: stats.recentActivations,
      icon: Activity,
      description: t("dashboard.this_month"),
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title} className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
              <div className={`p-2 rounded-md ${card.bgColor}`}>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
