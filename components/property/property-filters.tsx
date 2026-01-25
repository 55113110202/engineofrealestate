"use client"

import { useState, useEffect } from "react"
import { LocationAutocomplete } from "./location-autocomplete"

type PropertyFiltersProps = {
  selectedCategory: string
  selectedTransactionType: string
  selectedSort: string
  onCategoryChange: (category: string) => void
  onTransactionTypeChange: (type: string) => void
  onSortChange: (sort: string) => void
  categoryCounts: {
    all: number
    residential: number
    commercial: number
    agricultural: number
    projects: number
  }
  transactionCounts: {
    all: number
    sale: number
    rent: number
    lease: number
  }
  searchParams: {
    search: string
    city: string
    area: string
  }
  onSearchChange: (params: Partial<PropertyFiltersProps['searchParams']>) => void
}

export function PropertyFilters({
  selectedCategory,
  selectedTransactionType,
  selectedSort,
  onCategoryChange,
  onTransactionTypeChange,
  onSortChange,
  categoryCounts,
  transactionCounts,
  searchParams,
  onSearchChange,
}: PropertyFiltersProps) {
  const [localSearch, setLocalSearch] = useState(searchParams.search || "")
  
  useEffect(() => {
    setLocalSearch(searchParams.search || "")
  }, [searchParams.search])
  
  const handleSearchChange = (key: keyof typeof searchParams, value: string) => {
    onSearchChange({ [key]: value })
  }

  useEffect(() => {
    // Debounce search - update after user stops typing
    const timeoutId = setTimeout(() => {
      if (localSearch !== searchParams.search) {
        onSearchChange({ search: localSearch })
      }
    }, 500)
    
    return () => clearTimeout(timeoutId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localSearch])
  
  const handleTextSearch = (value: string) => {
    setLocalSearch(value)
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="w-12 h-0.5 bg-[#D89E28] mb-2"></div>
        <h2 className="text-lg font-light text-[#2d2d2d] tracking-tight" style={{ letterSpacing: '-0.01em' }}>Filter & Sort</h2>
      </div>

      <div className="space-y-3">
        {/* Search Input */}
        <div>
          <h3 className="text-xs font-light text-[#2d2d2d] mb-2 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Search</h3>
          <input
            type="text"
            placeholder="Search properties..."
            value={localSearch}
            onChange={(e) => handleTextSearch(e.target.value)}
            className="w-full px-3 py-2 border-2 border-[#E5E5E5] text-sm bg-white font-light text-[#2d2d2d] placeholder:text-[#999999] focus:outline-none focus:border-[#D89E28] transition-colors"
          />
          {localSearch && (
            <button
              onClick={() => {
                setLocalSearch("")
                onSearchChange({ search: "" })
              }}
              className="mt-2 text-xs text-[#D89E28] font-light hover:opacity-70 transition-opacity uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}
            >
              Clear search
            </button>
          )}
        </div>

        {/* Location Autocomplete */}
        <LocationAutocomplete
          value={{ city: searchParams.city || "", area: searchParams.area || "" }}
          onChange={(location) => onSearchChange({ city: location.city, area: location.area })}
        />

        <div>
          <h3 className="text-xs font-light text-[#2d2d2d] mb-2 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Property Type</h3>
          <div className="space-y-1.5">
            <button
              onClick={() => onTransactionTypeChange('all')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedTransactionType === 'all'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              All Properties ({transactionCounts.all})
            </button>
            <button
              onClick={() => onTransactionTypeChange('sale')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedTransactionType === 'sale'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              For Sale ({transactionCounts.sale})
            </button>
            <button
              onClick={() => onTransactionTypeChange('rent')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedTransactionType === 'rent'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              For Rent ({transactionCounts.rent})
            </button>
            <button
              onClick={() => onTransactionTypeChange('lease')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedTransactionType === 'lease'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              For Lease ({transactionCounts.lease})
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-light text-[#2d2d2d] mb-2 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Property Category</h3>
          <div className="space-y-1.5">
            <button
              onClick={() => onCategoryChange('all')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              All Categories ({categoryCounts.all})
            </button>
            <button
              onClick={() => onCategoryChange('residential')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedCategory === 'residential'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              Residential ({categoryCounts.residential})
            </button>
            <button
              onClick={() => onCategoryChange('commercial')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedCategory === 'commercial'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              Commercial ({categoryCounts.commercial})
            </button>
            <button
              onClick={() => onCategoryChange('agricultural')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedCategory === 'agricultural'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              Agricultural ({categoryCounts.agricultural})
            </button>
            <button
              onClick={() => onCategoryChange('project')}
              className={`w-full text-left px-3 py-2 border-2 text-sm font-light transition-all ${
                selectedCategory === 'project'
                  ? 'bg-[#D89E28] border-[#D89E28] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#2d2d2d] hover:border-[#D89E28]'
              }`}
            >
              Projects ({categoryCounts.projects})
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-light text-[#2d2d2d] mb-2 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Sort By</h3>
          <select
            value={selectedSort}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-3 py-2 border-2 border-[#E5E5E5] text-sm font-light bg-white text-[#2d2d2d] focus:outline-none focus:border-[#D89E28] transition-colors"
            style={{ color: '#2d2d2d' }}
          >
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="area-asc">Area: Low to High</option>
            <option value="area-desc">Area: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  )
}

