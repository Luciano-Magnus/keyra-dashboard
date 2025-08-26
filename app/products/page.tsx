"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { ProductsList } from "@/components/products/products-list"
import { Button } from "@/components/ui/button"
import { api, type Product } from "@/lib/api"
import { Plus, Loader2 } from "lucide-react"
import { useI18n } from "@/i18n-context"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { t } = useI18n()

  useEffect(() => {
    const token = localStorage.getItem("keyra_token")
    if (!token) {
      router.push("/")
      return
    }

    loadProducts()
  }, [router])

  const loadProducts = async () => {
    setLoading(true)
    const response = await api.getProducts()
    if (response.data) {
      setProducts(response.data)
    }
    setLoading(false)
  }

  const handleProductDeleted = (productId: string) => {
    setProducts(products.filter((p) => p.base.id !== productId))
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">{t("products.title")}</h1>
            <p className="text-muted-foreground">{t("products.manage_software")}</p>
          </div>
          <Button onClick={() => router.push("/products/new")} className="gap-2">
            <Plus className="h-4 w-4" />
            {t("products.new")}
          </Button>
        </div>

        {/* Products List */}
        <ProductsList products={products} onProductDeleted={handleProductDeleted} onProductUpdated={loadProducts} />
      </div>
    </div>
  )
}
