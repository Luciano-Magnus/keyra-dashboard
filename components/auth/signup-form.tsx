"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { api } from "@/lib/api"
import { Loader2, CheckCircle, Copy } from "lucide-react"
import {useI18n} from "@/i18n-context";

export function SignupForm() {
  const [formData, setFormData] = useState({ name: "", email: "" })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [userTokens, setUserTokens] = useState<{ adminToken: string; apiToken: string } | null>(null)
  const { t } = useI18n()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim()) {
      setError("Please fill in all fields")
      return
    }

    setLoading(true)
    setError("")

    const response = await api.createUser(formData.name, formData.email)

    if (response.error) {
      setError(response.error)
    } else if (response.data) {
      setUserTokens({
        adminToken: response.data.adminToken,
        apiToken: response.data.apiToken,
      })
      setSuccess(true)
    }

    setLoading(false)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  if (success && userTokens) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <CardTitle className="text-2xl font-semibold">{t("auth.signup.success")}</CardTitle>
          </div>
          <CardDescription className="text-muted-foreground">
              {t("auth.signup.save_tokens")}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Admin Token</Label>
            <div className="flex gap-2">
              <Input value={userTokens.adminToken} readOnly className="font-mono text-xs" />
              <Button size="sm" variant="outline" onClick={() => copyToClipboard(userTokens.adminToken)}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>API Token (for login)</Label>
            <div className="flex gap-2">
              <Input value={userTokens.apiToken} readOnly className="font-mono text-xs" />
              <Button size="sm" variant="outline" onClick={() => copyToClipboard(userTokens.apiToken)}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Alert>
            <AlertDescription>
                {t("auth.signup.alert")}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-semibold">{t("auth.signup.title")}</CardTitle>
        <CardDescription className="text-muted-foreground">{t("auth.signup.subtitle")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t("auth.signup.name")}</Label>
            <Input
              id="name"
              type="text"
              placeholder={t("auth.signup.name_placeholder")}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t("auth.signup.email")}</Label>
            <Input
              id="email"
              type="email"
              placeholder={t("auth.signup.email_placeholder")}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              disabled={loading}
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t("auth.signup.button")}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
