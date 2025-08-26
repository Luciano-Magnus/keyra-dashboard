"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { ActivationsList } from "@/components/activations/activations-list"
import { api, type Product, type License, type Activation } from "@/lib/api"
import { ArrowLeft, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {useI18n} from "@/i18n-context";

interface LicenseActivationsPageProps {
  params: {
    id: string
    licenseId: string
  }
}

export default function LicenseActivationsPage({ params }: LicenseActivationsPageProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [license, setLicense] = useState<License | null>(null)
  const [activations, setActivations] = useState<Activation[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { t } = useI18n()

  useEffect(() => {
    const token = localStorage.getItem("keyra_token")
    if (!token) {
      router.push("/")
      return
    }

    loadData()
  }, [router, params?.id, params?.licenseId])

  const loadData = async () => {
    setLoading(true)

    try {
      // Load product info
      const productsResponse = await api.getProducts()
      if (productsResponse.data) {
        const foundProduct = productsResponse.data.find((p) => p.base.id === params.id)
        setProduct(foundProduct || null)
      }

      // Load licenses for this product to find the specific license
      const licensesResponse = await api.getLicenses(params.id)
      if (licensesResponse.data) {
        const foundLicense = licensesResponse.data.find((l) => l.base.id === params.licenseId)
        setLicense(foundLicense || null)
      }

      // Load activations for this license
      const activationsResponse = await api.getActivations(params.licenseId)
      if (activationsResponse.data) {
        setActivations(activationsResponse.data)
      }
    } catch (error) {
      console.error("Failed to load activation data:", error)
    }

    setLoading(false)
  }

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">{t("licenses.status.active")}</Badge>
      case "expired":
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">{t("licenses.status.expired")}</Badge>
      case "revoked":
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">{t("licenses.status.revoked")}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </div>
      </div>
    )
  }

  if (!product || !license) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-2">{t("licenses.no_licenses")}</h2>
            <p className="text-muted-foreground mb-4">The license you're looking for doesn't exist.</p>
            <Button onClick={() => router.push("/products")}>Back to Products</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/products/${params.id}/licenses`)}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Licenses
          </Button>
          <div className="space-y-1 flex-1">
            <h1 className="text-3xl font-bold tracking-tight">License Activations</h1>
            <p className="text-muted-foreground">
              Viewing activations for license in <span className="font-medium">{product.name}</span>
            </p>
          </div>
        </div>

        {/* License Info Card */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="font-semibold">License Details</h3>
              <p className="text-sm font-mono text-muted-foreground">{license.key}</p>
            </div>
            {getStatusBadge(license.status)}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Activations:</span>
              <span className="ml-2 font-medium">
                {license.currentActivations}/{license.maxActivations}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Status:</span>
              <span className="ml-2 font-medium capitalize">{license.status}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Expires:</span>
              <span className="ml-2 font-medium">
                {license.expirationDate ? new Date(license.expirationDate).toLocaleDateString() : "No expiration"}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Created:</span>
              <span className="ml-2 font-medium">{new Date(license.base.createAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Activations List */}
        <ActivationsList activations={activations} />
      </div>
    </div>
  )
}
