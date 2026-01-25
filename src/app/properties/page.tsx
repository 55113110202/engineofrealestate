"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PropertyCard } from "@/components/property/property-card"
import { PropertyFilters } from "@/components/property/property-filters"

type Property = {
  id: string
  slug: string
  title: string
  category: string
  type: string
  transactionType: string
  price: string
  rawPrice?: number
  description: string
  photos: string[]
  featuredPhoto?: string | null
  location: {
    address: string
    area: string
    city: string
    state: string
    pincode: string
  }
  specs: {
    bedrooms: number
    bathrooms: number
    area: string
    yearBuilt: string
  }
  extendedSpecs?: Array<{ label: string; value: string }>
  certificationStatus?: string
  acres?: number
  guntas?: number
}

const PROPERTIES_PER_PAGE = 12

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedTransactionType, setSelectedTransactionType] = useState("all")
  const [selectedSort, setSelectedSort] = useState("newest")
  const [searchParams, setSearchParams] = useState({
    search: "",
    city: "",
    area: "",
  })
  const [counts, setCounts] = useState({
    categoryCounts: { all: 0, residential: 0, commercial: 0, agricultural: 0, projects: 0 },
    transactionCounts: { all: 0, sale: 0, rent: 0, lease: 0 }
  })

  // Fetch counts once on mount
  useEffect(() => {
    fetchCounts()
  }, [])

  useEffect(() => {
    // Reset to page 1 when filters change
    setCurrentPage(1)
    fetchProperties(1)
  }, [selectedCategory, selectedTransactionType, selectedSort, searchParams])

  const fetchCounts = async () => {
    try {
      const response = await fetch(`/api/get-properties?countsOnly=true`)
      const data = await response.json()
      if (data.success && data.counts) {
        setCounts(data.counts)
      }
    } catch (error) {
      console.error("Failed to fetch counts:", error)
    }
  }

  const fetchProperties = async (page: number) => {
    setLoading(true)
    const offset = (page - 1) * PROPERTIES_PER_PAGE

    try {
      const params = new URLSearchParams()
      if (selectedCategory !== "all") params.append("category", selectedCategory)
      if (selectedTransactionType !== "all") params.append("transactionType", selectedTransactionType)
      params.append("sort", selectedSort)
      params.append("limit", PROPERTIES_PER_PAGE.toString())
      params.append("offset", offset.toString())

      if (searchParams.search && searchParams.search.trim()) {
        params.append("search", searchParams.search.trim())
      }
      if (searchParams.city && searchParams.city.trim()) {
        params.append("city", searchParams.city.trim())
      }
      if (searchParams.area && searchParams.area.trim()) {
        params.append("area", searchParams.area.trim())
      }

      const response = await fetch(`/api/get-properties?${params.toString()}`)
      const data = await response.json()

      if (data.success) {
        setProperties(data.properties || [])
        setTotalCount(data.total || 0)
      } else {
        setProperties([])
        setTotalCount(0)
      }
    } catch (error) {
      console.error("Failed to fetch properties:", error)
      setProperties([])
      setTotalCount(0)
    } finally {
      setLoading(false)
    }
  }

  const totalPages = Math.ceil(totalCount / PROPERTIES_PER_PAGE)

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    fetchProperties(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSearchChange = (newParams: Partial<typeof searchParams>) => {
    setSearchParams(prev => ({ ...prev, ...newParams }))
  }

  const { categoryCounts, transactionCounts } = counts

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header />

      <main className="bg-white">
        <section className="relative bg-gradient-to-br from-[#2d2d2d] via-[#33333a] to-[#44444E] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(216,158,40,0.12),_transparent_60%)]" aria-hidden />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
            <div className="space-y-6">
              <div className="inline-block">
                <div className="w-16 h-0.5 bg-[#D89E28] mb-4"></div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center bg-[#D89E28] px-4 py-1.5 text-xs font-light text-white uppercase tracking-wide" style={{ letterSpacing: '0.1em' }}>
                  Premium Properties
                </span>
                <span className="text-xs uppercase tracking-wide text-[#D89E28]/90 font-light" style={{ letterSpacing: '0.15em' }}>
                  Verified & Validated
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight text-balance tracking-tight" style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}>
                Discover Your Perfect Property
              </h1>
              <p className="text-base text-white/90 max-w-2xl font-light leading-relaxed">
                Explore our curated collection of premium properties. From residential homes to commercial spaces, find the perfect match for your needs.
              </p>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
              <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                <PropertyFilters
                  selectedCategory={selectedCategory}
                  selectedTransactionType={selectedTransactionType}
                  selectedSort={selectedSort}
                  onCategoryChange={setSelectedCategory}
                  onTransactionTypeChange={setSelectedTransactionType}
                  onSortChange={setSelectedSort}
                  categoryCounts={categoryCounts}
                  transactionCounts={transactionCounts}
                  searchParams={searchParams}
                  onSearchChange={handleSearchChange}
                />
              </aside>

              <div>
                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <div className="text-[#666666] font-light">Loading properties...</div>
                  </div>
                ) : properties.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20">
                    <div className="w-12 h-0.5 bg-[#D89E28] mb-6"></div>
                    <p className="text-[#2d2d2d] text-xl font-light mb-2">No properties found</p>
                    <p className="text-[#666666] text-sm font-light">Try adjusting your filters</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {properties.map((property) => (
                        <PropertyCard key={property.id} {...property} />
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="mt-8 pt-6 border-t border-[#E5E5E5]">
                        <div className="flex items-center justify-center gap-2">
                          {/* Previous button */}
                          <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-4 py-2 text-sm font-light border border-[#E5E5E5] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#D89E28] hover:text-[#D89E28] transition-colors"
                          >
                            ← Prev
                          </button>

                          {/* Page numbers */}
                          <div className="flex items-center gap-1">
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                              let pageNum
                              if (totalPages <= 5) {
                                pageNum = i + 1
                              } else if (currentPage <= 3) {
                                pageNum = i + 1
                              } else if (currentPage >= totalPages - 2) {
                                pageNum = totalPages - 4 + i
                              } else {
                                pageNum = currentPage - 2 + i
                              }
                              return (
                                <button
                                  key={pageNum}
                                  onClick={() => handlePageChange(pageNum)}
                                  className={`w-10 h-10 text-sm font-light border transition-colors ${currentPage === pageNum
                                      ? 'bg-[#D89E28] border-[#D89E28] text-white'
                                      : 'border-[#E5E5E5] hover:border-[#D89E28] hover:text-[#D89E28]'
                                    }`}
                                >
                                  {pageNum}
                                </button>
                              )
                            })}
                          </div>

                          {/* Next button */}
                          <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 text-sm font-light border border-[#E5E5E5] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#D89E28] hover:text-[#D89E28] transition-colors"
                          >
                            Next →
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Results count */}
                    <div className="mt-4 text-center text-xs text-[#666666] font-light uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>
                      Showing {((currentPage - 1) * PROPERTIES_PER_PAGE) + 1}-{Math.min(currentPage * PROPERTIES_PER_PAGE, totalCount)} of {totalCount} properties
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

