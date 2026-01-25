import { NextResponse } from 'next/server';
import { createServerClient, DATABASE_ID, COLLECTIONS, Query } from '@/lib/appwrite';

export async function GET() {
  try {
    const { databases } = createServerClient();

    // Fetch all properties to extract unique locations
    const properties = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.PROPERTY_LISTINGS,
      [Query.limit(500)]
    );

    // Extract unique cities and areas with counts
    const cityMap = new Map<string, number>();
    const areaMap = new Map<string, { count: number; city: string }>();

    properties.documents.forEach((prop: any) => {
      // Count cities
      if (prop.city && prop.city.trim()) {
        const city = prop.city.trim();
        cityMap.set(city, (cityMap.get(city) || 0) + 1);
      }

      // Count areas with their city
      if (prop.area && prop.area.trim()) {
        const area = prop.area.trim();
        const city = prop.city?.trim() || '';
        const existing = areaMap.get(area);
        if (existing) {
          areaMap.set(area, { count: existing.count + 1, city: existing.city });
        } else {
          areaMap.set(area, { count: 1, city });
        }
      }
    });

    // Format locations
    const cities = Array.from(cityMap.entries())
      .map(([name, count]) => ({
        name,
        type: 'city' as const,
        count,
      }))
      .sort((a, b) => b.count - a.count);

    const areas = Array.from(areaMap.entries())
      .map(([name, data]) => ({
        name,
        type: 'area' as const,
        count: data.count,
        city: data.city,
      }))
      .sort((a, b) => b.count - a.count);

    return NextResponse.json({
      success: true,
      locations: {
        cities,
        areas,
        all: [...cities, ...areas].sort((a, b) => b.count - a.count),
      },
    });
  } catch (error: any) {
    console.error('[API] Get Locations Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch locations',
        details: error.message,
      },
      { status: 500 }
    );
  }
}
