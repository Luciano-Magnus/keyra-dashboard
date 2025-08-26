"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Key, MoreHorizontal, Ban, Eye, Copy, Calendar, Users } from "lucide-react"
import { api, type License } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import {useI18n} from "@/i18n-context";

interface LicensesListProps {
  licenses: License[]
  productId: string
  onLicenseRevoked: (licenseId: string) => void
  onLicensesUpdated: () => void
}

export function LicensesList({ licenses, productId, onLicenseRevoked, onLicensesUpdated }: LicensesListProps) {
  const [revokeLicense, setRevokeLicense] = useState<License | null>(null)
  const [revoking, setRevoking] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const { t } = useI18n()

  const handleRevoke = async () => {
    if (!revokeLicense) return

    setRevoking(true)
    const response = await api.revokeLicense(revokeLicense.base.id)

    if (response.error) {
      toast({
        title: "Error",
        description: response.error,
        variant: "destructive",
      })
    } else {
      toast({
        title: "Success",
        description: "License revoked successfully",
      })
      onLicenseRevoked(revokeLicense.base.id)
    }

    setRevoking(false)
    setRevokeLicense(null)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied",
      description: "License key copied to clipboard",
    })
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

  const formatDate = (dateString?: string) => {
    if (!dateString) return "No expiration"
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const isExpired = (expirationDate?: string) => {
    if (!expirationDate) return false
    return new Date(expirationDate) < new Date()
  }

  if (licenses.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Key className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">{t("licenses.no_licenses")}</h3>
          <p className="text-muted-foreground text-center mb-4">{t("licenses.create_first")}</p>
          <Button onClick={() => router.push(`/products/${productId}/licenses/new`)} className="gap-2">
            <Key className="h-4 w-4" />
              {t("licenses.form.title")}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {licenses.map((license) => (
          <Card key={license.base.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-mono">{license.key.slice(0, 16)}...</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={() => copyToClipboard(license.key)}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(license.status)}
                    {isExpired(license.expirationDate) && license.status === "active" && (
                      <Badge variant="destructive">{t("licenses.status.expired")}</Badge>
                    )}
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => router.push(`/products/${productId}/licenses/${license.base.id}/activations`)}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                        {t("licenses.view_activations")}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {license.status === "active" && (
                      <DropdownMenuItem
                        onClick={() => setRevokeLicense(license)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Ban className="mr-2 h-4 w-4" />
                          {t("licenses.revoke")}
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">{t("licenses.activations")}:</span>
                  <span className="font-medium">
                    {license.currentActivations}/{license.maxActivations}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">{t("licenses.expires")}:</span>
                  <span className="font-medium text-xs">{formatDate(license.expirationDate)}</span>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                  {t("licenses.created")} {new Date(license.base.createAt).toLocaleDateString()}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revoke Confirmation Dialog */}
      <AlertDialog open={!!revokeLicense} onOpenChange={() => setRevokeLicense(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("licenses.revoke")}</AlertDialogTitle>
            <AlertDialogDescription>
                {t("licenses.revoke_help")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={revoking}>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRevoke}
              disabled={revoking}
              className="bg-destructive hover:bg-destructive/90"
            >
              {revoking ? t("licenses.form.revoking") : t("licenses.form.revoke_license")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
