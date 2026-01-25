import { NextRequest, NextResponse } from 'next/server';
import { createServerClient, DATABASE_ID, COLLECTIONS, Query } from '@/lib/appwrite';
import { formatIndianNumber } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const countsOnly = searchParams.get('countsOnly') === 'true';

    const { databases } = createServerClient();

    // If only counts are requested, return them efficiently
    if (countsOnly) {
      const baseQueries = [
        Query.equal('listing_status', 'listed'),
        Query.equal('approval_status', 'approved'),
        Query.equal('live_status', 'live'),
      ];

      // Fetch total count and counts by category/transaction in parallel
      const [allProps, residential, commercial, agricultural, projects, sale, rent, lease] = await Promise.all([
        databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTY_LISTINGS, [...baseQueries, Query.limit(1)]),
        databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTY_LISTINGS, [...baseQueries, Query.equal('category', 'residential'), Query.limit(1)]),
        databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTY_LISTINGS, [...baseQueries, Query.equal('category', 'commercial'), Query.limit(1)]),
        databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTY_LISTINGS, [...baseQueries, Query.equal('category', 'agricultural'), Query.limit(1)]),
        databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTY_LISTINGS, [...baseQueries, Query.equal('category', 'project'), Query.limit(1)]),
        databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTY_LISTINGS, [...baseQueries, Query.equal('transaction_type', 'sale'), Query.limit(1)]),
        databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTY_LISTINGS, [...baseQueries, Query.equal('transaction_type', 'rent'), Query.limit(1)]),
        databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTY_LISTINGS, [...baseQueries, Query.equal('transaction_type', 'lease'), Query.limit(1)]),
      ]);

      return NextResponse.json({
        success: true,
        counts: {
          categoryCounts: {
            all: allProps.total,
            residential: residential.total,
            commercial: commercial.total,
            agricultural: agricultural.total,
            projects: projects.total,
          },
          transactionCounts: {
            all: allProps.total,
            sale: sale.total,
            rent: rent.total,
            lease: lease.total,
          }
        }
      });
    }

    const category = searchParams.get('category');
    const transactionType = searchParams.get('transactionType');
    const sort = searchParams.get('sort') || 'newest';
    const limit = parseInt(searchParams.get('limit') || '100');
    const offset = parseInt(searchParams.get('offset') || '0');

    // Search parameter
    const searchText = searchParams.get('search');

    // Location filters
    const cityFilter = searchParams.get('city');
    const areaFilter = searchParams.get('area');

    const queries: any[] = [
      Query.limit(limit),
      Query.offset(offset),
      // Enforce only live, approved, listed properties
      Query.equal('listing_status', 'listed'),
      Query.equal('approval_status', 'approved'),
      Query.equal('live_status', 'live'),
    ];

    // CATEGORY/TYPE indexes
    // Use composite index if both category and transaction_type are provided
    if (category && category !== 'all' && transactionType && transactionType !== 'all') {
      // Use composite index: city_category or city_transaction
      // For now, use individual indexes (Appwrite will optimize)
      queries.push(Query.equal('category', category.toLowerCase()));
      queries.push(Query.equal('transaction_type', transactionType.toLowerCase()));
    } else {
      if (category && category !== 'all') {
        queries.push(Query.equal('category', category.toLowerCase()));
      }

      if (transactionType && transactionType !== 'all') {
        queries.push(Query.equal('transaction_type', transactionType.toLowerCase()));
      }
    }

    // LOCATION FILTERS - Direct city/area filtering
    if (cityFilter && cityFilter.trim()) {
      queries.push(Query.equal('city', cityFilter.trim()));
      console.log('[API] ✓ Using city filter:', cityFilter.trim());
    }
    if (areaFilter && areaFilter.trim()) {
      queries.push(Query.equal('area', areaFilter.trim()));
      console.log('[API] ✓ Using area filter:', areaFilter.trim());
    }

    // SEARCH/LOOKUP - Optimized to use all available indexes
    if (searchText && searchText.trim()) {
      const searchTerm = searchText.trim();
      const searchTermLower = searchTerm.toLowerCase();

      console.log('[API] Search term received:', searchTerm);

      let searchApplied = false;

      // 1. Pincode search (6 digits) - Uses idx_pincode
      if (/^\d{6}$/.test(searchTerm)) {
        queries.push(Query.equal('pincode', searchTerm));
        console.log('[API] ✓ Using idx_pincode:', searchTerm);
        searchApplied = true;
      }
      // 2. Category keywords - Uses idx_category
      else if (['residential', 'commercial', 'agricultural', 'industrial'].includes(searchTermLower)) {
        queries.push(Query.equal('category', searchTermLower));
        console.log('[API] ✓ Using idx_category:', searchTermLower);
        searchApplied = true;
      }
      // 3. Transaction type keywords - Uses idx_transaction_type
      else if (['rent', 'sale', 'lease', 'sell'].includes(searchTermLower)) {
        const transactionType = searchTermLower === 'sell' ? 'sale' : searchTermLower;
        queries.push(Query.equal('transaction_type', transactionType));
        console.log('[API] ✓ Using idx_transaction_type:', transactionType);
        searchApplied = true;
      }
      // 4. For anything else, try multiple search strategies in order
      else {
        // Try city search first - Uses idx_city
        const cityVariations = [
          searchTerm,
          searchTermLower,
          searchTerm.charAt(0).toUpperCase() + searchTerm.slice(1).toLowerCase(),
          searchTermLower.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
        ];

        // Add common city name variations
        if (searchTermLower === 'bengaluru' || searchTermLower === 'bangalore') {
          cityVariations.push('Bengaluru', 'Bangalore');
        } else if (searchTermLower === 'mumbai' || searchTermLower === 'bombay') {
          cityVariations.push('Mumbai', 'Bombay');
        } else if (searchTermLower === 'delhi' || searchTermLower === 'new delhi') {
          cityVariations.push('Delhi', 'New Delhi');
        }

        for (const cityVar of cityVariations) {
          try {
            const testResult = await databases.listDocuments(
              DATABASE_ID,
              COLLECTIONS.PROPERTY_LISTINGS,
              [Query.equal('city', cityVar), Query.limit(1)]
            );
            if (testResult.documents.length > 0) {
              queries.push(Query.equal('city', cityVar));
              console.log('[API] ✓ Using idx_city:', cityVar);
              searchApplied = true;
              break;
            }
          } catch (error) {
            continue;
          }
        }

        // Try area search - Uses idx_area
        if (!searchApplied) {
          const areaVariations = [
            searchTerm,
            searchTermLower,
            searchTerm.charAt(0).toUpperCase() + searchTerm.slice(1).toLowerCase(),
            searchTermLower.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
          ];

          for (const areaVar of areaVariations) {
            try {
              const testResult = await databases.listDocuments(
                DATABASE_ID,
                COLLECTIONS.PROPERTY_LISTINGS,
                [Query.equal('area', areaVar), Query.limit(1)]
              );
              if (testResult.documents.length > 0) {
                queries.push(Query.equal('area', areaVar));
                console.log('[API] ✓ Using idx_area:', areaVar);
                searchApplied = true;
                break;
              }
            } catch (error) {
              continue;
            }
          }
        }

        // Try property_id search (only if alphanumeric with dashes/underscores) - Uses idx_property_id
        if (!searchApplied && /^[A-Z0-9_-]+$/i.test(searchTerm)) {
          try {
            const upperSearch = searchTerm.toUpperCase();
            const testResult = await databases.listDocuments(
              DATABASE_ID,
              COLLECTIONS.PROPERTY_LISTINGS,
              [Query.equal('property_id', upperSearch), Query.limit(1)]
            );
            if (testResult.documents.length > 0) {
              queries.push(Query.equal('property_id', upperSearch));
              console.log('[API] ✓ Using idx_property_id:', upperSearch);
              searchApplied = true;
            }
          } catch (error) {
            console.log('[API] Property ID search failed');
          }
        }

        // Fulltext search on project_name as final fallback - Uses idx_project_name (fulltext)
        if (!searchApplied) {
          queries.push(Query.search('project_name', searchTerm));
          console.log('[API] ✓ Using idx_project_name (fulltext):', searchTerm);
          searchApplied = true;
        }
      }

      if (!searchApplied) {
        console.warn('[API] ⚠ No search filter applied for:', searchTerm);
      }
    }

    // Sorting using indexed fields
    if (sort === 'newest') {
      queries.push(Query.orderDesc('$createdAt'));
    } else if (sort === 'price-asc') {
      if (transactionType === 'sale') {
        queries.push(Query.orderAsc('sale_price')); // Uses idx_sale_price
      } else if (transactionType === 'rent') {
        queries.push(Query.orderAsc('rent_price')); // Uses idx_rent_price
      } else if (transactionType === 'lease') {
        queries.push(Query.orderAsc('lease_price'));
      } else {
        queries.push(Query.orderDesc('$createdAt'));
      }
    } else if (sort === 'price-desc') {
      if (transactionType === 'sale') {
        queries.push(Query.orderDesc('sale_price')); // Uses idx_sale_price
      } else if (transactionType === 'rent') {
        queries.push(Query.orderDesc('rent_price')); // Uses idx_rent_price
      } else if (transactionType === 'lease') {
        queries.push(Query.orderDesc('lease_price'));
      } else {
        queries.push(Query.orderDesc('$createdAt'));
      }
    } else if (sort === 'area-asc') {
      queries.push(Query.orderAsc('super_built_up_area')); // Uses idx_area_size
    } else if (sort === 'area-desc') {
      queries.push(Query.orderDesc('super_built_up_area')); // Uses idx_area_size
    } else {
      queries.push(Query.orderDesc('$createdAt'));
    }

    const properties = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.PROPERTY_LISTINGS,
      queries
    );

    // Fetch SEO documents for all properties to get slugs (PROPERTY_SEO is single source of truth for slug)
    const propertyIds = properties.documents.map((p: any) => p.$id);
    const seoSlugMap = new Map<string, string>();

    // Fetch SEO documents in batches if needed
    if (propertyIds.length > 0) {
      try {
        // Try to get SEO documents - we'll fetch them individually or in a batch
        // For now, we'll fetch them one by one (can be optimized later)
        await Promise.all(
          propertyIds.map(async (id: string) => {
            try {
              const seoDoc = await databases.getDocument(
                DATABASE_ID,
                COLLECTIONS.PROPERTY_SEO,
                id
              );
              if (seoDoc?.slug) {
                seoSlugMap.set(id, seoDoc.slug);
              }
            } catch {
              // SEO document doesn't exist for this property - use fallback
            }
          })
        );
      } catch (error) {
        console.error('[API] Error fetching SEO documents:', error);
      }
    }

    const formattedProperties = properties.documents
      .map((prop: any) => {

        const categoryValue = typeof prop.category === 'string' ? prop.category.toLowerCase() : ''

        const projectPricingRaw = typeof prop.project_pricing === 'string' ? prop.project_pricing.trim() : ''

        const projectPrice = projectPricingRaw

          ? (projectPricingRaw.startsWith('₹') ? projectPricingRaw : `₹ ${projectPricingRaw}`)

          : ''


        const price = categoryValue === 'project' && projectPrice

          ? projectPrice

          : prop.sale_price

            ? `₹${formatIndianNumber(prop.sale_price)}`

            : prop.rent_price

              ? `₹${formatIndianNumber(prop.rent_price)} /Month`

              : prop.lease_price

                ? `₹${formatIndianNumber(prop.lease_price)}`

                : 'Price on request';

        const rawPriceValue = categoryValue === 'project' ? undefined : (prop.sale_price || prop.rent_price || prop.lease_price);
        const rawPrice = rawPriceValue !== undefined && rawPriceValue !== null && rawPriceValue !== ''
          ? Number(rawPriceValue)
          : undefined;
        // Ensure it's a valid number
        const rawPriceFinal = rawPrice !== undefined && !isNaN(rawPrice) ? rawPrice : undefined;

        const photos = prop.photos ? prop.photos.split(/,\s*/).filter((p: string) => p.trim()) : [];
        const featuredPhoto = prop.featured_photo ? prop.featured_photo.trim() : null;

        // Skip properties without photos or featured_photo
        if (photos.length === 0 && !featuredPhoto) {
          return null;
        }

        // Use slug from PROPERTY_SEO (single source of truth) or fallback to document ID
        const slug = seoSlugMap.get(prop.$id) || prop.slug || prop.$id;

        return {
          id: prop.$id,
          slug: slug,
          title: prop.title || 'Untitled Property',
          category: prop.category || 'Residential',
          type: prop.category_type || 'Apartment',
          transactionType: prop.transaction_type || 'sale',
          price,
          rawPrice: rawPriceFinal,
          description: prop.description || '',
          photos,
          featuredPhoto,
          location: {
            address: prop.short_address || prop.address_for_frontend || '',
            area: prop.area || '',
            city: prop.city || 'Bengaluru',
            state: prop.state || 'Karnataka',
            pincode: prop.pincode || '',
          },
          specs: {
            bedrooms: prop.bedrooms || 0,
            bathrooms: prop.bathrooms || 0,
            area: prop.super_built_up_area
              ? `${prop.super_built_up_area.toLocaleString('en-IN')} sq ft`
              : prop.total_site_area
                ? `${prop.total_site_area.toLocaleString('en-IN')} sq ft`
                : 'N/A',
            yearBuilt: prop.property_age || 'N/A',
          },
          extendedSpecs: [
            prop.car_parking_number ? { label: 'Car Parking', value: prop.car_parking_number.toString() } : null,
            prop.door_facing ? { label: 'Door', value: prop.door_facing } : null,
            prop.property_floor ? { label: 'Floor', value: `${prop.property_floor}${prop.total_floors ? ` of ${prop.total_floors}` : ''}` } : null,
            prop.lift ? { label: 'Lift', value: 'Yes' } : null,
            prop.uds_sqft ? { label: 'UDS', value: `${prop.uds_sqft} sq ft` } : null,
            prop.property_age ? { label: 'Age', value: prop.property_age } : null,
            prop.flooring ? { label: 'Flooring', value: prop.flooring } : null,
          ].filter(Boolean),
          usps: prop.usps ? prop.usps.split(', ').filter((u: string) => u.trim()) : [],
          amenities: prop.amenities ? prop.amenities.split(', ').filter((a: string) => a.trim()) : [],
          certificationStatus: prop.certification_status || 'not_certified',
          acres: (prop.acers !== undefined && prop.acers !== null && prop.acers !== '') ? Number(prop.acers) : ((prop.acres !== undefined && prop.acres !== null && prop.acres !== '') ? Number(prop.acres) : undefined),
          guntas: (prop.guntas !== undefined && prop.guntas !== null && prop.guntas !== '') ? Number(prop.guntas) : undefined,
          createdAt: prop.$createdAt,
        };
      })
      .filter((prop: any) => prop !== null);

    return NextResponse.json({
      success: true,
      properties: formattedProperties,
      total: properties.total,
    });
  } catch (error: any) {
    console.error('[API] Get Properties Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch properties',
        details: error.message,
      },
      { status: 500 }
    );
  }
}

