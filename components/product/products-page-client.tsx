"use client"

import React, { useMemo, useState } from "react"
import { ProductGrid } from "./product-grid"
import { ProductFilters } from "@/components/filters/product-filters"
import { SortSelect } from "@/components/filters/sort-select"
import type { Product, Category, Brand, FilterOptions } from "@/lib/types"

interface ProductsPageClientProps {
  initialProducts: Product[]
  categories?: Category[]
  brands?: Brand[]
  initialFilters?: FilterOptions
  maxPrice?: number
}

export default function ProductsPageClient({
  initialProducts,
  categories = [],
  brands = [],
  initialFilters = {},
  maxPrice,
}: ProductsPageClientProps) {
  const [filters, setFilters] = useState<FilterOptions>(initialFilters)
  const [sortBy, setSortBy] = useState<FilterOptions["sortBy"]>(initialFilters.sortBy || "popular")

  const computedMaxPrice =
    maxPrice || (initialProducts.reduce((m, p) => Math.max(m, p.price || 0), 0) as number) || 50000

  const filteredProducts = useMemo(() => {
    let result = initialProducts.slice()

    if (filters.categories && filters.categories.length > 0) {
      result = result.filter((p) => filters.categories!.includes(p.categoryId))
    }

    if (filters.brands && filters.brands.length > 0) {
      result = result.filter((p) => filters.brands!.includes(p.brandId))
    }

    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= (filters.minPrice as number))
    }

    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= (filters.maxPrice as number))
    }

    if (filters.inStock) {
      result = result.filter((p) => p.stock > 0)
    }

    // Sorting
    switch (sortBy) {
      case "price-asc":
        result = result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result = result.sort((a, b) => b.price - a.price)
        break
      case "name":
        result = result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "newest":
        result = result.sort(
          (a, b) => new Date((b.createdAt as string) || 0).getTime() - new Date((a.createdAt as string) || 0).getTime(),
        )
        break
      default:
        break
    }

    return result
  }, [initialProducts, filters, sortBy])

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground">Browse our product selection</p>
        </div>

        <div className="flex items-center gap-3">
          <SortSelect value={sortBy} onChange={(v) => setSortBy(v)} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <ProductFilters categories={categories} brands={brands} filters={filters} onFilterChange={setFilters} maxPrice={computedMaxPrice} />

        <div>
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </div>
  )
}
