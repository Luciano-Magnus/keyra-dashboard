"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { api } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Calendar } from "lucide-react"
import {useI18n} from "@/i18n-context";

interface LicenseFormProps {
  productId: string
  onSuccess: () => void
  onCancel: () => void
}

export function LicenseForm({ productId, onSuccess, onCancel }: LicenseFormProps) {
  const [formData, setFormData] = useState({
    maxActivations: "1",
    expirationDate: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const { toast } = useToast()
  const { t } = useI18n()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const maxActivations = Number.parseInt(formData.maxActivations)
    if (isNaN(maxActivations) || maxActivations < 1) {
      setError("Max activations must be a positive number")
      return
    }

    setLoading(true)
    setError("")

    const response = await api.createLicense(productId, maxActivations, formData.expirationDate || undefined)

    if (response.error) {
      setError(response.error)
    } else {
      toast({
        title: "Success",
        description: "License generated successfully",
      })
      onSuccess()
    }

    setLoading(false)
  }

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split("T")[0]

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('licenses.generate_new')}</CardTitle>
        <CardDescription>{t('licenses.create_new')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="maxActivations">{t('licenses.form.max_activations')}</Label>
            <Input
              id="maxActivations"
              type="number"
              min="1"
              placeholder="Enter maximum number of activations"
              value={formData.maxActivations}
              onChange={(e) => setFormData({ ...formData, maxActivations: e.target.value })}
              disabled={loading}
            />
            <p className="text-xs text-muted-foreground">
                {t('licenses.form.max_activations_help')}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="expirationDate">{t('licenses.form.expiration_date')}</Label>
            <div className="relative">
              <Input
                id="expirationDate"
                type="date"
                min={today}
                value={formData.expirationDate}
                onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })}
                disabled={loading}
                className="pl-10"
              />
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">{t('licenses.form.expiration_date_help')}</p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('licenses.form.generate')}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
                {t('common.cancel')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
