"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { api, type License, type Activation } from "@/lib/api"
import { Loader2 } from "lucide-react"
import {useI18n} from "@/i18n-context";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalLicenses: 0,
    activeLicenses: 0,
    recentActivations: 0,
  })
  const { t } = useI18n()
  const [recentActivations, setRecentActivations] = useState<Activation[]>([])
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("keyra_token")
    if (!token) {
      router.push("/")
      return
    }

    loadDashboardData()
  }, [router])

  const loadDashboardData = async () => {
    setLoading(true)

    try {
      // Load products
      const productsResponse = await api.getProducts()
      const products = productsResponse.data || []

      // Load licenses for all products
      let allLicenses: License[] = []
      for (const product of products) {
        const licensesResponse = await api.getLicenses(product.base.id)
        if (licensesResponse.data) {
          allLicenses = [...allLicenses, ...licensesResponse.data]
        }
      }

      // Load recent activations (from first few licenses)
      let recentActivationsList: Activation[] = []
      const firstFewLicenses = allLicenses.slice(0, 3)
      for (const license of firstFewLicenses) {
        const activationsResponse = await api.getActivations(license.base.id)
        if (activationsResponse.data) {
          recentActivationsList = [...recentActivationsList, ...activationsResponse.data]
        }
      }

      // Sort by creation date and take most recent
      recentActivationsList.sort((a, b) => new Date(b.base.createAt).getTime() - new Date(a.base.createAt).getTime())

      const activeLicenses = allLicenses.filter((license) => license.status === "active").length

      setStats({
        totalProducts: products.length,
        totalLicenses: allLicenses.length,
        activeLicenses,
        recentActivations: recentActivationsList.length,
      })

      setRecentActivations(recentActivationsList.slice(0, 5))
    } catch (error) {
      console.error("Failed to load dashboard data:", error)
    }

    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar isDashboard={true} />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar isDashboard={true} />
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">{t("dashboard.title")}</h1>
          <p className="text-muted-foreground">{t("dashboard.welcome")}</p>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Quick Actions */}
        <QuickActions />

        {/* Recent Activity */}
        <RecentActivity activations={recentActivations} />
      </div>
    </div>
  )
}
