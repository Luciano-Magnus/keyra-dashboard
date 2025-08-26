// API configuration and client for Keyra API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1"

export interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
}

export interface BaseInterface {
    id: string
    createAt: string
    updateAt?: string
    deleteAt?: string
}

export interface User {
  base: BaseInterface
  name: string
  email: string
  adminToken: string
  apiToken: string
}

export interface Product {
  base: BaseInterface
  name: string
  description: string
  idUser: string
}

export interface License {
  base: BaseInterface
  key: string
  maxActivations: number
  currentActivations: number
  expirationDate?: string
  status: string
  productId: string
  userId: string
}

export interface Activation {
  base: BaseInterface
  licenseId: number
  deviceId: string
  ipAddress: string
  operatingSystem: string
}

class ApiClient {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("keyra_token")
    return {
      "Content-Type": "application/json",
      ...(token && { "X-API-Key": token }),
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          ...this.getAuthHeaders(),
          ...options.headers,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        return { error: data.message || "An error occurred" }
      }

      return { data }
    } catch (error) {
      return { error: "Network error occurred" }
    }
  }

  // Auth methods
  async createUser(name: string, email: string): Promise<ApiResponse<User>> {
    return this.request<User>("/user/create", {
      method: "POST",
      body: JSON.stringify({ name, email }),
    })
  }

  async login(token: string): Promise<ApiResponse<User>> {
    return this.request<User>("/user/login", {
      method: "POST",
      body: JSON.stringify({ token }),
    })
  }

  async getUser(): Promise<ApiResponse<User>> {
    return this.request<User>("/user/")
  }

  // Product methods
  async getProducts(limit?: number, offset?: number): Promise<ApiResponse<Product[]>> {
    const params = new URLSearchParams()
    if (limit) params.append("limit", limit.toString())
    if (offset) params.append("offset", offset.toString())

    return this.request<Product[]>(`/product/?${params.toString()}`)
  }

  async createProduct(name: string, description: string): Promise<ApiResponse<Product>> {
    return this.request<Product>("/product/", {
      method: "POST",
      body: JSON.stringify({
          name,
          description
      }),
    })
  }

  async updateProduct(id: string, name: string, description: string): Promise<ApiResponse<Product>> {
    return this.request<Product>(`/product/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name, description }),
    })
  }

  async deleteProduct(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/product/${id}`, {
      method: "DELETE",
    })
  }

  // License methods
  async getLicenses(productId: string): Promise<ApiResponse<License[]>> {
    return this.request<License[]>(`/license/product/${productId}`)
  }

  async createLicense(
    productId: string,
    maxActivations: number,
    expirationDate?: string,
  ): Promise<ApiResponse<License>> {
    const status = expirationDate ? "active" : "pending"
    const currentActivations = 0
    return this.request<License>("/license/", {
      method: "POST",
      body: JSON.stringify({
        productId,
        maxActivations,
        status,
        currentActivations,
        ...(expirationDate && { expirationDate }),
      }),
    })
  }

  async revokeLicense(id: string): Promise<ApiResponse<License>> {
    return this.request<License>("/license/", {
      method: "PUT",
      body: JSON.stringify({
        id,
        status: "revoked",
      }),
    })
  }

  // Activation methods
  async getActivations(licenseId: string): Promise<ApiResponse<Activation[]>> {
    return this.request<Activation[]>(`/activation/license/${licenseId}`)
  }
}

export const api = new ApiClient()

// Keep existing interfaces for backward compatibility
export type { User, Product, License, Activation }
