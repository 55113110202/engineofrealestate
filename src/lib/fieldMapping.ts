// PE Realtors Form Field Mapping - Updated for 17 Templates
// Based on new requirements with Appwrite field names

// Category-specific USP suggestions
export const getUSPSuggestions = (category: string, propertyType: string): string[] => {
  const key = `${category}_${propertyType}`;
  
  // Commercial Shop Rent USPs
  if (key.includes('commercial_shop_rent')) {
    return [
      'Vaastu Compliant',
      'Corner Plot',
      'Spacious and Well-Designed Interiors',
      'Spacious',
      'Well Ventilated',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'Newly Built',
      'High Footfall and Customer Traffic',
      'Attractive Frontage and Visibility',
      'Prime Location and Accessibility',
      'Potential for Business Growth and Expansion',
      'Ample Public Parking Space',
      'Adequate Power and Water Supply',
    ];
  }
  
  // Commercial Showroom Rent USPs
  if (key.includes('commercial_showroom_rent')) {
    return [
      'Premium Location',
      'High Visibility',
      'Large Display Windows',
      'Spacious Interiors',
      'High Ceiling',
      'Marble/Granite Flooring',
      'Central AC',
      'Ample Parking',
      'Lift Available',
      'Modern Facade',
      'LED Lighting',
      'Trial Room Space',
      'Storage Area',
      'Manager Cabin',
      'Washroom Facilities',
      'Power Backup',
      'CCTV Coverage',
      'Fire Safety Compliant',
      'Brand Signage Space',
      'Suitable for Automobile/Furniture/Electronics',
    ];
  }
  
  // Commercial Office Space Rent USPs
  if (key.includes('commercial_officespace_rent')) {
    return [
      'IT Park/SEZ Location',
      'Grade A Building',
      'Furnished Office',
      'Workstations Ready',
      'Meeting Rooms',
      'Conference Room',
      'Cafeteria Access',
      'Lift Available',
      'Central AC',
      'Power Backup',
      'High Speed Internet Ready',
      'Ample Parking',
      'Reception Area',
      'Pantry Facility',
      'Washrooms on Floor',
      'CCTV Security',
      '24x7 Access',
      'Fire Safety Compliant',
      'Near Metro/IT Hub',
      'Suitable for IT/Corporate',
    ];
  }
  
  // Commercial Space Rent USPs (Generic)
  if (key.includes('commercial_space_rent')) {
    return [
      'Flexible Layout',
      'Open Plan Space',
      'Prime Location',
      'Main Road Access',
      'Good Connectivity',
      'Ample Parking',
      'Three Phase Power',
      'Water Connection',
      'Washroom Facility',
      'Lift Available',
      'Loading Bay',
      'Wide Entrance',
      'High Ceiling',
      'Natural Light',
      'Ventilation',
      'Power Backup',
      'CCTV Security',
      'Fire Safety',
      'Suitable for Multiple Uses',
      'Easy Customization',
    ];
  }
  
  // Commercial Building Rent USPs
  if (key.includes('commercial_building_rent')) {
    return [
      'Standalone Building',
      'Multiple Floors Available',
      'Lift Facility',
      'Ample Parking',
      'Main Road Facing',
      'Corner Property',
      'Wide Road Access',
      'Three Phase Power',
      'Water Connection',
      'Washrooms on Each Floor',
      'Terrace Access',
      'Loading/Unloading Area',
      'Generator Backup',
      'CCTV Surveillance',
      'Fire Safety Equipment',
      'Suitable for Corporate Office',
      'Suitable for Hospital/Clinic',
      'Suitable for Educational Institute',
      'Suitable for Bank/Financial Services',
      'Prime Commercial Hub',
    ];
  }
  
  // Commercial Industrial Building Rent USPs
  if (key.includes('commercial_industrialbuilding_rent')) {
    return [
      'Industrial Area Location',
      'High Ceiling (20+ ft)',
      'Heavy Load Bearing',
      'Wide Entrance for Trucks',
      'Loading/Unloading Bay',
      'Three Phase Power (High Load)',
      'Overhead Crane Provision',
      'Mezzanine Floor',
      'Office Space Included',
      'Worker Washrooms',
      'Ample Parking',
      'Compound Wall',
      'Security Cabin',
      'Fire Safety Compliant',
      'Pollution Clearance',
      'Water Connection',
      'Drainage System',
      'Suitable for Manufacturing',
      'Suitable for Warehouse',
      'Near Highway/Industrial Hub',
    ];
  }
  
  // Commercial Land Rent USPs
  if (key.includes('commercial_land_rent')) {
    return [
      'Prime Commercial Zone',
      'Main Road Facing',
      'Corner Plot',
      'Rectangular Plot',
      'Level Land',
      'Clear Title',
      'Freehold Property',
      'Wide Road Access',
      'High Visibility',
      'Three Phase Power Available',
      'Water Connection Available',
      'Drainage Facility',
      'Compound Wall',
      'Security Gate',
      'Suitable for Showroom',
      'Suitable for Petrol Pump',
      'Suitable for Restaurant',
      'Suitable for Warehouse',
      'Near Commercial Hub',
      'High Appreciation Potential',
    ];
  }
  
  // Commercial Shop Sale & Commercial Building Sale USPs
  if (key.includes('commercial_shop_sale') || key.includes('commercial_building_sale')) {
    return [
      'Vaastu Compliant',
      'Corner Plot',
      'Spacious and Well-Designed Interiors',
      'Spacious',
      'Well Ventilated',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'Newly Built',
      'High Footfall and Customer Traffic',
      'Attractive Frontage and Visibility',
      'Prime Location and Accessibility',
      'Potential for Business Growth and Expansion',
      'Ample Public Parking Space',
      'Adequate Power and Water Supply',
      'Clear Title and Ownership',
      'Potential for Appreciation and Investment Returns',
      'Strong Investment Potential',
    ];
  }
  
  // Commercial Site Sale & Industrial Site Sale USPs
  if (key.includes('commercial_site') || key.includes('industrial_site')) {
    return [
      'Corner Plot',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'High Footfall and Customer Traffic',
      'Proximity to Markets and Transportation',
      'Clear Title and Ownership',
      'Attractive Frontage and Visibility',
      'Prime Location and Accessibility',
      'Potential for Business Growth and Expansion',
      'Potential for Appreciation and Investment Returns',
      'Strong Investment Potential',
      'Boundary walls constructed',
    ];
  }
  
  // Commercial Business Sale USPs
  if (key.includes('commercial_business')) {
    return [
      'Clear Title and Ownership',
      'Potential for Appreciation and Investment Returns',
      'Strong Investment Potential',
    ];
  }
  
  // Residential Site Sale USPs
  if (key.includes('residential_site')) {
    return [
      'Corner Plot',
      'Secured Gated Community',
      'Borewell Water Availability',
      'Caveri / Municipal Water Connection',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'Proximity to Markets and Transportation',
      'Clear Title and Ownership',
      'Prime Location and Accessibility',
      'Potential for Business Growth and Expansion',
      'Proximity to Schools, Hospitals, and Amenities',
      'Potential for Appreciation and Investment Returns',
      'Strong Investment Potential',
      'Boundary walls constructed',
    ];
  }
  

  
  // Agricultural Land USPs
  if (key.includes('agricultural')) {
    return [
      'Red Soil',
      'Black Soil',
      'Fertile Land',
      'Flat Land',
      'Leveled Land',
      'Clear Title',
      'Freehold Property',
      'Loan Approved',
      'Borewell Available',
      'Canal Water Access',
      'River Nearby',
      'Lake Nearby',
      'Underground Water',
      'Electricity Connection',
      'Three Phase Power',
      'Tar Road Access',
      'Concrete Road',
      'Main Road Facing',
      'Corner Plot',
      'Rectangular Plot',
      'Fencing Done',
      'Compound Wall',
      'Farm House Possible',
      'Coconut Trees',
      'Mango Trees',
      'Fruit Trees',
      'Teak Wood Trees',
      'Suitable for Farming',
      'Suitable for Dairy',
      'Suitable for Poultry',
      'Suitable for Horticulture',
      'Organic Farming Possible',
      'Greenhouse Possible',
      'Peaceful Location',
      'Pollution Free',
      'Near Highway',
      'Near Village',
      'Near Town',
      'Investment Opportunity',
      'High Appreciation',
    ];
  }
  
  // Residential House Rent/Lease USPs
  if (key.includes('residential_house_rent') || key.includes('residential_house_lease')) {
    return [
      'Vaastu Compliant',
      'Corner Plot',
      'Secured Gated Community',
      'Borewell Water Availability',
      'Caveri / Municipal Water Connection',
      'Spacious and Well-Designed Interiors',
      'Spacious',
      'Well Ventilated',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'Newly Built',
      'Proximity to Markets and Transportation',
      'Prime Location and Accessibility',
      'Proximity to Schools, Hospitals, and Amenities',
    ];
  }
  
  // Residential House Sale USPs
  if (key.includes('residential_house_sale')) {
    return [
      'Vaastu Compliant',
      'Corner Plot',
      'Secured Gated Community',
      'Borewell Water Availability',
      'Caveri / Municipal Water Connection',
      'Spacious and Well-Designed Interiors',
      'Spacious',
      'Well Ventilated',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'Newly Built',
      'Proximity to Markets and Transportation',
      'Clear Title and Ownership',
      'Prime Location and Accessibility',
      'Potential for Business Growth and Expansion',
      'Proximity to Schools, Hospitals, and Amenities',
      'Potential for Appreciation and Investment Returns',
      'Strong Investment Potential',
    ];
  }
  
  // Residential Flat Rent/Lease USPs
  if (key.includes('residential_flat_rent') || key.includes('residential_flat_lease')) {
    return [
      'Vaastu Compliant',
      'Secured Gated Community',
      'Borewell Water Availability',
      'Caveri / Municipal Water Connection',
      'Spacious and Well-Designed Interiors',
      'Spacious',
      'Well Ventilated',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'Newly Built',
      'Proximity to Markets and Transportation',
      'Prime Location and Accessibility',
      'Proximity to Schools, Hospitals, and Amenities',
      'Wall Separated Structure',
      'Corner Side Flat',
    ];
  }
  
  // Residential Flat Sale USPs
  if (key.includes('residential_flat_sale')) {
    return [
      'Vaastu Compliant',
      'Corner Plot',
      'Secured Gated Community',
      'Borewell Water Availability',
      'Caveri / Municipal Water Connection',
      'Spacious and Well-Designed Interiors',
      'Spacious',
      'Well Ventilated',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'Newly Built',
      'Proximity to Markets and Transportation',
      'Clear Title and Ownership',
      'Prime Location and Accessibility',
      'Potential for Business Growth and Expansion',
      'Proximity to Schools, Hospitals, and Amenities',
      'Potential for Appreciation and Investment Returns',
      'Strong Investment Potential',
      'Wall Separated Structure',
      'Corner Side Flat',
    ];
  }
  
  // Residential Builder Floor Rent/Lease USPs
  if (key.includes('residential_builderfloor')) {
    return [
      'Vaastu Compliant',
      'Borewell Water Availability',
      'Caveri / Municipal Water Connection',
      'Spacious and Well-Designed Interiors',
      'Spacious',
      'Well Ventilated',
      'Prime Location and Neighborhood',
      'Good Road Width',
      'Newly Built',
      'Proximity to Markets and Transportation',
      'Prime Location and Accessibility',
      'Proximity to Schools, Hospitals, and Amenities',
    ];
  }
  
  // Default residential USPs (fallback)
  return [
    'Vaasthu Compliant',
    'East Facing',
    'North Facing',
    'Corner Plot',
    'Main Road Access',
    'Gated Community',
    '24x7 Security',
    'CCTV Surveillance',
    'Covered Car Parking',
    'Modular Kitchen',
    'Granite Flooring',
    'Vitrified Tiles',
    'Pooja Room',
    'Spacious Balcony',
    'Ready to Move',
    '24x7 Water Supply',
    'Borewell Available',
    'Cauvery Water Connection',
    'Solar Water Heater',
    'Rainwater Harvesting',
    'Power Backup',
    'Lift Available',
    'Near Schools & Markets',
    'Clear Title',
    'Loan Approved Property',
    'West Facing',
    'South Facing',
    'Semi-Furnished',
    'Fully Furnished',
    'Unfurnished',
    'Teakwood Doors',
    'False Ceiling',
    'LED Lighting',
    'Wardrobes in Bedrooms',
    'Utility Area',
    'Store Room',
    'Servant Room',
    'Terrace Access',
    'Open Terrace',
    'Garden Area',
    'Compound Wall',
    'Intercom Facility',
    'Visitor Parking',
    "Children's Play Area",
    'Gym/Fitness Center',
    'Swimming Pool',
    'Clubhouse',
    'Park Facing',
    'Corner House',
    'Independent House',
    'Overhead Water Tank',
    'Underground Sump',
    'Water Purifier/RO System',
    'Sewage Treatment Plant',
    'Waste Management System',
    'Gas Pipeline Connection',
    'Broadband/Fiber Internet Ready',
    'Inverter Backup',
    'Generator Backup',
    'Solar Panels',
    'EV Charging Point',
    'Fire Safety Equipment',
    'Earthquake Resistant Structure',
    'Pest Control Done',
    'Freshly Painted',
    'Waterproofing Done',
  ];
};

export const FIELD_MAPPING: Record<string, string[]> = {
  // Template 1: Residential Builder Floor - Rent (32 fields)
  residential_builderfloor_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'bedrooms', 'bathrooms', 'duplex',
    'balconies', 'super_built_up_area', 'property_age', 'modular_kitchen',
    'door_facing', 'car_parking_available', 'car_parking_number', 'property_floor',
    'lift', 'flooring', 'furnishing', 'pooja_room',
    'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'owner_expectation', 'is_avaialble_immediately',
    'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 2: Residential House - Sale (37 fields)
  residential_house_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'usps', 'gated_community', 'project_name', 'project_type', 'multiple_units', 'units', 'bedrooms', 'bathrooms', 'duplex',
    'balconies', 'super_built_up_area', 'property_age', 'modular_kitchen',
    'door_facing', 'plot_facing', 'construction_type', 'car_parking_available',
    'car_parking_number', 'lift', 'flooring', 'furnishing',
    'pooja_room', 'road_hit', 'is_odd_dimention', 'total_site_area', 'site_breadth', 'site_width',
    'north_side_sft', 'east_side_sft', 'south_side_sft', 'west_side_sft',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'title_legal',
    'other_title', 'amenities', 'title', 'description'
  ],

  // Template 3: Residential House - Rent (38 fields)
  residential_house_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'gated_community', 'project_name', 'project_type', 'bedrooms', 'bathrooms', 'duplex',
    'balconies', 'super_built_up_area', 'property_age',
    'modular_kitchen', 'door_facing', 'car_parking_available', 'car_parking_number',
    'lift', 'flooring', 'furnishing', 'pooja_room', 'road_hit',
    'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'owner_expectation',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'amenities', 'title', 'description'
  ],

  // Template 4: Residential Flat - Sale (35 fields)
  residential_flat_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'maintenance', 'usps', 'gated_community', 'project_name', 'project_type', 'bedrooms', 'bathrooms', 'duplex', 'balconies',
    'super_built_up_area', 'uds_sqft', 'property_age', 'modular_kitchen',
    'door_facing', 'car_parking_available', 'car_parking_number', 'total_floors',
    'property_floor', 'lift', 'flooring', 'furnishing',
    'pooja_room', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'title_legal', 'other_title', 'amenities', 'title', 'description'
  ],

  // Template 5: Residential Flat - Rent (33 fields)
  residential_flat_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'maintenance', 'usps', 'gated_community', 'project_name', 'project_type', 'bedrooms', 'bathrooms',
    'duplex', 'balconies', 'super_built_up_area', 'property_age',
    'modular_kitchen', 'door_facing', 'car_parking_available', 'car_parking_number',
    'total_floors', 'property_floor', 'lift', 'flooring',
    'furnishing', 'pooja_room', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'owner_expectation', 'amenities',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 6: Residential Site - Sale (26 fields)
  residential_site_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'usps', 'gated_community', 'project_name', 'project_type', 'plot_facing', 'road_hit', 'is_odd_dimention', 'total_site_area',
    'site_breadth', 'site_width', 'north_side_sft', 'east_side_sft',
    'south_side_sft', 'west_side_sft', 'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'title_legal', 'other_title', 'amenities', 'title', 'description'
  ],

  // Template 7: Residential Builder Floor - Lease (30 fields)
  residential_builderfloor_lease: [
    'photos', 'lease_price', 'usps', 'bedrooms',
    'bathrooms', 'duplex', 'balconies', 'super_built_up_area', 'property_age',
    'modular_kitchen', 'door_facing', 'car_parking_available', 'car_parking_number',
    'property_floor', 'lift', 'flooring', 'furnishing',
    'pooja_room', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'owner_expectation', 'is_avaialble_immediately',
    'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 8: Residential House - Lease (33 fields)
  residential_house_lease: [
    'photos', 'lease_price', 'usps', 'gated_community', 'project_name', 'project_type', 'bedrooms',
    'bathrooms', 'duplex', 'balconies',
    'super_built_up_area', 'property_age', 'modular_kitchen', 'door_facing',
    'car_parking_available', 'car_parking_number', 'lift', 'flooring',
    'furnishing', 'pooja_room', 'road_hit',
    'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'owner_expectation',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'amenities', 'title', 'description'
  ],

  // Template 9: Residential Flat - Lease (33 fields)
  residential_flat_lease: [
    'photos', 'lease_price', 'usps', 'gated_community', 'project_name', 'project_type', 'bedrooms',
    'bathrooms', 'duplex', 'balconies', 'super_built_up_area',
    'property_age', 'modular_kitchen', 'door_facing', 'car_parking_available',
    'car_parking_number', 'total_floors', 'property_floor', 'lift', 'flooring',
    'furnishing', 'pooja_room', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'owner_expectation', 'amenities', 'is_avaialble_immediately',
    'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 10: Agricultural Land - Sale (12 fields)
  agricultural_land_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'usps', 'acers', 'guntas', 'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'title_legal',
    'other_title', 'title', 'description'
  ],

  // Template 11: Commercial Shop - Sale (24 fields)
  commercial_shop_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'usps', 'super_built_up_area', 'uds_sqft', 'carpet_area',
    'property_age', 'door_facing', 'plot_facing', 'construction_type',
    'car_parking_available', 'car_parking_number', 'total_floors', 'property_floor',
    'lift', 'flooring', 'toilet', 'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'title_legal', 'other_title', 'title', 'description'
  ],

  // Template 12: Commercial Shop - Rent (26 fields)
  commercial_shop_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'super_built_up_area',
    'carpet_area', 'property_age', 'door_facing', 'car_parking_available',
    'car_parking_number', 'total_floors', 'property_floor', 'lift', 'flooring', 'toilet',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 13: Commercial Building - Sale (35 fields)
  commercial_building_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'usps', 'super_built_up_area', 'uds_sqft', 'carpet_area',
    'property_age', 'door_facing', 'plot_facing', 'construction_type',
    'car_parking_available', 'car_parking_number', 'total_floors', 'property_floor',
    'lift', 'flooring', 'toilet', 'is_odd_dimention', 'total_site_area', 'site_breadth', 'site_width',
    'north_side_sft', 'east_side_sft', 'south_side_sft', 'west_side_sft',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'title_legal', 'other_title', 'amenities', 'title', 'description'
  ],

  // Template 14: Commercial Building - Rent (28 fields)
  commercial_building_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'multiple_units', 'units', 'super_built_up_area',
    'carpet_area', 'toilet', 'property_age', 'door_facing', 'car_parking_available',
    'car_parking_number', 'total_floors', 'property_floor', 'lift', 'flooring',
    'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'amenities',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 15: Commercial Showroom - Rent (26 fields)
  commercial_showroom_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'super_built_up_area',
    'carpet_area', 'property_age', 'door_facing', 'car_parking_available',
    'car_parking_number', 'total_floors', 'property_floor', 'lift', 'flooring', 'toilet',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 16: Commercial Office Space - Rent (26 fields)
  commercial_officespace_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'super_built_up_area',
    'carpet_area', 'property_age', 'door_facing', 'car_parking_available',
    'car_parking_number', 'total_floors', 'property_floor', 'lift', 'flooring', 'toilet',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 17: Commercial Space - Rent (26 fields)
  commercial_space_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'super_built_up_area',
    'carpet_area', 'property_age', 'door_facing', 'car_parking_available',
    'car_parking_number', 'total_floors', 'property_floor', 'lift', 'flooring', 'toilet',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 18: Commercial Industrial Building - Rent (28 fields)
  commercial_industrialbuilding_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'multiple_units', 'units', 'super_built_up_area',
    'carpet_area', 'toilet', 'property_age', 'door_facing', 'car_parking_available',
    'car_parking_number', 'total_floors', 'property_floor', 'lift', 'flooring',
    'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'amenities',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 19: Commercial Land - Rent (24 fields)
  commercial_land_rent: [
    'photos', 'rent_price', 'rent_price_negotiable',
    'deposit', 'deposit_negoitable', 'usps', 'plot_facing', 'is_odd_dimention', 'total_site_area', 'site_breadth', 'site_width',
    'north_side_sft', 'east_side_sft', 'south_side_sft', 'west_side_sft',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location',
    'is_avaialble_immediately', 'availability_date', 'rent_terms', 'title', 'description'
  ],

  // Template 20: Industrial Site - Sale (20 fields)
  industrial_site_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'usps', 'is_odd_dimention', 'total_site_area', 'site_breadth', 'site_width',
    'north_side_sft', 'east_side_sft', 'south_side_sft', 'west_side_sft',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'title_legal', 'other_title', 'title', 'description'
  ],

  // Template 21: Commercial Site - Sale (21 fields)
  commercial_site_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'usps', 'plot_facing', 'is_odd_dimention', 'total_site_area', 'site_breadth', 'site_width',
    'north_side_sft', 'east_side_sft', 'south_side_sft', 'west_side_sft',
    'road_width', 'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'title_legal',
    'other_title', 'title', 'description'
  ],

  // Template 22: Commercial Business - Sale (12 fields)
  commercial_business_sale: [
    'photos', 'sale_price', 'sale_price_negotiable',
    'usps', 'super_built_up_area', 'door_facing', 'plot_facing',
    'state', 'city', 'address', 'area', 'pincode', 'google_location', 'nearest_location', 'title', 'description'
  ],
};

export function getFieldsForPropertyType(
  category: string,
  propertyType: string,
  transactionType: string
): string[] {
  const key = `${category}_${propertyType}_${transactionType}`;
  return FIELD_MAPPING[key] || [];
}

export function generateTemplateId(
  category: string,
  propertyType: string,
  transactionType: string
): string {
  const templates: Record<string, string> = {
    residential_builderfloor_rent: 'RES_BF_RENT_01',
    residential_house_sale: 'RES_HOUSE_SALE_01',
    residential_house_rent: 'RES_HOUSE_RENT_01',
    residential_flat_sale: 'RES_FLAT_SALE_01',
    residential_flat_rent: 'RES_FLAT_RENT_01',
    residential_site_sale: 'RES_SITE_SALE_01',
    residential_builderfloor_lease: 'RES_BF_LEASE_01',
    residential_house_lease: 'RES_HOUSE_LEASE_01',
    residential_flat_lease: 'RES_FLAT_LEASE_01',
    agricultural_land_sale: 'AGRI_LAND_SALE_01',
    commercial_shop_sale: 'COM_SHOP_SALE_01',
    commercial_shop_rent: 'COM_SHOP_RENT_01',
    commercial_building_sale: 'COM_BLDG_SALE_01',
    commercial_building_rent: 'COM_BLDG_RENT_01',
    commercial_showroom_rent: 'COM_SHOWROOM_RENT_01',
    commercial_officespace_rent: 'COM_OFFICE_RENT_01',
    commercial_space_rent: 'COM_SPACE_RENT_01',
    commercial_industrialbuilding_rent: 'COM_INDBLDG_RENT_01',
    commercial_land_rent: 'COM_LAND_RENT_01',
    industrial_site_sale: 'IND_SITE_SALE_01',
    commercial_site_sale: 'COM_SITE_SALE_01',
    commercial_business_sale: 'COM_BUS_SALE_01',
    project_project_sale: 'Project_01',
  };

  const key = `${category}_${propertyType}_${transactionType}`;
  return templates[key] || 'UNKNOWN';
}

// Field metadata types
export interface FieldMetadata {
  type: 'text' | 'number' | 'select' | 'radio' | 'textarea' | 'tags' | 'file' | 'date' | 'checkbox' | 'button-select';
  label: string;
  placeholder?: string;
  required: boolean;
  min?: number;
  max?: number;
  step?: number;
  maxLength?: number;
  rows?: number;
  options?: string[];
  suggestions?: string[];
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  conditionalOn?: string; // Field that controls visibility
  conditionalValue?: any; // Value that makes this field visible
  helpText?: string; // Helpful description for the field
}

export const FIELD_METADATA: Record<string, FieldMetadata> = {
  // Basic Info
  title: {
    type: 'text',
    label: 'Property Title',
    placeholder: 'e.g., Spacious 3BHK in Prime Location',
    required: true,
    maxLength: 150,
  },

  // Media
  photos: {
    type: 'file',
    label: 'Photos',
    accept: 'image/*',
    multiple: true,
    maxFiles: 17,
    required: false,
  },
  youtube_link: {
    type: 'text',
    label: 'YouTube Video Link',
    placeholder: 'https://youtube.com/watch?v=...',
    required: false,
  },

  // Pricing
  sale_price: {
    type: 'number',
    label: 'Sale Price (₹)',
    placeholder: 'e.g., 8500000',
    min: 100000,
    required: true,
  },
  sale_price_negotiable: {
    type: 'checkbox',
    label: 'Price Negotiable',
    required: false,
  },
  rent_price: {
    type: 'number',
    label: 'Rent per Month (₹)',
    placeholder: 'e.g., 25000',
    min: 1000,
    required: true,
  },
  rent_price_negotiable: {
    type: 'checkbox',
    label: 'Rent Negotiable',
    required: false,
  },
  lease_price: {
    type: 'number',
    label: 'Lease Price (₹)',
    placeholder: 'e.g., 50000',
    min: 1000,
    required: true,
  },
  deposit: {
    type: 'number',
    label: 'Security Deposit (₹)',
    placeholder: 'e.g., 100000',
    min: 0,
    required: false,
  },
  deposit_negoitable: {
    type: 'checkbox',
    label: 'Deposit Negotiable',
    required: false,
  },
  maintenance: {
    type: 'number',
    label: 'Maintenance (₹/month)',
    placeholder: 'e.g., 2000',
    min: 0,
    required: false,
  },
  rent_yielding: {
    type: 'number',
    label: 'Rent Yielding (₹/month)',
    placeholder: 'Expected rental income',
    min: 0,
    required: false,
  },

  // Property Specs
  bedrooms: {
    type: 'button-select',
    label: 'BHK',
    options: ['1', '2', '3', '4', '5', '6', '7', '8'],
    required: true,
  },
  bathrooms: {
    type: 'button-select',
    label: 'Bathrooms',
    options: ['1', '2', '3', '4', '5', '6', '7', '8'],
    required: true,
  },
  toilet: {
    type: 'button-select',
    label: 'Toilets',
    options: ['0', '1', '2', '3', '4', '5', '6', '7', '8'],
    required: true,
  },
  balconies: {
    type: 'button-select',
    label: 'Balconies',
    options: ['0', '1', '2', '3', '4', '5', '6', '7'],
    required: false,
  },
  duplex: {
    type: 'checkbox',
    label: 'Duplex',
    required: false,
  },
  multiple_units: {
    type: 'checkbox',
    label: 'Multiple Units',
    required: false,
  },
  units: {
    type: 'number',
    label: 'Number of Units',
    min: 2,
    max: 100,
    required: false,
    conditionalOn: 'multiple_units',
    conditionalValue: true,
  },
  property_age: {
    type: 'button-select',
    label: 'Property Age',
    options: ['0-1 years', '1-3 years', '3-5 years', '5-10 years', '10-15 years', '15-20 Years', '20+ Years'],
    required: true,
  },
  car_parking_available: {
    type: 'checkbox',
    label: 'Car Parking Available',
    required: false,
  },
  car_parking_number: {
    type: 'button-select',
    label: 'Number of Parking Spaces',
    options: ['1', '2', '3', '4', '5+'],
    required: false,
    conditionalOn: 'car_parking_available',
    conditionalValue: true,
  },
  total_floors: {
    type: 'select',
    label: 'Total Floors',
    options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '10+'],
    required: true,
  },
  property_floor: {
    type: 'text',
    label: 'Property Floor',
    placeholder: 'e.g., Ground, 1, 2',
    required: true,
  },
  lift: {
    type: 'checkbox',
    label: 'Lift Available',
    required: false,
  },
  road_width: {
    type: 'select',
    label: 'Road Width',
    options: ['20 ft', '30 ft', '40 ft', '50 ft', '60 ft', '70 ft', '80 ft', '90 ft', '100 ft', '120 ft'],
    required: true,
  },
  power: {
    type: 'text',
    label: 'Power',
    placeholder: 'e.g., 3-phase, 50 KW',
    required: false,
  },
  flooring: {
    type: 'select',
    label: 'Flooring',
    options: ['Mosaic', 'Granite', 'Wooden', 'Red Oxide', 'Marble', 'Vetrified Tiles'],
    required: true,
  },
  door_facing: {
    type: 'select',
    label: 'Door Facing',
    options: ['North', 'South', 'East', 'West', 'North-east', 'North-west', 'South-east', 'South-west'],
    required: true,
  },
  plot_facing: {
    type: 'select',
    label: 'Plot Facing',
    options: ['North', 'South', 'East', 'West', 'North-east', 'North-west', 'South-east', 'South-west'],
    required: true,
  },
  site_facing: {
    type: 'select',
    label: 'Site Facing',
    options: ['North', 'South', 'East', 'West', 'North-east', 'North-west', 'South-east', 'South-west'],
    required: true,
  },
  furnishing: {
    type: 'select',
    label: 'Furnishing',
    options: ['Furnished', 'Semi-Furnished', 'Unfurnished'],
    required: false,
  },
  construction_type: {
    type: 'select',
    label: 'Construction Type',
    options: ['Load Bearing Structure', 'Pillar construction', 'Pillar + Load Bearing Structure', 'Iron Structure', 'Other'],
    required: false,
  },
  modular_kitchen: {
    type: 'checkbox',
    label: 'Modular Kitchen',
    required: false,
  },
  pooja_room: {
    type: 'checkbox',
    label: 'Pooja Room',
    required: false,
  },
  road_hit: {
    type: 'checkbox',
    label: 'Road Hit Property',
    required: false,
  },
  gated_community: {
    type: 'checkbox',
    label: 'Gated Community',
    required: false,
  },

  // Measurements
  super_built_up_area: {
    type: 'number',
    label: 'Super Built-up Area (sqft)',
    placeholder: 'e.g., 1800',
    min: 100,
    required: true,
  },
  carpet_area: {
    type: 'number',
    label: 'Carpet Area (sqft)',
    placeholder: 'e.g., 1500',
    min: 100,
    required: false,
  },
  uds_sqft: {
    type: 'number',
    label: 'UDS (sqft)',
    placeholder: 'Undivided Share',
    min: 0,
    required: false,
  },
  acers: {
    type: 'number',
    label: 'Acres',
    placeholder: 'e.g., 5.5',
    min: 0,
    step: 0.01,
    required: true,
  },
  guntas: {
    type: 'number',
    label: 'Guntas',
    placeholder: '0-39',
    min: 0,
    max: 39,
    step: 0.01,
    required: false,
  },
  is_odd_dimention: {
    type: 'radio',
    label: 'Is this an Odd Dimension Plot?',
    options: ['No', 'Yes'],
    required: true,
    helpText: 'Select Yes if the plot has irregular sides',
  },
  total_site_area: {
    type: 'number',
    label: 'Site Area (sqft)',
    placeholder: 'Enter total site area in square feet',
    min: 100,
    required: true,
    helpText: 'Enter the total area of your site',
  },
  site_width: {
    type: 'number',
    label: 'Site Length (ft)',
    placeholder: 'Enter length in feet',
    min: 1,
    required: true,
    conditionalOn: 'is_odd_dimention',
    conditionalValue: 'No',
  },
  site_breadth: {
    type: 'number',
    label: 'Site Breadth (ft)',
    placeholder: 'Enter breadth in feet',
    min: 1,
    required: true,
    conditionalOn: 'is_odd_dimention',
    conditionalValue: 'No',
  },
  north_side_sft: {
    type: 'number',
    label: 'North Side (ft)',
    placeholder: 'Enter north side length',
    min: 1,
    required: true,
    conditionalOn: 'is_odd_dimention',
    conditionalValue: 'Yes',
  },
  east_side_sft: {
    type: 'number',
    label: 'East Side (ft)',
    placeholder: 'Enter east side length',
    min: 1,
    required: true,
    conditionalOn: 'is_odd_dimention',
    conditionalValue: 'Yes',
  },
  south_side_sft: {
    type: 'number',
    label: 'South Side (ft)',
    placeholder: 'Enter south side length',
    min: 1,
    required: true,
    conditionalOn: 'is_odd_dimention',
    conditionalValue: 'Yes',
  },
  west_side_sft: {
    type: 'number',
    label: 'West Side (ft)',
    placeholder: 'Enter west side length',
    min: 1,
    required: true,
    conditionalOn: 'is_odd_dimention',
    conditionalValue: 'Yes',
  },

  // Marketing
  usps: {
    type: 'tags',
    label: 'USPs (Unique Selling Points)',
    suggestions: [
      'Vaasthu Compliant',
      'East Facing',
      'North Facing',
      'Corner Plot',
      'Main Road Access',
      'Gated Community',
      '24x7 Security',
      'CCTV Surveillance',
      'Covered Car Parking',
      'Modular Kitchen',
      'Granite Flooring',
      'Vitrified Tiles',
      'Pooja Room',
      'Spacious Balcony',
      'Ready to Move',
      '24x7 Water Supply',
      'Borewell Available',
      'Cauvery Water Connection',
      'Solar Water Heater',
      'Rainwater Harvesting',
      'Power Backup',
      'Lift Available',
      'Near Schools & Markets',
      'Clear Title',
      'Loan Approved Property',
      'West Facing',
      'South Facing',
      'Semi-Furnished',
      'Fully Furnished',
      'Unfurnished',
      'Teakwood Doors',
      'False Ceiling',
      'LED Lighting',
      'Wardrobes in Bedrooms',
      'Utility Area',
      'Store Room',
      'Servant Room',
      'Terrace Access',
      'Open Terrace',
      'Garden Area',
      'Compound Wall',
      'Intercom Facility',
      'Visitor Parking',
      "Children's Play Area",
      'Gym/Fitness Center',
      'Swimming Pool',
      'Clubhouse',
      'Park Facing',
      'Corner House',
      'Independent House',
      'Overhead Water Tank',
      'Underground Sump',
      'Water Purifier/RO System',
      'Sewage Treatment Plant',
      'Waste Management System',
      'Gas Pipeline Connection',
      'Broadband/Fiber Internet Ready',
      'Inverter Backup',
      'Generator Backup',
      'Solar Panels',
      'EV Charging Point',
      'Fire Safety Equipment',
      'Earthquake Resistant Structure',
      'Pest Control Done',
      'Freshly Painted',
      'Waterproofing Done',
      'Ceramic Tiles Flooring',
      'Marble Flooring',
      'Wooden Flooring',
      'POP Ceiling',
      'Gypsum Ceiling',
      'Aluminum Windows',
      'UPVC Windows',
      'Mosquito Nets',
      'Exhaust Fans in Kitchen & Bathrooms',
    ],
    required: true,
  },
  amenities: {
    type: 'tags',
    label: 'Amenities',
    suggestions: [
      'Gym',
      'Swimming Pool',
      '24/7 Security',
      'Power Backup',
      'Lift',
      'Parking',
      'Play Area',
      'Garden',
      'Club House',
      'Jogging Track',
      'Indoor Games',
      'Party Hall',
      'Meditation Area',
      'Yoga Center',
      'Badminton Court',
      'Tennis Court',
      'Basketball Court',
      'Amphitheater',
      'Library',
      'Convenience Store',
    ],
    conditionalOn: 'gated_community',
    conditionalValue: true,
    required: false,
  },
  owner_expectation: {
    type: 'tags',
    label: 'Owner Expectations',
    suggestions: [
      'Preferred Vegetarians Only',
      'Okay for Commercial Usage as well',
      'Okay for Pets',
      'Okay for Bachelors [Any]',
      'Okay for Bachelors [Girls Only]',
      'Preferred Families Only',
      'Preferred Small Families',
      'Preferred Working Class',
    ],
    required: false,
  },
  description: {
    type: 'textarea',
    label: 'Property Description',
    placeholder: 'Describe your property in detail - location, features, nearby amenities, etc.',
    maxLength: 2000,
    rows: 6,
    required: true,
  },

  // Location
  nearest_location: {
    type: 'text',
    label: 'Nearest Landmark',
    placeholder: 'e.g., Near Metro Station',
    required: false,
  },
  pincode: {
    type: 'text',
    label: 'Pincode',
    placeholder: '6 digits',
    maxLength: 6,
    required: true,
  },
  area: {
    type: 'text',
    label: 'Locality',
    placeholder: 'Area/Locality name',
    required: true,
  },
  state: {
    type: 'select',
    label: 'State',
    options: ['Karnataka', 'Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Kerala'],
    required: true,
  },
  city: {
    type: 'select',
    label: 'City/District',
    options: ['Bengaluru', 'Mysuru', 'Tumkur', 'Ramanagara', 'Mandya', 'Kolar'],
    required: true,
  },
  google_location: {
    type: 'text',
    label: 'Google Maps Link',
    placeholder: 'https://maps.google.com/...',
    required: false,
    helpText: 'Paste the Google Maps link or pin location of the property',
  },
  address: {
    type: 'textarea',
    label: 'Full Property Address',
    placeholder: 'Enter complete property address with street, building name, landmarks',
    required: true,
    rows: 3,
    maxLength: 300,
    helpText: 'Provide the complete address for property location',
  },

  // Legal
  title_legal: {
    type: 'select',
    label: 'Title/Legal Document',
    options: [
      'BLR - BBMP A Khatha',
      'BLR - BBMP B Khatha',
      'BMRDA',
      'E-Swathu Form 9 & 11',
      'MYS - MUDA Khatha',
      'MYS - Pattana Panchayath Khatha',
      'Other'
    ],
    required: true,
  },
  other_title: {
    type: 'text',
    label: 'Other Title Details',
    placeholder: 'Specify other title/legal document',
    required: false,
    conditionalOn: 'title_legal',
    conditionalValue: 'Other',
  },

  // Project
  project_name: {
    type: 'text',
    label: 'Project Name',
    placeholder: 'e.g., Green Valley Homes',
    required: false,
    conditionalOn: 'gated_community',
    conditionalValue: true,
  },
  project_type: {
    type: 'select',
    label: 'Project Type',
    options: [
      'Premium Apartment',
      'Medium Apartment',
      'Basic Apartment',
      'Gated Villa',
      'Plotted Villa Projects',
    ],
    required: false,
    conditionalOn: 'gated_community',
    conditionalValue: true,
  },

  // Availability
  is_avaialble_immediately: {
    type: 'checkbox',
    label: 'Available Immediately',
    required: false,
  },
  availability_date: {
    type: 'date',
    label: 'Available From',
    required: false,
    conditionalOn: 'is_avaialble_immediately',
    conditionalValue: false,
  },
  rent_terms: {
    type: 'textarea',
    label: 'Rental Terms (Edit as per your terms)',
    placeholder: `Rent paid in Advance.
Rent Agreement for 11 months - Renewable.
5% annual increment.
30 days Notice Period.
1 month rent / painting charges at actuals at the time of vacating.
Electricity Bill is Separate.
Water Bill will be shared.`,
    maxLength: 500,
    rows: 7,
    required: false,
  },
};
