import ProductsPageClient from "@/components/product/products-page-client"
import { getProducts, getCategories, getBrands } from "@/lib/data"

export const revalidate = 60

export default async function ProductsPage() {
  const [productsResponse, categories, brands] = await Promise.all([
    getProducts({ pageSize: 48 }),
    getCategories(),
    getBrands(),
  ])

  const products = productsResponse.data || []
  const maxPrice = products.reduce((m, p) => Math.max(m, p.price || 0), 0)

  return <ProductsPageClient initialProducts={products} categories={categories} brands={brands} maxPrice={maxPrice} />
}
