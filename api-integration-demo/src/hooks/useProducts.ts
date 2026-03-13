import { useEffect, useState } from "react"
import { fetchProducts } from "../api/productionApi"
import { mapper } from "../api/mapper"
import type { Productrow } from "../api/mapper"

export function useProducts() {
  const [products, setProducts] = useState<Productrow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts().then((res) => {
      const mapped = res.map(mapper)
      setProducts(mapped)
      setLoading(false)
    })
  }, [])

  return { products, loading }
}