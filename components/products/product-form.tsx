"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { api, type Product } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"
import {useI18n} from "@/i18n-context";

interface ProductFormProps {
  product?: Product
  onSuccess: () => void
  onCancel: () => void
}

export function ProductForm({ product, onSuccess, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    description: product?.description || "",
  })
  const { t } = useI18n()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.description.trim()) {
      setError("Please fill in all fields")
      return
    }

    setLoading(true)
    setError("")

    const response = product
      ? await api.updateProduct(product.base.id, formData.name, formData.description)
      : await api.createProduct(formData.name, formData.description)

    if (response.error) {
      setError(response.error)
    } else {
      toast({
        title: "Success",
        description: `Product ${product ? "updated" : "created"} successfully`,
      })
      onSuccess()
    }

    setLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{product ? t("products.form.update") : t("products.form.create_new_product")}</CardTitle>
        <CardDescription>
          {product ? t("products.form.update_subtitle") : t("products.form.subtitle")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t("products.form.name_placeholder")}</Label>
            <Input
              id="name"
              type="text"
              placeholder={t("products.form.description_placeholder")}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">{t("products.description")}</Label>
            <Textarea
              id="description"
              placeholder={t("products.form.describe_placeholder")}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              disabled={loading}
              rows={4}
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {product ? t("products.form.update") : t("products.form.title")}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
                {t("products.form.cancel")}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
