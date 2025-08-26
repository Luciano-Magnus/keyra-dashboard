"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { LicenseForm } from "@/components/licenses/license-form"
import { api, type Product } from "@/lib/api"
import { ArrowLeft, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {useI18n} from "@/i18n-context";

interface NewLicensePageProps {
  params: {
    id: string
  }
}

export default function NewLicensePage({ params }: NewLicensePageProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { t } = useI18n()

  useEffect(() => {
    const token = localStorage.getItem("keyra_token")
    if (!token) {
      router.push("/")
      return
    }

    loadProduct()
  }, [router, params.id])

  const loadProduct = async () => {
    setLoading(true)
    const response = await api.getProducts()
    if (response.data) {
      const foundProduct = response.data.find((p) => p.base.id === params.id)
      setProduct(foundProduct || null)
    }
    setLoading(false)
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
            <h2 className="text-2xl font-bold mb-2">{t('products.no_products')}</h2>
            <p className="text-muted-foreground mb-4">{t('products.product_no_exists')}</p>
            <Button onClick={() => router.push("/products")}>{t('products.back_to_products')}</Button>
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
              {t('common.back')}
          </Button>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">{t('licenses.generate')}</h1>
            <p className="text-muted-foreground">
                {t('licenses.managing_licenses_for')} <span className="font-medium">{product.name}</span>
            </p>
          </div>
        </div>

        {/* License Form */}
        <div className="max-w-2xl">
          <LicenseForm
            productId={params.id}
            onSuccess={() => router.push(`/products/${params.id}/licenses`)}
            onCancel={() => router.back()}
          />
        </div>
      </div>
    </div>
  )
}
