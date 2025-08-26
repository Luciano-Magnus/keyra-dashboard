"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { api } from "@/lib/api"
import { Loader2 } from "lucide-react"
import {useI18n} from "@/i18n-context";

export function LoginForm() {
  const [token, setToken] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { t } = useI18n()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token.trim()) {
      setError("Please enter your API token")
      return
    }

    setLoading(true)
    setError("")

    const response = await api.login(token)

    console.log(response)
    if (response.error) {
      setError(response.error)
    } else if (response.data) {
      localStorage.setItem("keyra_token", response.data.adminToken)
      localStorage.setItem("keyra_user", JSON.stringify(response.data))

      // Set cookie for middleware
      document.cookie = `keyra_token=${response.data.adminToken}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`

      router.push("/dashboard")
    }

  setLoading(false)
  }


    return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-semibold">{t("auth.login.title")}</CardTitle>
        <CardDescription className="text-muted-foreground">
            {t("auth.login.subtitle")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="token">{t("auth.signup.admin_token")}</Label>
            <Input
              id="token"
              type="password"
              placeholder={t("auth.signup.admin_token_placeholder")}
              value={token}
              onChange={(e) => setToken(e.target.value)}
              disabled={loading}
              className="font-mono text-sm"
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t("auth.login.button")}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
