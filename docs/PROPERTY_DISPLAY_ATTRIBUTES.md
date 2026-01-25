# Property Display Page - All Attributes Used

## From PROPERTY_LISTINGS Collection

### Basic Information
- `$id` - Document ID
- `property_id` - Property ID
- `title` - Property title
- `description` - Property description
- `category` - Property category (residential, commercial, agricultural, industrial)
- `category_type` - Property type (e.g., flat, house, shop)
- `transaction_type` - Transaction type (sale, rent, lease)

### Pricing
- `sale_price` - Sale price
- `rent_price` - Rent price per month
- `lease_price` - Lease price per month
- `rent_yielding` - Rental yield amount

### Location
- `short_address` - Short address (primary)
- `address_for_frontend` - Address for frontend (fallback)
- `area` - Area name (fallback)
- `city` - City name
- `state` - State name
- `pincode` - Pincode
- `google_location_pin_frontend` - Google Maps location (primary)
- `google_location` - Google Maps location (fallback)

### Media
- `photos` - Comma-separated list of photo URLs
- `youtube_link` - YouTube video link

### Specifications
- `bedrooms` - Number of bedrooms
- `bathrooms` - Number of bathrooms
- `super_built_up_area` - Super built-up area in sq ft (primary)
- `total_site_area` - Total site area in sq ft (fallback)
- `property_age` - Property age
- `property_floor` - Floor number
- `total_floors` - Total number of floors
- `car_parking_number` - Number of car parking spaces
- `door_facing` - Door facing direction
- `lift` - Lift availability (boolean)
- `uds_sqft` - UDS (Undivided Share) in sq ft
- `flooring` - Flooring type

### Features & Amenities
- `usps` - Unique Selling Propositions (comma-separated)
- `amenities` - Amenities list (comma-separated)

### Legal & Documents
- `title_legal` - Title legal status
- `other_title` - Ownership type
- `existing_loan` - Existing loan status (boolean)

### Rental Terms
- `rent_terms` - Rental/Lease terms and conditions

### Agent/CSM Information
- `peteam_csm_name` - CSM name
- `CSM_designation` - CSM designation
- `peteam_csm_no` - CSM phone number
- `csm_photo` - CSM photo URL

### Connectivity
- `nearest_location` - Nearest location/landmark

### Legacy/Backward Compatibility
- `slug` - Old slug field (deprecated, PROPERTY_SEO is now source of truth)

---

## From PROPERTY_SEO Collection

### SEO Fields
- `slug` - SEO-friendly slug (SINGLE SOURCE OF TRUTH)
- `meta_title` - SEO meta title
- `meta_description` - SEO meta description
- `meta_keywords` - SEO meta keywords
- `og_image` - Open Graph image URL
- `canonical_url` - Canonical URL

---

## Display Components Usage

### PropertyHeader Component
- `propertyId`
- `title` (uses `seoData.meta_title` if available, else `prop.title`)
- `price`
- `category`
- `type`
- `location` (formatted as "address, city, state")
- `transactionType`
- `uniqueSellingPropositions`

### PropertyGallery Component
- `media` - Array of media objects (images + videos)
  - Generated from `photos` and `youtube_link`

### PropertyDetails Component
- `price`
- `category`
- `type`
- `specs` (bedrooms, bathrooms, area, yearBuilt)
- `description`
- `features` (amenities)
- `location`
- `uniqueSellingPropositions`
- `extendedSpecs` (car parking, door facing, floor, lift, UDS, age, flooring)
- `amenities`
- `documentStatus` (title, ownership, loan)
- `rentalYield`
- `floorPlanImage`
- `connectivity`
- `rentTerms` (shown as "Rental Terms & Conditions" or "Lease Terms & Conditions" based on `transactionType`)

### PropertyMap Component
- `mapEmbedUrl` - Generated from `google_location_pin_frontend` or `google_location`

### PropertyAgent Component
- `agent` object:
  - `name` (from `peteam_csm_name`)
  - `role` (from `CSM_designation`)
  - `initials` (generated from name)
  - `phone` (from `peteam_csm_no`)
  - `email` (hardcoded: 'pe@perealtors.com')
  - `photo` (from `csm_photo`)

### PropertyFAQ Component
- `category`
- `propertyType` (type)
- `location` (city)

---

## Summary

**Total Attributes Used: ~45+ fields**

### Core Fields (Always Used):
1. Basic Info: title, description, category, type, transaction_type
2. Pricing: sale_price, rent_price, or lease_price
3. Location: address, city, state, pincode, google_location_pin_frontend
4. Media: photos, youtube_link
5. Specs: bedrooms, bathrooms, area (super_built_up_area or total_site_area), property_age
6. SEO: slug, meta_title, meta_description, meta_keywords, og_image, canonical_url

### Extended Fields (Conditionally Used):
- Extended specs: car_parking_number, door_facing, property_floor, total_floors, lift, uds_sqft, flooring
- Features: usps, amenities
- Legal: title_legal, other_title, existing_loan
- Agent: peteam_csm_name, CSM_designation, peteam_csm_no, csm_photo
- Other: rent_terms, rent_yielding, nearest_location

