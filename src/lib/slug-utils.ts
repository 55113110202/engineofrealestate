/**
 * Generate a folder-friendly slug from property data
 * This is used to organize Cloudinary uploads by property
 * Must match the server-side slug generation logic
 */
export function generatePropertyFolderName(
    category: string,
    propertyType: string,
    transactionType: string,
    propertyData: {
        bedrooms?: number | string;
        area?: string;
        city?: string;
        title?: string;
        project_name?: string;
    }
): string {
    const parts: string[] = [];

    // Special handling for project category
    if (category.toLowerCase() === 'project') {
        if (propertyData.project_name) {
            const cleanProjectName = propertyData.project_name
                .toLowerCase()
                .replace(/[^a-z0-9\s]/g, '')
                .replace(/\s+/g, '-')
                .substring(0, 40);
            if (cleanProjectName) {
                parts.push(cleanProjectName);
            }
        } else if (propertyData.title) {
            const cleanTitle = propertyData.title
                .toLowerCase()
                .replace(/[^a-z0-9\s]/g, '')
                .replace(/\s+/g, '-')
                .substring(0, 40);
            if (cleanTitle) {
                parts.push(cleanTitle);
            }
        } else {
            parts.push('project');
        }
    } else {
        // Add bedrooms (BHK) if available
        if (propertyData.bedrooms) {
            parts.push(`${propertyData.bedrooms}bhk`);
        }

        // Add property type
        const typeMap: Record<string, string> = {
            'flat': 'flat',
            'house': 'house',
            'builderfloor': 'builder-floor',
            'site': 'site',
            'shop': 'shop',
            'showroom': 'showroom',
            'officespace': 'office-space',
            'space': 'commercial-space',
            'building': 'commercial-building',
            'industrialbuilding': 'industrial-building',
            'land': 'land',
            'business': 'business',
        };

        const cleanType = propertyType.toLowerCase().replace(/_/g, '-');
        parts.push(typeMap[cleanType] || cleanType);
    }

    // Add transaction type
    const transactionMap: Record<string, string> = {
        'rent': 'for-rent',
        'sale': 'for-sale',
        'lease': 'for-lease',
    };
    parts.push(transactionMap[transactionType.toLowerCase()] || `for-${transactionType.toLowerCase()}`);

    // Add location (area or city)
    if (propertyData.area) {
        const cleanArea = propertyData.area
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '-')
            .substring(0, 30);
        if (cleanArea) {
            parts.push(`in-${cleanArea}`);
        }
    } else if (propertyData.city) {
        const cleanCity = propertyData.city
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '-')
            .substring(0, 30);
        if (cleanCity) {
            parts.push(`in-${cleanCity}`);
        }
    }

    // Join parts and clean up
    let folderName = parts.join('-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 80);

    // If folder name is too short, use a generic name
    if (folderName.length < 5) {
        folderName = `${category}-${propertyType}`.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    }

    return folderName;
}
