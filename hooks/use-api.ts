"use client"

import { useState, useCallback } from "react"
import { enhancedApi, type ApiResponse } from "@/lib/api-client"
import { useToast } from "@/hooks/use-toast"

interface UseApiOptions {
  showSuccessToast?: boolean
  showErrorToast?: boolean
  successMessage?: string
  errorMessage?: string
}

export function useApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const execute = useCallback(
    async (apiCall: () => Promise<ApiResponse<any>>, options: UseApiOptions = {}) => {
      const { showSuccessToast = false, showErrorToast = true, successMessage, errorMessage } = options

      setLoading(true)
      setError(null)

      try {
        const response = await apiCall()

        if (response.error) {
          const errorMsg = errorMessage || response.error
          setError(errorMsg)

          if (showErrorToast) {
            toast({
              title: "Error",
              description: errorMsg,
              variant: "destructive",
            })
          }

          return null
        }

        if (showSuccessToast && successMessage) {
          toast({
            title: "Success",
            description: successMessage,
          })
        }

        return response.data || null
      } catch (err) {
        const errorMsg = errorMessage || "An unexpected error occurred"
        setError(errorMsg)

        if (showErrorToast) {
          toast({
            title: "Error",
            description: errorMsg,
            variant: "destructive",
          })
        }

        return null
      } finally {
        setLoading(false)
      }
    },
    [toast],
  )

  return {
    loading,
    error,
    execute,
    clearError: () => setError(null),
  }
}

// Specific hooks for common operations
export function useProducts() {
  const { loading, error, execute } = useApi()

  const getProducts = useCallback(() => execute(() => enhancedApi.getProducts()), [execute])

  const createProduct = useCallback(
    (name: string, description: string) =>
      execute(() => enhancedApi.createProduct(name, description), {
        showSuccessToast: true,
        successMessage: "Product created successfully",
      }),
    [execute],
  )

  const updateProduct = useCallback(
    (id: string, name: string, description: string) =>
      execute(() => enhancedApi.updateProduct(id, name, description), {
        showSuccessToast: true,
        successMessage: "Product updated successfully",
      }),
    [execute],
  )

  const deleteProduct = useCallback(
    (id: string) =>
      execute(() => enhancedApi.deleteProduct(id), {
        showSuccessToast: true,
        successMessage: "Product deleted successfully",
      }),
    [execute],
  )

  return {
    loading,
    error,
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  }
}

export function useLicenses() {
  const { loading, error, execute } = useApi()

  const getLicenses = useCallback((productId: string) => execute(() => enhancedApi.getLicenses(productId)), [execute])

  const createLicense = useCallback(
    (productId: string, maxActivations: number, expirationDate?: string) =>
      execute(() => enhancedApi.createLicense(productId, maxActivations, expirationDate), {
        showSuccessToast: true,
        successMessage: "License generated successfully",
      }),
    [execute],
  )

  const revokeLicense = useCallback(
    (id: string) =>
      execute(() => enhancedApi.revokeLicense(id), {
        showSuccessToast: true,
        successMessage: "License revoked successfully",
      }),
    [execute],
  )

  return {
    loading,
    error,
    getLicenses,
    createLicense,
    revokeLicense,
  }
}
