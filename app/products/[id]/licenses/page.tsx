"use client"

import {use, useEffect, useState} from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { LicensesList } from "@/components/licenses/licenses-list"
import { Button } from "@/components/ui/button"
import { api, type Product, type License } from "@/lib/api"
import { ArrowLeft, Plus, Loader2 } from "lucide-react"
import {useI18n} from "@/i18n-context";

export default function ProductLicensesPage({ params }: { params: Promise<{ id: string }> }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [licenses, setLicenses] = useState<License[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { t } = useI18n()
  const { id } = use(params)

  useEffect(() => {
    const token = localStorage.getItem("keyra_token")
    if (!token) {
      router.push("/")
      return
    }

    loadData()
  }, [router, params])

  const loadData = async () => {
    setLoading(true)

    // Load product info
    const productsResponse = await api.getProducts()
    if (productsResponse.data) {
        console.log(`Params ID: ${id}`);
      const foundProduct = productsResponse.data.find((p) => p.base.id === id)
      setProduct(foundProduct || null)
    }

    // Load licenses for this product
    const licensesResponse = await api.getLicenses(id)
    if (licensesResponse.data) {
      setLicenses(licensesResponse.data)
    }

    setLoading(false)
  }

  const handleLicenseRevoked = (licenseId: string) => {
    setLicenses(licenses.map((license) => (license.base.id === licenseId ? { ...license, status: "revoked" } : license)))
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

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-2">{t("products.no_products")}</h2>
            <p className="text-muted-foreground mb-4">{t("products.product_no_exists")}</p>
            <Button onClick={() => router.push("/products")}>{t("products.back_to_products")}</Button>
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
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/products")} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
                {t("products.back_to_products")}
            </Button>
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight">{t("licenses.title")}</h1>
              <p className="text-muted-foreground">
                  {t("licenses.managing_licenses_for")} <span className="font-medium">{product.name}</span>
              </p>
            </div>
          </div>
          <Button onClick={() => router.push(`/products/${id}/licenses/new`)} className="gap-2">
            <Plus className="h-4 w-4" />
              {t("licenses.generate")}
          </Button>
        </div>

        {/* Licenses List */}
        <LicensesList
          licenses={licenses}
          productId={id}
          onLicenseRevoked={handleLicenseRevoked}
          onLicensesUpdated={loadData}
        />
      </div>
    </div>
  )
}
