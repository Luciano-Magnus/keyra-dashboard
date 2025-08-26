// Enhanced API client with better error handling, caching, and utilities
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1"

export interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
  status?: number
}

export interface RequestConfig {
  retries?: number
  timeout?: number
  cache?: boolean
  cacheTTL?: number
}

// Cache implementation
class ApiCache {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>()

  set(key: string, data: any, ttl: number = 5 * 60 * 1000) {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    })
  }

  get(key: string) {
    const item = this.cache.get(key)
    if (!item) return null

    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key)
      return null
    }

    return item.data
  }

  clear() {
    this.cache.clear()
  }

  delete(key: string) {
    this.cache.delete(key)
  }
}

class EnhancedApiClient {
  private cache = new ApiCache()
  private requestCount = 0

  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("keyra_token")

    console.log(`Token ${token}`)

    return {
      "Content-Type": "application/json",
      ...(token && { "X-API-Key": token }),
    }
  }

  private async requestWithRetry<T>(
    endpoint: string,
    options: RequestInit = {},
    config: RequestConfig = {},
  ): Promise<ApiResponse<T>> {
      console.log(`Request with Retry ${endpoint} with Retry: ${JSON.stringify(options)}`)
    const { retries = 2, timeout = 10000, cache = false, cacheTTL = 5 * 60 * 1000 } = config
    const cacheKey = `${endpoint}-${JSON.stringify(options)}`

    // Check cache for GET requests
    if (cache && (!options.method || options.method === "GET")) {
      const cachedData = this.cache.get(cacheKey)
      if (cachedData) {
        return { data: cachedData }
      }
    }

    let lastError: any

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), timeout)

        this.requestCount++
        console.log(`API Request #${this.requestCount}: ${options.method || "GET"} ${endpoint}`)

        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          ...options,
          headers: {
            ...this.getAuthHeaders(),
            ...options.headers,
          },
          signal: controller.signal,
        })

        clearTimeout(timeoutId)

        let data: any
        const contentType = response.headers.get("content-type")

        if (contentType && contentType.includes("application/json")) {
          data = await response.json()
        } else {
          data = await response.text()
        }

        if (!response.ok) {
          const errorMessage = data?.message || data?.error || `HTTP ${response.status}: ${response.statusText}`
          console.log(`API Error: ${errorMessage}`)

          // Don't retry on authentication errors
          if (response.status === 401 || response.status === 403) {
            return { error: errorMessage, status: response.status }
          }

          lastError = { error: errorMessage, status: response.status }

          if (attempt < retries) {
            console.log(`Retrying request (attempt ${attempt + 1}/${retries})`)
            await this.delay(1000 * (attempt + 1)) // Exponential backoff
            continue
          }

          return lastError
        }

        console.log(`API Success: ${endpoint}`)

        // Cache successful GET requests
        if (cache && (!options.method || options.method === "GET")) {
          this.cache.set(cacheKey, data, cacheTTL)
        }

        return { data, status: response.status }
      } catch (error: any) {
        console.log(`API Network Error: ${error.message}`)
        lastError = { error: error.name === "AbortError" ? "Request timeout" : "Network error occurred" }

        if (attempt < retries) {
          console.log(`Retrying request (attempt ${attempt + 1}/${retries})`)
          await this.delay(1000 * (attempt + 1))
          continue
        }
      }
    }

    return lastError || { error: "Unknown error occurred" }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  // Cache management methods
  clearCache() {
    this.cache.clear()
    console.log("API cache cleared")
  }

  invalidateCache(pattern?: string) {
    if (pattern) {
      // Clear cache entries matching pattern
      this.cache.clear() // Simple implementation - clear all for now
    } else {
      this.cache.clear()
    }
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: "GET",
        headers: this.getAuthHeaders(),
      })
      return response.ok
    } catch {
      return false
    }
  }

  // Auth methods with enhanced error handling
  async createUser(name: string, email: string): Promise<ApiResponse<any>> {
    const result = await this.requestWithRetry("/user/create", {
      method: "POST",
      body: JSON.stringify({ name, email }),
    })

    if (result.data) {
      console.log("User created successfully")
    }

    return result
  }

  async login(token: string): Promise<ApiResponse<any>> {
    const result = await this.requestWithRetry("/user/login", {
      method: "POST",
      body: JSON.stringify({ token }),
    })

    if (result.data) {
      console.log("Login successful")
      // Clear cache on login to ensure fresh data
      this.clearCache()
    }

    return result
  }

  async getUser(): Promise<ApiResponse<any>> {
    return this.requestWithRetry("/user/", { method: "GET" }, { cache: true, cacheTTL: 10 * 60 * 1000 })
  }

  // Product methods with caching
  async getProducts(limit?: number, offset?: number): Promise<ApiResponse<any[]>> {
    const params = new URLSearchParams()
    if (limit) params.append("limit", limit.toString())
    if (offset) params.append("offset", offset.toString())

    return this.requestWithRetry(
      `/product/?${params.toString()}`,
      { method: "GET" },
      { cache: true, cacheTTL: 2 * 60 * 1000 }, // Cache for 2 minutes
    )
  }

  async createProduct(name: string, description: string): Promise<ApiResponse<any>> {
    const result = await this.requestWithRetry("/product/", {
      method: "POST",
      body: JSON.stringify({ name, description }),
    })

    if (result.data) {
      // Invalidate products cache
      this.invalidateCache("product")
      console.log("Product created successfully")
    }

    return result
  }

  async updateProduct(id: string, name: string, description: string): Promise<ApiResponse<any>> {
    const result = await this.requestWithRetry("/product/", {
      method: "PUT",
      body: JSON.stringify({ id, name, description }),
    })

    if (result.data) {
      this.invalidateCache("product")
      console.log("Product updated successfully")
    }

    return result
  }

  async deleteProduct(id: string): Promise<ApiResponse<void>> {
    const result = await this.requestWithRetry("/product/", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    })

    if (!result.error) {
      this.invalidateCache("product")
      console.log("Product deleted successfully")
    }

    return result
  }

  // License methods with caching
  async getLicenses(productId: string): Promise<ApiResponse<any[]>> {
    return this.requestWithRetry(
      `/license/?productId=${productId}`,
      { method: "GET" },
      { cache: true, cacheTTL: 1 * 60 * 1000 }, // Cache for 1 minute
    )
  }

  async createLicense(productId: string, maxActivations: number, expirationDate?: string): Promise<ApiResponse<any>> {
    const result = await this.requestWithRetry("/license/", {
      method: "POST",
      body: JSON.stringify({
        productId,
        maxActivations,
        ...(expirationDate && { expirationDate }),
      }),
    })

    if (result.data) {
      this.invalidateCache("license")
      console.log("License created successfully")
    }

    return result
  }

  async revokeLicense(id: string): Promise<ApiResponse<any>> {
    const result = await this.requestWithRetry("/license/", {
      method: "PUT",
      body: JSON.stringify({
        id,
        status: "revoked",
      }),
    })

    if (result.data) {
      this.invalidateCache("license")
      console.log("License revoked successfully")
    }

    return result
  }

  // Activation methods
  async getActivations(licenseId: string): Promise<ApiResponse<any[]>> {
    return this.requestWithRetry(
      `/activation/?licenseId=${licenseId}`,
      { method: "GET" },
      { cache: true, cacheTTL: 30 * 1000 }, // Cache for 30 seconds
    )
  }

  // Batch operations
  async batchDeleteProducts(productIds: string[]): Promise<ApiResponse<void>> {
    const results = await Promise.allSettled(productIds.map((id) => this.deleteProduct(id)))

    const failures = results.filter((result) => result.status === "rejected").length

    if (failures === 0) {
      console.log(`Successfully deleted ${productIds.length} products`)
      return { data: undefined }
    } else {
      console.log(`Failed to delete ${failures} out of ${productIds.length} products`)
      return { error: `Failed to delete ${failures} products` }
    }
  }

  // Statistics helper
  async getDashboardStats(): Promise<ApiResponse<any>> {
    try {
      const [productsResponse, userResponse] = await Promise.all([this.getProducts(), this.getUser()])

      if (productsResponse.error || userResponse.error) {
        return { error: "Failed to load dashboard statistics" }
      }

      const products = productsResponse.data || []

      // Load licenses for all products
      const licensePromises = products.map((product: any) => this.getLicenses(product.base.id))
      const licenseResponses = await Promise.allSettled(licensePromises)

      let allLicenses: any[] = []
      licenseResponses.forEach((response) => {
        if (response.status === "fulfilled" && response.value.data) {
          allLicenses = [...allLicenses, ...response.value.data]
        }
      })

      const activeLicenses = allLicenses.filter((license) => license.status === "active").length

      const stats = {
        totalProducts: products.length,
        totalLicenses: allLicenses.length,
        activeLicenses,
        recentActivations: 0, // Would need to aggregate from all licenses
      }

      console.log("Dashboard stats loaded successfully")
      return { data: stats }
    } catch (error) {
      console.log("Failed to load dashboard stats:", error)
      return { error: "Failed to load dashboard statistics" }
    }
  }
}

export const enhancedApi = new EnhancedApiClient()
