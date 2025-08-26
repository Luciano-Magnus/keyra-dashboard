"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { ProductForm } from "@/components/products/product-form"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import {useI18n} from "@/i18n-context";

export default function NewProductPage() {
  const router = useRouter()
  const { t } = useI18n()

  useEffect(() => {
    const token = localStorage.getItem("keyra_token")
    if (!token) {
      router.push("/")
      return
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            {t("common.back")}
          </Button>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">{t("products.form.title")}</h1>
            <p className="text-muted-foreground">{t("products.form.subtitle")}</p>
          </div>
        </div>

        {/* Product Form */}
        <div className="max-w-2xl">
          <ProductForm onSuccess={() => router.push("/products")} onCancel={() => router.back()} />
        </div>
      </div>
    </div>
  )
}
