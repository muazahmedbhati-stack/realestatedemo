import type {
  CollectionSlug,
  InsightArticle,
  Property,
  PropertyImage,
} from '../types/property';

export const IMAGES = {
  dubaiVilla: '/src/assets/images/hero_dubai_villa_1796024380815.jpg',
  londonFacade: '/src/assets/images/london_kensington_residence_1796024382177.jpg',
  portugalCoastal: '/src/assets/images/portugal_coastal_retreat_1796024382419.jpg',
  nycPenthouse: '/src/assets/images/nyc_tribeca_penthouse_1796024384070.jpg',
  interiorSalon: '/src/assets/images/architectural_interior_salon_1796024385463.jpg',
  marbellaTwilight: '/src/assets/images/marbella_estate_twilight_1796024385167.jpg',
} as const;

export const HERO_IMAGE: PropertyImage = {
  src: IMAGES.dubaiVilla,
  alt: 'Contemporary limestone and glass luxury villa with infinity reflection pool overlooking the water at dusk',
  caption: 'Contemporary waterfront limestone villa at golden hour',
  crop: 'full',
};

export const ABOUT_EDITORIAL_IMAGE: PropertyImage = {
  src: IMAGES.interiorSalon,
  alt: 'Sunlit architectural living salon with fluted warm travertine walls and bronze-framed garden windows',
  caption: 'Fluted limestone salon opening onto a private courtyard garden',
  crop: 'full',
};

export const FINAL_CTA_IMAGE: PropertyImage = {
  src: IMAGES.marbellaTwilight,
  alt: 'Twilight view of a Mediterranean limestone colonnade estate surrounded by cypress trees and a reflecting pool',
  caption: 'Evening perspective of a contemporary Mediterranean estate',
  crop: 'full',
};

export const PROPERTIES: Property[] = [
  {
    id: 'aurel-001',
    slug: 'palm-residence',
    title: 'Palm Residence',
    city: 'Dubai',
    district: 'Palm Jumeirah',
    country: 'UAE',
    listingType: 'buy',
    category: 'Villa',
    collection: 'contemporary-villas',
    price: 8950000,
    currency: 'AED',
    bedrooms: 5,
    bathrooms: 6,
    areaSqm: 642,
    areaSqft: 6910,
    plotSqm: 980,
    yearBuilt: 2025,
    listedDate: '2026-11-24',
    featured: true,
    summary:
      'Cantilevered limestone waterfront villa with private beachfront, zero-edge reflection pool, and double-height entertaining pavilions.',
    description: [
      'Positioned along a quiet frond of Palm Jumeirah, Palm Residence is conceived as an interplay of honed limestone planes, full-height bronze glazing, and serene expanses of water. Designed to soften the boundary between interior rooms and coastal terraces, the ground floor opens directly onto a 22-metre infinity reflection pool and landscaped olive courtyard.',
      'Inside, wide travertine slabs, custom smoked-oak joinery, and acoustic plaster ceilings establish a calm gallery-like atmosphere. Five bedroom suites occupy the upper cantilevered level, anchored by a primary suite with dual dressing rooms and uninterrupted sunset views across the Gulf horizon.',
    ],
    highlights: [
      'Direct private beachfront frontage with tranquil water views',
      '22-metre infinity reflection pool and sunken travertine terrace',
      'Bespoke Italian kitchen with monolithic stone island and concealed preparation pantry',
      'Private wellness suite with cedar sauna, cold plunge, and garden gym',
      'Architectural smart lighting, climate zoning, and shaded courtyard dining',
    ],
    interiorFeatures: [
      'Double-height formal salon with bronze-framed sliding glazing',
      'Five en-suite bedrooms with custom oak wardrobes',
      'Show kitchen plus enclosed chef preparation kitchen',
      'Private study overlooking the olive tree courtyard',
      'Temperature-controlled wine room and cinema lounge',
      'Internal passenger lift connecting all levels',
    ],
    exteriorFeatures: [
      'Zero-edge heated infinity pool with sunken lounge deck',
      'Landscaped coastal gardens with mature olive trees',
      'Outdoor dining pavilion with travertine summer kitchen',
      'Shaded private garage for three vehicles with EV charging',
      'Private gated driveway and discreet service access',
    ],
    locationOverview:
      'Set on an established residential frond of Palm Jumeirah, the residence offers rare privacy while remaining minutes from Dubai Marina, DIFC, and world-class dining along the crescent.',
    nearbyLandmarks: [
      { name: 'Nakheel Mall & Fine Dining', distance: '8 min drive' },
      { name: 'Dubai Marina Yacht Club', distance: '12 min drive' },
      { name: 'DIFC Financial District', distance: '22 min drive' },
      { name: 'Dubai International Airport', distance: '30 min drive' },
    ],
    images: [
      {
        src: IMAGES.dubaiVilla,
        alt: 'Palm Residence exterior limestone villa with infinity pool at sunset in Dubai',
        caption: 'Waterfront elevation and cantilevered upper terrace at dusk',
      },
      {
        src: IMAGES.interiorSalon,
        alt: 'Palm Residence sunlit travertine living salon overlooking courtyard garden',
        caption: 'Formal living salon with fluted travertine walls and garden doors',
      },
      {
        src: IMAGES.portugalCoastal,
        alt: 'Palm Residence outdoor travertine terrace and timber pergola lounge',
        caption: 'Shaded coastal lounge terrace and limestone steps',
      },
    ],
  },
  {
    id: 'aurel-002',
    slug: 'kensington-house',
    title: 'Kensington House',
    city: 'London',
    district: 'Kensington',
    country: 'UK',
    listingType: 'buy',
    category: 'Apartment',
    collection: 'city-residences',
    price: 2450000,
    currency: 'GBP',
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 218,
    areaSqft: 2346,
    yearBuilt: 1892,
    listedDate: '2026-11-18',
    featured: true,
    summary:
      'Refined lateral residence within a classic white-stucco Kensington terrace, pairing heritage proportions with quiet contemporary interiors.',
    description: [
      'Occupying the principal floor of an immaculate white-stucco Victorian residence, Kensington House balances three-and-a-half-metre ceiling heights with a restrained modern architectural restoration. Tall sash windows flood the double reception room with natural morning light and open onto a wrought-iron balcony overlooking manicured communal gardens.',
      'Every material choice respects the heritage envelope: pale fumed oak parquetry runs continuously through the reception rooms, complemented by hand-trowelled lime plaster, Belgian bluestone hearths, and bespoke bronze ironmongery.',
    ],
    highlights: [
      'Principal floor lateral layout with 3.5-metre reception ceilings',
      'Direct south-facing balcony overlooking private garden square',
      'Restored period joinery combined with underfloor heating and discreet comfort cooling',
      'Custom kitchen crafted in brushed walnut and honed marble',
      'Share of freehold with dedicated concierge and private storage vault',
    ],
    interiorFeatures: [
      'Double-aspect drawing room with original limestone fireplace',
      'Three double bedrooms, each with bespoke en-suite bath or shower room',
      'Hand-crafted walnut kitchen with integrated Gaggenau appliances',
      'Dedicated utility room and custom coat gallery',
      'Acoustic secondary glazing and architectural dimming scenes',
    ],
    exteriorFeatures: [
      'Restored white-stucco portico entrance and sandstone steps',
      'Private wrought-iron terrace balcony off the drawing room',
      'Keyholder access to landscaped private residents garden square',
      'Resident permit parking along quiet tree-lined street',
    ],
    locationOverview:
      'Moments from Kensington Gardens and High Street Kensington, the address enjoys immediate proximity to independent galleries, botanical parks, and prime West End connections.',
    nearbyLandmarks: [
      { name: 'Kensington Gardens & Hyde Park', distance: '4 min walk' },
      { name: 'South Kensington Museums', distance: '10 min walk' },
      { name: 'Knightsbridge & Sloane Street', distance: '12 min walk' },
      { name: 'Heathrow Express (Paddington)', distance: '14 min drive' },
    ],
    images: [
      {
        src: IMAGES.londonFacade,
        alt: 'Kensington House white stucco Georgian entrance facade in London',
        caption: 'Restored white-stucco principal entrance and sandstone steps',
        crop: 'left-half',
      },
      {
        src: IMAGES.interiorSalon,
        alt: 'Kensington House refined living salon interior with warm limestone details',
        caption: 'Principal drawing room opening onto greenery',
      },
      {
        src: IMAGES.londonFacade,
        alt: 'Quiet tree-lined residential terrace street in Kensington London',
        caption: 'Quiet tree-lined residential terrace setting',
        crop: 'right-half',
      },
    ],
  },
  {
    id: 'aurel-003',
    slug: 'the-comporta-retreat',
    title: 'The Comporta Retreat',
    city: 'Comporta',
    district: 'Comporta, Lisbon Coast',
    country: 'Portugal',
    listingType: 'buy',
    category: 'Villa',
    collection: 'coastal-retreats',
    price: 1750000,
    currency: 'EUR',
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 385,
    areaSqft: 4144,
    plotSqm: 2600,
    yearBuilt: 2024,
    listedDate: '2026-11-21',
    featured: true,
    summary:
      'Sun-washed coastal pavilion compound set amid Atlantic pine dunes, framed in hand-finished lime plaster, travertine, and natural cedar.',
    description: [
      'Elevated gently above coastal umbrella pines and protected sand dunes, The Comporta Retreat embodies unhurried Portuguese coastal architecture. Arranged as a cluster of interconnected whitewashed volumes, the residence separates communal living areas from quiet guest suites around a generous travertine sun deck.',
      'A cedar-slatted pergola filters afternoon light across the outdoor dining terrace, while a lap pool extends visually toward the Atlantic shoreline. Locally quarried Lioz stone, natural linen textiles, and hand-shaped plaster give the interiors tactile warmth throughout the seasons.',
    ],
    highlights: [
      'Unobstructed views across protected coastal dunes toward the Atlantic Ocean',
      'Architectural pavilion layout ensuring privacy for family and guests',
      'Expansive travertine terrace with shaded cedar dining pergola',
      '20-metre saltwater horizon pool surrounded by native coastal flora',
      'Just over one hour south of Lisbon international airport',
    ],
    interiorFeatures: [
      'Open-plan living and dining pavilion with pocket glass walls',
      'Four tranquil bedroom suites with private terrace access',
      'Micro-cement and Lioz limestone baths with walk-in rain showers',
      'Wood-burning sculptural hearth for cooler Atlantic evenings',
      'Solar thermal heating and passive cross-ventilation design',
    ],
    exteriorFeatures: [
      '2,600 sqm private plot bordered by native pine forest',
      '20-metre saltwater lap pool with integrated shallow lounge',
      'Cedar timber pergola with built-in outdoor seating',
      'Outdoor coastal shower and surfboard storage pavilion',
      'Organic herb courtyard and gravelled arrival court',
    ],
    locationOverview:
      'Located along the understated Comporta coastline south of Lisbon, the property offers complete immersion in nature within easy reach of golden beaches, rice paddies, and acclaimed coastal restaurants.',
    nearbyLandmarks: [
      { name: 'Praia da Comporta', distance: '6 min drive' },
      { name: 'Comporta Village Boutiques', distance: '9 min drive' },
      { name: 'Carvalhal & Melides', distance: '15 min drive' },
      { name: 'Lisbon Humberto Delgado Airport', distance: '70 min drive' },
    ],
    images: [
      {
        src: IMAGES.portugalCoastal,
        alt: 'The Comporta Retreat whitewashed coastal villa overlooking the Atlantic dunes in Portugal',
        caption: 'Travertine sun deck, cedar pergola, and Atlantic horizon',
      },
      {
        src: IMAGES.interiorSalon,
        alt: 'Minimalist sunlit coastal living room with travertine stone and linen sofa',
        caption: 'Main living pavilion in natural stone and Belgian linen',
      },
      {
        src: IMAGES.marbellaTwilight,
        alt: 'Evening illumination across limestone colonnade and reflecting pool',
        caption: 'Dusk illumination across the stone terrace and pool',
      },
    ],
  },
  {
    id: 'aurel-004',
    slug: 'tribeca-penthouse',
    title: 'Tribeca Penthouse',
    city: 'New York',
    district: 'Tribeca',
    country: 'USA',
    listingType: 'buy',
    category: 'Penthouse',
    collection: 'city-residences',
    price: 3200000,
    currency: 'USD',
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 284,
    areaSqft: 3056,
    yearBuilt: 1912,
    listedDate: '2026-11-26',
    featured: true,
    summary:
      'Double-height historic loft penthouse with soaring blackened-steel factory windows, smoked oak floors, and sunset views over Lower Manhattan.',
    description: [
      'Crowning a converted early-twentieth-century brick warehouse in prime Tribeca, this duplex penthouse pairs industrial architectural scale with serene contemporary craftsmanship. Double-height blackened-steel windows frame sweeping golden-hour perspectives across the Manhattan skyline and East River bridges.',
      'A cantilevered steel-and-oak staircase ascends to a mezzanine gallery overlooking the main living volume. Below, a monolithic honed travertine kitchen island anchors the entertaining space alongside warm brick reveals, museum-grade lighting tracks, and custom millwork.',
    ],
    highlights: [
      'Soaring 6-metre double-height living volume with iconic skyline views',
      'Private keyed elevator landing opening directly into the residence',
      'Monolithic honed travertine kitchen island and smoked white-oak cabinetry',
      'Mezzanine gallery suite and private landscaped rooftop loggia',
      'Full-service boutique condominium with 24-hour attended lobby',
    ],
    interiorFeatures: [
      'Double-height blackened-steel acoustic casement windows',
      'Wide-plank smoked European oak flooring throughout',
      'Three bedrooms including a serene upper-level primary sanctuary',
      'Spa-style primary bath clad in warm veined stone with soaking tub',
      'Integrated multi-zone climate control and motorized solar shades',
    ],
    exteriorFeatures: [
      'Private landscaped roof terrace with skyline dining area',
      'Historic brick facade with restored cornice detailing',
      '24-hour attended lobby and private cold storage',
      'Direct access to Hudson River Park waterfront promenade',
    ],
    locationOverview:
      'Situated on a cobblestone street in the Tribeca Historic District, moments from independent art galleries, celebrated dining rooms, and the Hudson River Greenway.',
    nearbyLandmarks: [
      { name: 'Hudson River Park Pier 25', distance: '4 min walk' },
      { name: 'SoHo Cast-Iron District', distance: '8 min walk' },
      { name: 'Brookfield Place & World Trade', distance: '10 min walk' },
      { name: 'JFK International Airport', distance: '35 min drive' },
    ],
    images: [
      {
        src: IMAGES.nycPenthouse,
        alt: 'Tribeca Penthouse double-height loft with Manhattan skyline views at sunset',
        caption: 'Double-height great room with blackened-steel glazing and travertine island',
      },
      {
        src: IMAGES.interiorSalon,
        alt: 'Quiet architectural lounge interior with warm stone walls and tailored seating',
        caption: 'Secondary lounge and reading salon',
      },
      {
        src: IMAGES.dubaiVilla,
        alt: 'Evening architectural lighting reflection across glass terrace',
        caption: 'Architectural glass and dusk horizon detailing',
      },
    ],
  },
  {
    id: 'aurel-005',
    slug: 'forest-hill-residence',
    title: 'Forest Hill Residence',
    city: 'Toronto',
    district: 'Forest Hill',
    country: 'Canada',
    listingType: 'buy',
    category: 'House',
    collection: 'contemporary-villas',
    price: 2150000,
    currency: 'CAD',
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 348,
    areaSqft: 3745,
    plotSqm: 690,
    yearBuilt: 2023,
    listedDate: '2026-11-10',
    featured: true,
    summary:
      'Quietly proportioned modern residence in leafy Forest Hill, crafted with fluted limestone interiors, bronze glazing, and a walled botanical garden.',
    description: [
      'Tucked along a mature tree-canopied avenue in Toronto’s Forest Hill neighbourhood, this bespoke architectural residence prioritizes natural daylight, tactile stone surfaces, and year-round indoor-outdoor calm. The main living salon features fluted travertine walls and floor-to-ceiling bronze doors opening onto a terraced Japanese-maple garden.',
      'Thoughtfully planned across three finished levels, the home pairs intimate family living spaces with refined entertaining rooms, radiant heated stone floors, and a quiet garden-facing library.',
    ],
    highlights: [
      'Architectural fluted limestone living salon opening onto private walled garden',
      'Four generous bedrooms plus tranquil garden-view study',
      'Heated limestone floors and architectural linear lighting throughout',
      'Finished lower garden level with wellness studio and guest suite',
      'Minutes from Forest Hill Village and leading independent schools',
    ],
    interiorFeatures: [
      'Fluted travertine feature walls and recessed wood-burning fireplace',
      'Custom rift-cut white oak millwork and chef kitchen',
      'Primary suite with vaulted dressing gallery and heated stone bath',
      'Radiant hydronic floor heating across all three levels',
      'Lower-level media room, gym, and cedar mudroom',
    ],
    exteriorFeatures: [
      'Professionally landscaped terraced courtyard with mature maples',
      'Natural stone patio with integrated reflecting basin',
      'Heated stone driveway and integrated double garage',
      'Discreet architectural exterior illumination',
    ],
    locationOverview:
      'Set in one of Toronto’s most established residential enclaves, Forest Hill combines winding parkland trails with effortless access to Yorkville and the downtown financial core.',
    nearbyLandmarks: [
      { name: 'Forest Hill Village', distance: '5 min walk' },
      { name: 'Beltline Parkland Trail', distance: '6 min walk' },
      { name: 'Yorkville Galleries & Dining', distance: '9 min drive' },
      { name: 'Toronto Pearson Airport', distance: '25 min drive' },
    ],
    images: [
      {
        src: IMAGES.interiorSalon,
        alt: 'Forest Hill Residence architectural living salon with fluted travertine walls opening onto garden',
        caption: 'Main living salon opening directly onto the walled garden courtyard',
      },
      {
        src: IMAGES.nycPenthouse,
        alt: 'Modern dining and kitchen volume with honed travertine island and oak flooring',
        caption: 'Open-plan kitchen and smoked-oak dining volume',
      },
      {
        src: IMAGES.marbellaTwilight,
        alt: 'Evening architectural facade illumination over landscaped garden',
        caption: 'Evening garden view and architectural lighting',
      },
    ],
  },
  {
    id: 'aurel-006',
    slug: 'marbella-estate',
    title: 'Marbella Estate',
    city: 'Marbella',
    district: 'Sierra Blanca',
    country: 'Spain',
    listingType: 'buy',
    category: 'Villa',
    collection: 'contemporary-villas',
    price: 4800000,
    currency: 'EUR',
    bedrooms: 6,
    bathrooms: 7,
    areaSqm: 820,
    areaSqft: 8826,
    plotSqm: 2150,
    yearBuilt: 2025,
    listedDate: '2026-11-27',
    featured: true,
    summary:
      'Elevated Mediterranean stone colonnade estate overlooking the Marbella coastline, framed by Italian cypresses and a tranquil twilight reflecting pool.',
    description: [
      'Commanding panoramic views toward the Mediterranean Sea from the foothills of Sierra Blanca, Marbella Estate reinterprets classical Andalusian colonnades in a crisp contemporary language. Hand-dressed sand limestone columns shelter a broad shaded loggia that links the main living salons to a mirror-calm reflecting pool.',
      'Surrounded by lavender terraces, ancient olive trees, and slender cypresses, the estate accommodates effortless multi-generational living with six full bedroom suites, a subterranean spa and wine cellar, and a rooftop sunset terrace.',
    ],
    highlights: [
      'Elevated south-facing position with uninterrupted Mediterranean sea views',
      'Hand-cut sandstone colonnade loggia and mirror-calm lap pool',
      'Six en-suite bedrooms including a self-contained guest wing',
      'Private subterranean spa with indoor heated pool and hammam',
      '24-hour gated Sierra Blanca hillside security',
    ],
    interiorFeatures: [
      'Expansive triple-salon living wing with floor-to-ceiling pocket doors',
      'Formal dining room seating twelve with direct loggia access',
      'Bespoke stone kitchen plus separate staff service suite',
      'Lower-level thermal spa, fitness studio, and 600-bottle bodega',
      'Geothermal climate control and acoustic glass throughout',
    ],
    exteriorFeatures: [
      '2,150 sqm manicured Mediterranean grounds with lavender and cypresses',
      'Heated dark-stone reflecting pool extending from the main colonnade',
      'Rooftop lounge terrace with panoramic coastal vistas',
      'Shaded summer dining pavilion and outdoor hearth',
      'Subterranean four-car gallery garage',
    ],
    locationOverview:
      'Located in Sierra Blanca above Marbella’s Golden Mile, the estate balances peaceful hillside seclusion with five-minute proximity to beaches, marinas, and golf clubs.',
    nearbyLandmarks: [
      { name: 'Marbella Golden Mile Beaches', distance: '6 min drive' },
      { name: 'Puente Romano Dining', distance: '8 min drive' },
      { name: 'Puerto Banús Marina', distance: '12 min drive' },
      { name: 'Málaga-Costa del Sol Airport', distance: '40 min drive' },
    ],
    images: [
      {
        src: IMAGES.marbellaTwilight,
        alt: 'Marbella Estate twilight stone colonnade villa surrounded by cypress trees and reflecting pool',
        caption: 'Limestone colonnade loggia and reflecting pool at twilight',
      },
      {
        src: IMAGES.portugalCoastal,
        alt: 'Sunlit Mediterranean travertine pool deck and coastal horizon view',
        caption: 'Upper sunlit travertine terrace overlooking the coast',
      },
      {
        src: IMAGES.interiorSalon,
        alt: 'Calm contemporary stone living room opening onto Mediterranean garden',
        caption: 'Garden-facing reception room in honed travertine',
      },
    ],
  },
  {
    id: 'aurel-007',
    slug: 'shoreline-apartment',
    title: 'Shoreline Apartment',
    city: 'Dubai',
    district: 'Dubai Creek & Palm Shoreline',
    country: 'UAE',
    listingType: 'buy',
    category: 'Apartment',
    collection: 'coastal-retreats',
    price: 3250000,
    currency: 'AED',
    bedrooms: 2,
    bathrooms: 3,
    areaSqm: 192,
    areaSqft: 2066,
    yearBuilt: 2024,
    listedDate: '2026-11-15',
    featured: false,
    summary:
      'Light-filled waterfront residence featuring panoramic horizon glazing, travertine finishes, and direct private beach club access.',
    description: [
      'Designed for effortless lock-up-and-leave coastal living, Shoreline Apartment spans an expansive lateral floorplan facing calm turquoise waters. Floor-to-ceiling low-iron glazing frames uninterrupted sea light across the open living and dining salon, extending onto a deep shaded terrace.',
      'Neutral stone floors, brushed bronze fixtures, and custom matte oak cabinetry create a serene sanctuary above Dubai’s waterfront promenade.',
    ],
    highlights: [
      'Panoramic waterfront views from living room and both bedroom suites',
      'Deep shaded sunset terrace suitable for outdoor dining',
      'Direct resident access to private beach, lap pool, and wellness club',
      'Turnkey minimalist interiors in travertine and smoked oak',
    ],
    interiorFeatures: [
      'Open-plan waterfront living and dining salon',
      'Two en-suite bedrooms plus guest powder room',
      'Integrated stone kitchen with concealed appliances',
      'Dedicated study alcove and walk-in laundry utility',
    ],
    exteriorFeatures: [
      'Wide private balcony overlooking the shoreline',
      'Residents-only infinity pool and private beach access',
      '24-hour concierge and two underground parking bays',
    ],
    locationOverview:
      'Positioned along Dubai’s coveted beachfront corridor with immediate access to waterfront walking trails, boutique cafes, and marina berths.',
    nearbyLandmarks: [
      { name: 'Private Residents Beach Club', distance: '2 min walk' },
      { name: 'Palm West Beach Promenade', distance: '5 min drive' },
      { name: 'Downtown Dubai', distance: '20 min drive' },
    ],
    images: [
      {
        src: IMAGES.portugalCoastal,
        alt: 'Shoreline Apartment sunlit coastal terrace overlooking calm water',
        caption: 'Sunlit coastal terrace overlooking tranquil water',
      },
      {
        src: IMAGES.dubaiVilla,
        alt: 'Dubai waterfront twilight reflections and architectural pavilion',
        caption: 'Evening waterfront illumination along the shoreline',
      },
      {
        src: IMAGES.interiorSalon,
        alt: 'Minimalist limestone interior living salon with soft natural daylight',
        caption: 'Calm travertine and linen interior palette',
      },
    ],
  },
  {
    id: 'aurel-008',
    slug: 'chelsea-residence',
    title: 'Chelsea Residence',
    city: 'London',
    district: 'Chelsea',
    country: 'UK',
    listingType: 'buy',
    category: 'Townhouse',
    collection: 'city-residences',
    price: 3100000,
    currency: 'GBP',
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 276,
    areaSqft: 2970,
    yearBuilt: 1884,
    listedDate: '2026-11-19',
    featured: false,
    summary:
      'Graceful four-storey Chelsea period townhouse featuring a private south-facing walled garden, bespoke library, and quiet architectural poise.',
    description: [
      'Set along a tranquil tree-lined residential terrace in the heart of Chelsea, Chelsea Residence offers four thoughtfully arranged storeys of refined London living. Behind its classic white-stucco facade lies a luminous contemporary interior designed around a central architectural staircase and south-facing walled garden.',
      'The raised ground floor hosts a formal drawing room and study, while the garden level expands into a sunlit family kitchen and dining pavilion opening seamlessly to landscaped greenery.',
    ],
    highlights: [
      'Freehold period townhouse arranged across four refined floors',
      'Private south-facing landscaped courtyard garden',
      'Full-floor principal bedroom suite with bespoke dressing room',
      'Quiet Chelsea residential street moments from King’s Road',
    ],
    interiorFeatures: [
      'Formal first-floor drawing room with tall sash windows',
      'Garden-level bespoke stone kitchen and dining conservatory',
      'Four bedrooms and four limestone-clad bathrooms',
      'Bespoke joinery library and wine storage',
    ],
    exteriorFeatures: [
      'Classic stucco facade with wrought-iron railings',
      'Secluded south-facing walled botanical garden',
      'Upper terrace overlooking neighbouring Chelsea gardens',
    ],
    locationOverview:
      'Positioned in prime Chelsea close to Sloane Square, independent design boutiques, and the Thames Embankment.',
    nearbyLandmarks: [
      { name: 'King’s Road Boutiques', distance: '3 min walk' },
      { name: 'Saatchi Gallery & Sloane Square', distance: '7 min walk' },
      { name: 'Chelsea Physic Garden', distance: '8 min walk' },
    ],
    images: [
      {
        src: IMAGES.londonFacade,
        alt: 'Chelsea Residence quiet tree-lined London white-stucco townhouse street',
        caption: 'Classic white-stucco Chelsea terrace streetscape',
        crop: 'right-half',
      },
      {
        src: IMAGES.interiorSalon,
        alt: 'Chelsea Residence garden-facing travertine living salon',
        caption: 'Garden-level living salon opening onto private courtyard',
      },
      {
        src: IMAGES.londonFacade,
        alt: 'Period Georgian doorway with sandstone steps and iron railings',
        caption: 'Traditional portico entrance and landscaped front garden',
        crop: 'left-half',
      },
    ],
  },
  {
    id: 'aurel-009',
    slug: 'chiado-heritage-loft',
    title: 'Chiado Heritage Loft',
    city: 'Lisbon',
    district: 'Chiado',
    country: 'Portugal',
    listingType: 'rent',
    category: 'Apartment',
    collection: 'city-residences',
    price: 9200,
    currency: 'EUR',
    pricePeriod: 'month',
    bedrooms: 2,
    bathrooms: 2,
    areaSqm: 175,
    areaSqft: 1884,
    yearBuilt: 2024,
    listedDate: '2026-11-25',
    featured: false,
    summary:
      'Architectural long-term rental loft in historic Chiado, offering sunlit southern views toward the Tagus River and bespoke Portuguese stone interiors.',
    description: [
      'Set within a sensitively restored Pombaline building in Lisbon’s cultural Chiado quarter, this furnished architectural loft is offered for discerning long-term tenancy. Tall French windows capture Atlantic light throughout the day and frame terracotta rooftops descending toward the Tagus River.',
      'Appointed with custom oak furniture, natural Lioz limestone surfaces, and quiet acoustic insulation, it provides an immediate turnkey Lisbon address.',
    ],
    highlights: [
      'Prime Chiado historic location with river glimpses',
      'Fully furnished with bespoke European oak and linen pieces',
      'High ceilings, tall French balconies, and quiet lift access',
      'Flexible 12-to-24-month luxury tenancy terms (illustrative)',
    ],
    interiorFeatures: [
      'Sun-drenched living room with tall French balcony doors',
      'Two serene bedroom suites with bespoke wardrobes',
      'Lioz stone kitchen with concealed appliances',
      'Dedicated home office workspace with high-speed fibre',
    ],
    exteriorFeatures: [
      'Restored Pombaline stone facade with Juliet balconies',
      'Secure residential lobby with elevator',
      'Walkable access to Lisbon’s finest cafes and bookshops',
    ],
    locationOverview:
      'In the heart of Chiado, surrounded by historic theatres, independent design ateliers, and effortless connections to Príncipe Real and the riverfront.',
    nearbyLandmarks: [
      { name: 'Largo do Chiado', distance: '2 min walk' },
      { name: 'Príncipe Real Gardens', distance: '8 min walk' },
      { name: 'Tagus Riverfront Promenade', distance: '9 min walk' },
    ],
    images: [
      {
        src: IMAGES.nycPenthouse,
        alt: 'Chiado Heritage Loft architectural interior with tall windows and warm oak floors',
        caption: 'Open-plan living volume with warm oak floors and honed stone kitchen',
      },
      {
        src: IMAGES.portugalCoastal,
        alt: 'Warm Portuguese limestone light and coastal palette',
        caption: 'Natural Portuguese stone and sunlit architectural detailing',
      },
    ],
  },
  {
    id: 'aurel-010',
    slug: 'mayfair-garden-apartment',
    title: 'Mayfair Garden Apartment',
    city: 'London',
    district: 'Mayfair',
    country: 'UK',
    listingType: 'rent',
    category: 'Apartment',
    collection: 'city-residences',
    price: 16500,
    currency: 'GBP',
    pricePeriod: 'month',
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 205,
    areaSqft: 2206,
    yearBuilt: 2023,
    listedDate: '2026-11-22',
    featured: false,
    summary:
      'Discreet luxury rental residence off Mount Street in Mayfair, complete with private concierge, garden views, and understated contemporary interiors.',
    description: [
      'Moments from Mount Street and Grosvenor Square, Mayfair Garden Apartment offers an extraordinarily quiet central London residence for extended executive stays or private relocation. Interiors are calm and tactile—combining fluted stone panelling, bespoke bronze detailing, and floor-to-ceiling garden outlooks.',
      'Tenants benefit from 24-hour dedicated porters, private underground parking, and immediate walking access to Mayfair’s galleries, private clubs, and parks.',
    ],
    highlights: [
      'Prestigious Mayfair address moments from Mount Street',
      'Private landscaped courtyard outlook and quiet acoustic glazing',
      '24-hour dedicated concierge and discreet valet parking',
      'Available furnished or unfurnished for long-term tenancy',
    ],
    interiorFeatures: [
      'Expansive reception salon with fluted travertine walls',
      'Three double suites with marble bathrooms',
      'Fully equipped chef kitchen and separate utility room',
      'Comfort cooling, underfloor heating, and integrated audio',
    ],
    exteriorFeatures: [
      'Private ground-level landscaped terrace',
      'Attended boutique residential lobby',
      'Moments from Grosvenor Square and Hyde Park',
    ],
    locationOverview:
      'Located in the heart of Mayfair, offering immediate proximity to Bond Street, Mount Street boutiques, and London’s finest private members clubs.',
    nearbyLandmarks: [
      { name: 'Mount Street & Connaught Village', distance: '2 min walk' },
      { name: 'Hyde Park', distance: '6 min walk' },
      { name: 'Bond Street Station (Elizabeth Line)', distance: '7 min walk' },
    ],
    images: [
      {
        src: IMAGES.interiorSalon,
        alt: 'Mayfair Garden Apartment travertine salon opening onto private London courtyard',
        caption: 'Reception salon opening onto a tranquil landscaped garden',
      },
      {
        src: IMAGES.londonFacade,
        alt: 'Classic central London architectural stucco entrance',
        caption: 'Discreet period residential entrance',
        crop: 'left-half',
      },
    ],
  },
  {
    id: 'aurel-011',
    slug: 'marina-horizon-penthouse',
    title: 'Marina Horizon Penthouse',
    city: 'Dubai',
    district: 'Palm & Marina Waterfront',
    country: 'UAE',
    listingType: 'rent',
    category: 'Penthouse',
    collection: 'contemporary-villas',
    price: 46000,
    currency: 'AED',
    pricePeriod: 'month',
    bedrooms: 4,
    bathrooms: 5,
    areaSqm: 410,
    areaSqft: 4413,
    yearBuilt: 2025,
    listedDate: '2026-11-28',
    featured: false,
    summary:
      'Full-floor sky residence available for annual lease, offering panoramic sunset water vistas, private plunge terrace, and dedicated concierge.',
    description: [
      'Occupying an elevated private floor overlooking the Arabian Gulf, Marina Horizon Penthouse is designed for residents seeking villa-scale volume with the convenience of a five-star serviced address. Broad travertine terraces wrap the living areas, creating effortless twilight entertaining spaces.',
      'Offered on an annual luxury lease with bespoke furnishings, four full bedroom suites, and private elevator access.',
    ],
    highlights: [
      'Full-floor penthouse footprint with 270-degree coastal views',
      'Private terrace with shaded lounge and sunset reflection basin',
      'Dedicated concierge, valet, and private waterfront beach club access',
      'Offered turnkey for annual tenancy (illustrative pricing)',
    ],
    interiorFeatures: [
      'Wrap-around floor-to-ceiling low-iron architectural glazing',
      'Four en-suite bedrooms and private executive office',
      'Show kitchen with monolithic stone island',
      'Private elevator foyer and staff quarters',
    ],
    exteriorFeatures: [
      'Expansive wrap-around sky terrace',
      'Private residents beach and wellness sanctuary',
      'Three reserved underground parking spaces',
    ],
    locationOverview:
      'Commanding elevated coastal views with effortless access to Dubai Marina, Palm Jumeirah, and DIFC.',
    nearbyLandmarks: [
      { name: 'Dubai Harbour Yacht Berths', distance: '4 min drive' },
      { name: 'Palm Jumeirah Crescent', distance: '7 min drive' },
      { name: 'DIFC', distance: '19 min drive' },
    ],
    images: [
      {
        src: IMAGES.dubaiVilla,
        alt: 'Marina Horizon Penthouse dusk reflection across water and glass terraces in Dubai',
        caption: 'Evening waterfront light and cantilevered glass terraces',
      },
      {
        src: IMAGES.nycPenthouse,
        alt: 'Double-height luxury penthouse living space overlooking city sunset',
        caption: 'Double-height reception and stone entertaining kitchen',
      },
    ],
  },
];

export interface CuratedCollection {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  image: PropertyImage;
}

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    slug: 'contemporary-villas',
    title: 'Contemporary Villas',
    subtitle: 'Architectural privacy & landscaped grounds',
    description:
      'Sculptural private estates defined by natural stone, generous volumes, and tranquil indoor-outdoor living.',
    image: {
      src: IMAGES.marbellaTwilight,
      alt: 'Contemporary Mediterranean limestone villa estate at twilight',
      caption: 'Contemporary Villas',
    },
  },
  {
    slug: 'city-residences',
    title: 'City Residences',
    subtitle: 'Penthouses, lateral flats & heritage townhouses',
    description:
      'Culturally connected urban homes combining period proportion or loft scale with serene interior craft.',
    image: {
      src: IMAGES.nycPenthouse,
      alt: 'Double-height New York loft penthouse overlooking the skyline',
      caption: 'City Residences',
    },
  },
  {
    slug: 'coastal-retreats',
    title: 'Coastal Retreats',
    subtitle: 'Horizon views & unhurried shoreline living',
    description:
      'Sun-drenched sanctuaries poised above dunes, coves, and tranquil stretches of coast across Europe and the Gulf.',
    image: {
      src: IMAGES.portugalCoastal,
      alt: 'Minimalist whitewashed coastal villa overlooking the Atlantic ocean',
      caption: 'Coastal Retreats',
    },
  },
];

export interface DestinationCardData {
  name: string;
  country: string;
  filterValue: string;
  tagline: string;
  image: PropertyImage;
}

export const DESTINATIONS: DestinationCardData[] = [
  {
    name: 'Dubai',
    country: 'United Arab Emirates',
    filterValue: 'Dubai',
    tagline: 'Waterfront villas & sky penthouses',
    image: {
      src: IMAGES.dubaiVilla,
      alt: 'Luxury contemporary limestone villa in Palm Jumeirah Dubai',
      caption: 'Dubai, UAE',
    },
  },
  {
    name: 'London',
    country: 'United Kingdom',
    filterValue: 'London',
    tagline: 'Heritage townhouses & garden residences',
    image: {
      src: IMAGES.londonFacade,
      alt: 'White stucco Georgian townhouses in Kensington London',
      caption: 'London, UK',
      crop: 'left-half',
    },
  },
  {
    name: 'Lisbon',
    country: 'Portugal',
    filterValue: 'Portugal',
    tagline: 'Historic lofts & Atlantic coastal retreats',
    image: {
      src: IMAGES.portugalCoastal,
      alt: 'Minimalist coastal villa on the Lisbon and Comporta coast in Portugal',
      caption: 'Lisbon & Comporta, Portugal',
    },
  },
  {
    name: 'New York',
    country: 'United States',
    filterValue: 'New York',
    tagline: 'Architectural lofts & skyline penthouses',
    image: {
      src: IMAGES.nycPenthouse,
      alt: 'Tribeca New York double-height loft penthouse overlooking Manhattan',
      caption: 'New York, USA',
    },
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  enquiryType: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'buying',
    title: 'Buying a Property',
    description:
      'Dedicated acquisition advisory tailored to your architectural preferences, lifestyle rhythm, and long-term goals—including access to private off-market opportunities.',
    enquiryType: 'Buying a Property',
  },
  {
    id: 'selling',
    title: 'Selling Your Property',
    description:
      'Editorial presentation, bespoke architectural photography, and discreet international positioning designed to reach qualified buyers across key global capitals.',
    enquiryType: 'Selling Your Property',
  },
  {
    id: 'rentals',
    title: 'Luxury Rentals',
    description:
      'Turnkey residences and extended-stay leases curated for international executives, relocating families, and seasonal coastal living.',
    enquiryType: 'Luxury Rentals',
  },
  {
    id: 'investment',
    title: 'Property Investment Advisory',
    description:
      'Cross-border market perspective, neighbourhood due diligence, and portfolio diversification guidance grounded in architectural durability and enduring location value.',
    enquiryType: 'Property Investment Advisory',
  },
];

export const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We begin with a quiet, unhurried conversation to understand your goals, architectural sensibilities, preferred destinations, and investment horizon.',
  },
  {
    number: '02',
    title: 'Discover',
    description:
      'Rather than overwhelming you with volume, we curate a focused shortlist of residences that genuinely align with how you intend to live or invest.',
  },
  {
    number: '03',
    title: 'Move Forward',
    description:
      'From private viewings and architectural due diligence to coordinating trusted local counsel, we guide every step with clarity and discretion.',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'insight-1',
    slug: 'what-defines-exceptional-architecture',
    title: 'What Defines Exceptional Architecture?',
    category: 'Architecture',
    date: 'November 2026',
    readTime: '5 min read',
    excerpt:
      'Beyond scale and surface finish, enduring residences are shaped by daylight choreography, tactile natural materials, and quiet spatial proportion.',
    image: {
      src: IMAGES.interiorSalon,
      alt: 'Fluted limestone living salon with natural daylight and garden courtyard',
      caption: 'Natural light and material honesty in contemporary residential design',
    },
    paragraphs: [
      'When discerning buyers step into an unforgettable residence, the immediate impression is rarely about spectacle. Instead, it is a sense of calm alignment—the way morning light grazes a hand-trowelled plaster wall, the proportion of a ceiling to the width of a room, and the effortless transition from interior shelter to open sky.',
      'Truly enduring residential architecture relies on honest materials that age with grace: honed travertine, fumed European oak, unlacquered bronze, and lime render. Unlike trend-driven finishes that feel dated within a decade, natural stone and timber develop subtle patina, anchoring a home in both its climate and its landscape.',
      'Equally decisive is spatial flow. Great homes choreograph thresholds between public entertaining volumes and quiet private sanctuaries, ensuring acoustic serenity, thoughtful sightlines, and cross-ventilation that make daily living feel intuitive rather than staged.',
    ],
    keyTakeaways: [
      'Prioritize natural daylight orientation and ceiling proportions over pure square footage.',
      'Evaluate material longevity—limestone, solid timber, and bronze retain aesthetic and market value.',
      'Consider indoor-outdoor sightlines and acoustic separation between social and private wings.',
    ],
  },
  {
    id: 'insight-2',
    slug: 'investing-in-international-property-markets',
    title: 'Investing in International Property Markets',
    category: 'Market Perspective',
    date: 'October 2026',
    readTime: '6 min read',
    excerpt:
      'How global buyers evaluate currency resilience, architectural scarcity, and neighbourhood permanence when acquiring across London, Dubai, Lisbon, and New York.',
    image: {
      src: IMAGES.dubaiVilla,
      alt: 'Waterfront contemporary limestone villa in Dubai at dusk',
      caption: 'Scarcity-driven waterfront architecture in international capitals',
    },
    paragraphs: [
      'Acquiring property across borders requires balancing lifestyle utility with long-term capital preservation. While macro-economic cycles shift, prime architectural assets in established international hubs consistently outperform generic inventory because supply is inherently constrained by geography, heritage zoning, or waterfront frontage.',
      'Across London’s garden squares, Tribeca’s cast-iron lofts, Comporta’s protected coastal dunes, and Dubai’s prime waterfront fronds, the common denominator is irreplaceable context. Buyers increasingly favour turnkey residences with strong architectural provenance over speculative projects requiring lengthy refurbishment.',
      'Before committing to an international acquisition, thoughtful investors align local legal structuring, currency exposure, property management infrastructure, and exit liquidity—ensuring each residence complements their broader portfolio seamlessly.',
    ],
    keyTakeaways: [
      'Focus on supply-constrained micro-locations with enduring cultural or waterfront appeal.',
      'Factor local ownership frameworks, holding costs, and currency dynamics early in your search.',
      'Architectural distinctiveness protects resale desirability across market cycles.',
    ],
  },
  {
    id: 'insight-3',
    slug: 'guide-to-finding-your-ideal-home',
    title: 'A Guide to Finding Your Ideal Home',
    category: 'Advisory',
    date: 'September 2026',
    readTime: '4 min read',
    excerpt:
      'A practical framework for translating how you live today—and how you envision living five years from now—into a focused, rewarding property search.',
    image: {
      src: IMAGES.portugalCoastal,
      alt: 'Coastal travertine terrace and cedar pergola overlooking the sea',
      caption: 'Aligning architectural character with the rhythm of daily life',
    },
    paragraphs: [
      'Most property searches begin with a numerical checklist—bedrooms, square metres, and postal codes. Yet the homes people love longest are rarely chosen by spreadsheet alone. Defining how a residence will support your morning routines, creative work, hospitality, and seasonal travel produces far sharper clarity.',
      'We encourage clients to separate non-negotiable structural fundamentals—such as orientation, neighbourhood walkability, privacy, and natural light—from cosmetic elements that can be adapted over time. Visiting properties at different times of day often reveals nuances of street quietness and light that photography cannot fully convey.',
      'Working with a single dedicated advisor who understands your architectural taste turns a fragmented search into a considered curation process, saving months of unaligned viewings.',
    ],
    keyTakeaways: [
      'Start with lifestyle rituals and light preferences before locking rigid room counts.',
      'Distinguish permanent structural qualities from easily adaptable interior finishes.',
      'Experience shortlisted neighbourhoods on foot at both morning and evening hours.',
    ],
  },
];

export const LOCATIONS_LIST = [
  'Dubai',
  'London',
  'New York',
  'Lisbon',
  'Comporta',
  'Toronto',
  'Marbella',
];

export const PROPERTY_TYPES_LIST = [
  'Villa',
  'Apartment',
  'Penthouse',
  'House',
  'Townhouse',
] as const;
