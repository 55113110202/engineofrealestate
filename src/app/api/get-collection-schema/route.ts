import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const collectionId = searchParams.get('collectionId') || process.env.COLLECTION_PROPERTY_LISTINGS || '69765961dbf13d704ddc'; // PROPERTY_LISTINGS

    const endpoint = process.env.APPWRITE_ENDPOINT;
    const projectId = process.env.APPWRITE_PROJECT_ID;
    const apiKey = process.env.APPWRITE_API_KEY;
    const databaseId = process.env.APPWRITE_DATABASE_ID || '6976581d000631f6e0ac';

    const response = await fetch(
      `${endpoint}/databases/${databaseId}/collections/${collectionId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Appwrite-Project': projectId!,
          'X-Appwrite-Key': apiKey!,
        },
      }
    );

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json(
        { success: false, error: 'Failed to fetch collection schema', details: error },
        { status: response.status }
      );
    }

    const data = await response.json();

    // Extract attribute information
    const attributes = data.attributes.map((attr: any) => ({
      key: attr.key,
      type: attr.type,
      required: attr.required,
      array: attr.array,
      size: attr.size,
      default: attr.default,
    }));

    return NextResponse.json({
      success: true,
      collectionName: data.name,
      collectionId: data.$id,
      totalAttributes: attributes.length,
      attributes: attributes,
    });
  } catch (error: any) {
    console.error('[API] Get Collection Schema Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}
