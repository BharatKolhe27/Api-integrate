import { apiClient } from "./client"
import type { ProductsItemResponse } from "./type"

export async function fetchProducts(): Promise<ProductsItemResponse> {
  const { data } = await apiClient.get<ProductsItemResponse>("/products")
  return data
}