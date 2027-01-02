import type { Integration } from "@/types/integration";

export const integrations: Integration[] = [
  {
    id: "agoda", 
    name: "Agoda",
    description: "One of Asia's leading OTAs with a strong presence in Southeast Asia and global reach. Agoda offers competitive rates and extensive inventory for leisure and business travelers.",
    icon: "/images/integrations/ota-agoda.webp",
    categories: ["OTA", "Global", "Asia"],
    slug: "agoda",
    longDescription: "Agoda is a premier online travel agency that connects travelers with accommodations worldwide, with a particular strength in the Asian market. As part of Booking Holdings Inc., Agoda provides a platform for hotels, vacation rentals, and unique stays to reach millions of travelers globally. Known for its competitive pricing, extensive inventory, and user-friendly booking experience, Agoda is an essential channel for properties looking to expand their reach in Asia and beyond.",
    features: [
      "Dominant presence in Asia-Pacific markets",
      "Real-time rate and availability management", 
      "Multi-currency and payment method support",
      "Local language customer service",
      "Mobile-first booking experience",
      "Competitive commission structure",
      "Global reach with strong Asian market presence",
      "Multi-language and multi-currency support",
      "24/7 customer support",
      "Marketing and promotional opportunities",
      "Advanced analytics and reporting",
      "Flexible cancellation policies",
      "Integration with loyalty programs"
    ],
    useCases: [
      "Hotels targeting Asian markets",
      "Properties seeking global OTA exposure", 
      "Accommodations wanting competitive rates visibility",
      "Hotels looking to increase international bookings",
      "Properties in popular tourist destinations",
      "Businesses targeting mobile-savvy travelers"
    ],
    apiCapabilities: [
      "Real-time availability and rate synchronization",
      "Booking management and modifications",
      "Property and room type configuration", 
      "Guest data and booking details access",
      "Cancellation and no-show handling",
      "Marketing content management",
      "Performance analytics and reporting"
    ],
    setupSteps: [
      "Register as an Agoda partner",
      "Complete property verification process",
      "Upload property photos and descriptions", 
      "Set up room types and amenities",
      "Configure rates and availability calendar",
      "Connect via Channex API integration",
      "Test booking flow and synchronization",
      "Go live and start receiving bookings"
    ],
    website: "https://partner.agoda.com",
    screenshots: [
      "",
      "", 
      "",
      ""
    ], 
    pricing: {
      model: "Commission-based per booking",
      details: "Competitive commission rates with no setup or monthly fees. Commission is only charged on successful bookings.",
      features: [
        "No setup or joining fees",
        "Commission only on confirmed bookings",
        "Marketing support and promotional opportunities",
        "Free partner dashboard and analytics", 
        "24/7 partner support",
        "Regular payment cycles"
      ]
    },
    integrationFeatures: {
      dataSync: ["Reservations", "Rates", "Availability", "Property Data", "Guest Information"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: false
    }
  },
  {
    "id": "1",
    "name": "Booking Factory",
    "icon": "/images/integrations/pms-catalog-booking-factory.webp",
    "categories": [
      "PMS",
      "Europe"
    ],
    "slug": "booking-factory"
  },
  {
    "id": "2",
    "name": "AbodeBooking",
    "aliases": [
      "Abode"
    ],
    "icon": "/images/integrations/pms-catalog-abodebooking.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Asia Pacific"
    ],
    "slug": "abode"
  },
  {
    "id": "3",
    "name": "Make.com",
    "categories": [
      "API"
    ],
    "slug": "make-com"
  },
  {
    "id": "4",
    "name": "FrontDeskMaster",
    "aliases": [
      "Front Desk Master"
    ],
    "icon": "/images/integrations/pms-catalog-frontdeskmaster.webp",
    "categories": [
      "PMS",
      "Budget",
      "Europe"
    ],
    "slug": "front-desk-master"
  },
  {
    "id": "5",
    "name": "Omnihotelier",
    "categories": [
      "IBE",
      "PMS"
    ],
    "slug": "omnihotelier"
  },
  {
    id: "7",
    slug: "hotelnetwork",
    name: "Hotelnetwork",
    description: "Connect your PMS with HotelNetwork to expand your reach through its distribution channels. Ideal for properties seeking greater visibility and diverse booking sources.",
    icon: "/images/integrations/ota-hotelnetwork.jpg",
    categories: ["Distribution", "OTA"]
  },
  {
    id: "8",
    slug: "pricetravel",
    name: "PriceTravel",
    description: "Reach travelers across Latin America. Ideal for properties targeting regional tourists and travel agencies.",
    icon: "/images/integrations/pricetravel-logo.webp",
    categories: ["Regional", "OTA", "Latin America"],
    website: "https://www.pricetravel.com/",
  },
  {
    id: "9",
    slug: "getaroom",
    name: "Getaroom",
    description: "Streamline bookings and expand your reach to global travelers. Ideal for properties seeking increased visibility through diverse distribution channels.",
    icon: "/images/integrations/ota-getaroom.jpg",
    categories: ["Global", "OTA", "Distribution"],
    website: "https://www.getaroom.com/",
  },
  {
    id: "10",
    slug: "szallas",
    name: "Szallas",
    description: "Connect with Hungary's leading travel platform. Ideal for properties targeting travelers in Central and Eastern Europe.",
    icon: "/images/integrations/ota-szallas.svg",
    categories: ["Regional", "Europe", "OTA"],
    website: "https://szallas.hu"
  },
  {
    id: "11",
    slug: "roombeast",
    name: "Roombeast",
    description: "Ideal for properties aiming to simplify operations and boost visibility in the Latam market.",
    icon: "/images/integrations/ota-roombeast.webp",
    categories: ["Regional", "Latin America", "OTA"],
    website: "https://roombeast.com/",
  },
  {
    id: "12",
    name: "Hostelworld",
    description: "For Hostels & Budget Stays. Ideal for properties seeking global travellers and social, budget-conscious guests.",
    icon: "/images/integrations/hostelworld-logo.png",
    categories: ["Global", "Budget", "OTA"],
    slug: "hostelworld",
    longDescription: "Hostelworld is the world's leading hostel booking platform, connecting over 13 million young travelers annually with unique accommodation experiences. Specializing in budget-friendly, social accommodations, Hostelworld is the go-to platform for backpackers, gap year travelers, and adventure seekers. Our integration helps properties tap into this vibrant, social travel community.",
    features: [
      "Global network of budget travelers",
      "Social travel community focus",
      "Backpacker and gap year traveler targeting",
      "Group booking capabilities for travel groups",
      "Real-time availability and pricing",
      "Guest review and rating system",
      "Mobile-optimized booking experience",
      "Multi-bed room management",
      "Flexible cancellation policies",
      "Social features and traveler connections",
      "Local activity and tour recommendations",
      "24/7 customer support"
    ],
    useCases: [
      "Hostels and budget accommodations",
      "Backpacker-focused properties",
      "Social accommodations with shared spaces",
      "Budget hotels targeting young travelers",
      "Properties in popular backpacker routes",
      "Accommodations near universities and colleges",
      "Adventure and activity-focused locations"
    ],
    apiCapabilities: [
      "Hostelworld Partner API",
      "Real-time bed and room availability sync",
      "Multi-bed room configuration",
      "Group booking management",
      "Guest communication and messaging",
      "Review and rating synchronization",
      "Performance analytics for budget segment",
      "Promotional content management"
    ],
    setupSteps: [
      "Apply for Hostelworld partner account",
      "Complete property verification process",
      "Set up hostel profile with social features",
      "Configure room types and bed configurations",
      "Connect via Channex integration platform",
      "Optimize content for backpacker audience",
      "Set up competitive pricing for budget market",
      "Launch and engage with traveler community"
    ],
    website: "https://hostelworld.com",
    screenshots: [
      "",
      "",
      ""
    ],
    pricing: {
      model: "Commission-based on completed bookings",
      details: "Competitive commission rates for budget accommodation segment. No upfront costs or monthly fees.",
      features: [
        "No listing or setup fees",
        "Commission only on confirmed stays",
        "Free access to global backpacker community",
        "Social media marketing support",
        "Budget traveler market insights",
        "24/7 customer service support",
        "Seasonal promotion opportunities"
      ]
    },
    integrationFeatures: {
      dataSync: ["Bookings", "Bed Availability", "Rates", "Guest Data", "Reviews", "Social Features"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: false
    }
  },
  {
    id: "13",
    name: "Airbnb",
    description: "Sync your PMS with Airbnb to manage bookings, rates, and availability effortlessly. Perfect for short-term rentals and unique stays.",
    icon: "/images/integrations/airbnb-logo.webp",
    categories: ["Global", "Vacation Rentals", "OTA"],
    slug: "airbnb",
    longDescription: "Airbnb is the world's leading marketplace for unique stays and experiences. Our seamless integration allows property managers to effortlessly synchronize their listings, manage bookings, and optimize pricing across this global platform that connects millions of hosts with travelers seeking authentic accommodations.",
    features: [
      "Automated listing synchronization",
      "Dynamic pricing optimization",
      "Guest communication tools",
      "Multi-calendar management",
      "Instant booking capabilities",
      "Professional hosting tools",
      "Performance insights",
      "Mobile app integration",
      "Smart pricing recommendations",
      "Guest screening tools"
    ],
    useCases: [
      "Vacation rental properties",
      "Unique and boutique accommodations",
      "Multi-property portfolio managers",
      "Hosts seeking global reach",
      "Properties targeting experience-focused travelers",
      "Short-term rental investors"
    ],
    apiCapabilities: [
      "REST API integration",
      "Real-time availability updates",
      "Pricing synchronization",
      "Booking management",
      "Guest messaging",
      "Review handling",
      "Calendar synchronization",
      "Photo management"
    ],
    setupSteps: [
      "Set up your Airbnb host account",
      "Complete identity verification",
      "Create your property listings",
      "Connect through Channex integration",
      "Configure pricing and availability rules",
      "Test booking flow and go live"
    ],
    website: "https://airbnb.com",
    screenshots: [
      "",
      "",
      ""
    ],
    pricing: {
      model: "Host service fee on bookings",
      details: "Airbnb charges a service fee for each booking. No upfront costs to list your property.",
      features: [
        "Free to list your property",
        "Global marketing exposure",
        "24/7 customer support",
        "Host protection insurance",
        "Secure payment processing",
        "Mobile management apps"
      ]
    },
    integrationFeatures: {
      dataSync: ["Bookings", "Availability", "Rates", "Guest Messages", "Reviews"],
      realTime: true,
      webhooks: true,
      bulkOperations: false,
      customFields: false
    }
  },
  {
    id: "15",
    slug: "hotelbeds",
    name: "Hotelbeds",
    description: "Link your PMS with Hotelbeds to access a global B2B travel network. Perfect for properties seeking partnerships with travel agents and tour operators.",
    icon: "/images/integrations/hotelbeds-logo.webp",
    categories: ["B2B", "Global", "Distribution", "OTA"],
    website: "https://www.hotelbeds.com/",
  },
  {
    id: "16",
    name: "Trip.com",
    description: "Attract travellers from Asia and beyond. Ideal for properties seeking a global audience with a focus on Asian markets.",
    icon: "/images/integrations/ota-trip-com.webp",
    categories: ["Asia", "Global", "OTA"],
    slug: "trip-com",
    longDescription: "Trip.com is China's leading online travel platform and one of the world's largest travel service providers. With over 400 million users globally, Trip.com offers unparalleled access to Chinese outbound travelers and growing Asian markets. Our integration enables properties to tap into this massive and lucrative market segment with localized services and payment methods.",
    features: [
      "Access to 400+ million global users",
      "Dominant presence in Chinese travel market",
      "Multi-language platform support",
      "Local payment method integration (Alipay, WeChat Pay)",
      "Chinese traveler preference optimization",
      "24/7 multilingual customer service",
      "Mobile-first booking experience",
      "Group booking and corporate travel solutions",
      "Trip.com loyalty program integration",
      "Local destination guides and recommendations",
      "Real-time translation services",
      "Cultural preference customization"
    ],
    useCases: [
      "Properties targeting Chinese travelers",
      "Hotels in popular Asian destinations",
      "Accommodations seeking Asian market expansion",
      "Properties near major tourist attractions",
      "Hotels offering cultural experiences",
      "Business travel focused accommodations",
      "Properties in gateway cities for Asian travelers"
    ],
    apiCapabilities: [
      "Trip.com Partner API connectivity",
      "Real-time inventory and rate management",
      "Multi-language booking processing",
      "Local payment method integration",
      "Guest preference and cultural data sync",
      "Group booking management",
      "Performance analytics for Asian markets",
      "Review and rating synchronization"
    ],
    setupSteps: [
      "Apply for Trip.com partner program",
      "Complete property verification and compliance check",
      "Set up property profile with Chinese market focus",
      "Configure local payment methods and currency",
      "Integrate via Channex connectivity solution",
      "Optimize content for Chinese traveler preferences",
      "Set up customer service in local languages",
      "Launch and monitor Asian market performance"
    ],
    website: "https://trip.com",
    screenshots: [
      "",
      "",
      "",
      ""
    ],
    pricing: {
      model: "Market-specific commission rates",
      details: "Competitive commission structure tailored to Asian markets. Special rates available for strategic properties and destinations.",
      features: [
        "No setup or joining fees",
        "Market-competitive commission rates",
        "Access to Chinese payment methods",
        "Local currency settlement options",
        "Marketing support for Asian campaigns",
        "Dedicated account management",
        "Cultural training and support resources"
      ]
    },
    integrationFeatures: {
      dataSync: ["Bookings", "Rates", "Availability", "Guest Preferences", "Payment Data", "Cultural Data"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: true
    }
  },
  {
    id: "17",
    slug: "despegar",
    name: "Despegar",
    description: "Latin America's leading travel platform. Ideal for properties targeting travellers across the region.",
    icon: "/images/integrations/ota-despegar.png",
    categories: ["Latin America", "Regional", "OTA"]
  },
  {
    id: "18",
    slug: "traveloka",
    name: "Traveloka",
    description: "Reach travellers across Southeast Asia. Ideal for properties targeting this fast-growing regional market.",
    icon: "/images/integrations/traveloka-logo.webp",
    categories: ["Asia", "Regional", "OTA"],
    website: "https://www.traveloka.com/",
  },
  {
    id: "19",
    name: "VRBO",
    description: "Manage vacation rental bookings seamlessly. Perfect for properties offering unique stays and family-friendly accommodations.",
    icon: "/images/integrations/ota-vrbo.webp",
    categories: ["Vacation Rentals", "Global", "OTA"],
    slug: "vrbo",
    longDescription: "VRBO (Vacation Rentals by Owner) is the world's leading vacation rental marketplace, specializing in whole-home rentals for families and groups. As part of Expedia Group, VRBO connects property owners with travelers seeking authentic, home-like experiences. Our integration provides comprehensive tools for managing vacation rental bookings and property optimization across this premium platform.",
    features: [
      "Whole-home vacation rental focus",
      "Family and group traveler targeting",
      "Premium property showcasing",
      "Advanced calendar and availability management",
      "Guest screening and verification tools",
      "Flexible cancellation policy options",
      "Property protection and insurance",
      "Local experience recommendations",
      "Multi-property portfolio management",
      "Seasonal pricing optimization",
      "Guest review and rating system",
      "24/7 customer support"
    ],
    useCases: [
      "Vacation rental property owners",
      "Whole-home rental specialists",
      "Properties targeting families and groups",
      "Premium vacation accommodation providers",
      "Multi-property vacation rental managers",
      "Seasonal rental properties",
      "Properties in popular vacation destinations"
    ],
    apiCapabilities: [
      "VRBO Partner API integration",
      "Real-time availability and pricing sync",
      "Booking and reservation management",
      "Multi-calendar synchronization"
    ],
    setupSteps: [
      "Create VRBO property manager account",
      "List your vacation rental properties",
      "Complete property verification process",
      "Set up comprehensive property descriptions and photos",
      "Configure pricing and availability calendars",
      "Connect via Channex integration platform",
      "Optimize listings for family and group bookings",
      "Launch and monitor booking performance"
    ],
    website: "https://vrbo.com",
    screenshots: [
      "",
      "",
      "",
      ""
    ],
    pricing: {
      model: "Annual subscription or pay-per-booking",
      details: "Choose between annual subscription model or pay-per-booking commission. Subscription offers lower total costs for active properties.",
      features: [
        "Two flexible pricing models available",
        "No listing fees for basic package",
        "Priority placement opportunities",
        "Advanced property promotion tools",
        "Guest damage protection included",
        "24/7 customer service support",
        "Marketing and advertising benefits"
      ]
    },
    integrationFeatures: {
      dataSync: ["Bookings", "Availability", "Rates", "Guest Data", "Property Details"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: true
    }
  },
  {
    id: "20",
    slug: "google-hotels-and-vacation-rentals",
    name: "Google Hotels & Vacation Rentals",
    description: "Showcase your property directly in search results. Ideal for hotels and vacation rentals seeking increased visibility and direct bookings.",
    icon: "/images/integrations/google-hotels-logo.png",
    categories: ["Vacation Rentals", "Distribution", "OTA"]
  },
  {
    id: "21",
    slug: "tiket",
    name: "Tiket",
    description: "Reach travellers across Indonesia and beyond. Perfect for properties targeting Southeast Asian markets.",
    icon: "/images/integrations/tiket-logo.webp",
    categories: ["Asia", "Regional", "OTA"]
  },
  {
    id: "22",
    slug: "mg-bedbank",
    name: "MG Bedbank",
    description: "Access Southeast Asia's leading B2B travel distribution network. Ideal for properties seeking connections with travel agents and wholesalers.",
    icon: "/images/integrations/mg-bedbank-logo.png",
    categories: ["B2B", "Asia", "Distribution", "OTA"]
  },
  {
    id: "23",
    slug: "hrs",
    name: "HRS",
    description: "Streamline bookings for business travelers and corporate clients. Ideal for properties targeting the corporate travel market.",
    icon: "/images/integrations/hrs-logo.webp",
    categories: ["Corporate", "Global", "B2B", "OTA"],
    website: "https://www.hrs.com/",
  },
  {
    id: "24",
    slug: "hipcamp",
    name: "Hipcamp",
    description: "Ideal for campsites, glamping, and unique nature-focused properties.",
    icon: "/images/integrations/hipcamp-logo.webp",
    categories: ["Outdoor", "Vacation Rentals", "OTA"],
    website: "https://www.hipcamp.com/",
  },
  {
    id: "225",
    slug: "edreams",
    name: "eDreams",
    description: "Connect with one of Europe's leading OTAs. Perfect for properties targeting European and global leisure travelers.",
    icon: "/images/integrations/edreams-logo.webp",
    categories: ["OTA", "Europe", "Global"],
    website: "https://www.edreams.com/"
  },
  {
    id: "25",
    slug: "travelgatex",
    name: "TravelgateX",
    description: "Access a global marketplace of travel distributors. Ideal for properties seeking broad B2B connectivity and increased distribution.",
    icon: "/images/integrations/ota-travelgatex.svg",
    categories: ["B2B", "Global", "Distribution", "OTA"]
  },
  {
    id: "26",
    slug: "hopper",
    name: "Hopper",
    description: "Connect with Hopper to reach a mobile-first audience seeking personalised travel deals. Ideal for properties targeting tech-savvy, price-conscious travellers.",
    icon: "/images/integrations/ota-hopper.jpg",
    categories: ["OTA", "Global"],
    website: "https://www.hopper.com/",
  },
  {
    // Tagged OTA, so this one HAS a detail page — hence the longer fields. All
    // of it is from reconline.com; their own site is the only source used.
    //
    // Logo is the three-bar mark, on Evan's explicit call after being shown
    // that it is RETIRED. reconline.com served it as _images/rec_logo.gif
    // until Dec 2025; by Mar 2026 the redesign had replaced it with a CSS
    // text wordmark, and their Hospitality Net profile logo — re-uploaded
    // May 2026 — is the plain wordmark too. Revisit if we ever want the
    // directory to track their current identity.
    //
    // Sourced from HotelMinder's partner directory, the only copy anywhere
    // with both real resolution and transparency: their own site never
    // served it larger than 137x23, and the vector on Guesty's marketplace
    // is a potrace job whose letter counters are knocked out by a white
    // layer painted on top, so it cannot be made transparent. Cropped from
    // 500x500 to its ink bounds (500x86); pixels are otherwise untouched.
    id: "27",
    slug: "reconline",
    name: "Reconline",
    description: "Swiss GDS distribution specialist that lists independent hotels in Amadeus, Sabre and Travelport, reaching corporate travel programmes and travel-agency demand. Connects through the channel manager a hotel already runs rather than replacing it, and is priced per actualised booking with no setup fee and no monthly minimum.",
    longDescription: "reconline AG has specialised in GDS distribution for independent hotels for over 20 years, working from Zermatt in Switzerland. The Global Distribution Systems — Amadeus, Sabre and Travelport — are where corporations, travel management companies and agencies book, and they have traditionally been hard for an independent property to reach without a brand affiliation. reconline handles the listing and the ongoing rate, availability and inventory sync across all three, integrating with the channel manager the hotel already uses instead of asking it to switch. Setup is a roughly 30-minute profile, hotels are typically live across all three systems within ten days, and they pay only for bookings that actualise — no setup fee, no monthly minimum. Travel agent commissions are settled automatically through Onyx CenterSource.",
    icon: "/images/integrations/ota-reconline.webp",
    categories: ["Distribution", "Global", "B2B", "OTA"],
    features: [
      "Listing in Amadeus, Sabre and Travelport",
      "Connects through the hotel's existing channel manager",
      "Rate, availability and inventory sync across all three GDS",
      "Live within about ten days of a 30-minute setup",
      "Priced per actualised booking — no setup fee, no monthly minimum",
      "Automated travel agent commission handling via Onyx CenterSource",
      "Site and support in English, German, French, Spanish and Italian"
    ],
    useCases: [
      "Independent hotels chasing corporate and managed-travel demand",
      "Properties wanting GDS reach without a brand affiliation",
      "Hotels already running a channel manager and adding a channel",
      "Properties selling to travel agencies and travel management companies"
    ],
    website: "https://www.reconline.com/",
  },
  {
    id: "28",
    slug: "hostelhop",
    name: "Hostelhop",
    description: "For budget-conscious and social travelers. Ideal for hostels and shared accommodations seeking increased visibility.",
    icon: "/images/integrations/ota-hostelhop.jpg",
    categories: ["Budget", "Global", "OTA"]
  },
  {
    id: "29",
    slug: "makemytrip",
    name: "MakeMyTrip",
    description: "India's leading travel platform. Perfect for properties targeting travellers across India and beyond.",
    icon: "/images/integrations/ota-makemytrip.jpg",
    categories: ["Asia", "Regional", "OTA"]
  },
  {
    id: "30",
    slug: "roibos",
    name: "Roibos",
    description: "A robust B2B travel platform. Ideal for properties seeking connections with tour operators, travel agents, and wholesalers worldwide.",
    icon: "/images/integrations/ota-roibos.webp",
    categories: ["B2B", "Global", "Distribution", "OTA"],
    website: "https://roibos.com/",
  },
  {
    id: "31",
    slug: "hyperguest",
    name: "Hyperguest",
    description: "Access a direct, commission-free B2B distribution network. Ideal for properties seeking to optimize margins and connect with travel agents globally.",
    icon: "/images/integrations/ota-hyperguest.webp",
    categories: ["B2B", "Global", "Distribution", "OTA"],
    website: "https://www.hyperguest.com/",
  },
  {
    id: "32",
    slug: "inntopia",
    name: "Inntopia",
    description: "Connect your PMS with Inntopia to streamline bookings and packaging for resorts, hotels, and vacation rentals. Ideal for properties targeting year-round leisure and group travelers.",
    icon: "/images/integrations/ota-inntopia.webp",
    categories: ["Vacation Rentals", "OTA"],
    website: "https://www.inntopia.com/",
  },
  {
    id: "33",
    slug: "travia",
    name: "Travia",
    description: "Travia is a B2B distribution marketplace connecting agencies and accommodation providers with live availability, direct bookings, and seamless contracting.",
    icon: "/images/integrations/ota-travia.svg",
    categories: ["B2B", "Distribution", "Global", "OTA"],
    website: "https://travia.io/",
    features: [
      "Unique partner-to-partner contracting within the system",
      "Customer mapping - properties can see what agent is booking",
      "Flexible booking limit",
      "Direct messaging in three different locations between partners",
      "Allotments with automatic release & block-out dates",
      "Dashboard with reports such as booking details and pace reports",
      "No fixed monthly cost - limiting the risk for properties"
    ]
  },
  {
    id: "34",
    slug: "mitchell-corp",
    name: "Mitchell Corp",
    description: "Ideal for properties targeting domestic and international travelers exploring New Zealand.",
    icon: "/images/integrations/mitchell-logo.jpeg",
    categories: ["Regional", "Australia", "OTA"]
  },
  {
    id: "35",
    slug: "wink",
    name: "Wink",
    description: "Connect with Wink to streamline bookings and enhance distribution through its travel platform. Ideal for properties seeking innovative solutions to reach modern travelers.",
    icon: "/images/integrations/ota-wink.webp",
    categories: ["Distribution", "OTA"]
  },
  {
    id: "36",
    slug: "hookusbookus",
    name: "Hookusbookus",
    description: "Integrate with Hookusbookus to streamline bookings and connect with travelers seeking unique accommodations. Ideal for properties offering personalized and distinctive experiences.",
    icon: "",
    categories: ["OTA", "Vacation Rentals"],
    website: "https://hookusbookus.com/",
  },
  {
    id: "37",
    slug: "spot2nite",
    name: "Spot2nite",
    description: "Connect with Spot2Nite to manage bookings for RV parks and campgrounds seamlessly. Ideal for properties catering to travelers seeking outdoor and road trip adventures.",
    icon: "/images/integrations/ota-spot2nite.webp",
    categories: ["Outdoor", "Vacation Rentals", "OTA"]
  },
  {
    // Renamed from "Camping Vision" on Evan's confirmation; campingvision.com
    // now redirects to travel.vacanceselect.com.
    //
    // id carries the old slug rather than the original "38", so
    // /integrations/camping-vision still 301s to the new URL through the
    // loader's legacy-id path. Nothing is lost by retiring "38": the entry
    // only became an OTA in d3058d0, so that URL never served a detail page.
    //
    // Their mark reads "VacanceSelect | Travel" — the partner-facing arm, and
    // the only lockup the partner site publishes — so the plain brand name
    // comes from this entry rather than from the image. Stacked rather than
    // the horizontal version, which is 9:1 and renders 12px tall in the
    // channel slot against 39px for this one.
    id: "camping-vision",
    name: "VacanceSelect",
    description: "European distribution platform for family holidays, connecting campsites, holiday parks and resorts with travellers through its own consumer brands — VacanceSelect, Allcamps, LuxCamp, Friferie and Dansk Bilferie — each aimed at a different family segment. Over 25 years in the market, with more than 100 staff across offices in Breda, Copenhagen, Geneva and Hamburg, and partner support that runs to named account managers, marketing campaigns and booking-data insights.",
    icon: "/images/integrations/ota-vacanceselect.webp",
    categories: ["OTA", "Outdoor", "Europe", "Vacation Rentals"],
    slug: "vacanceselect",
    website: "https://travel.vacanceselect.com"
  },
  {
    id: "39",
    slug: "ratedock",
    name: "Ratedock",
    description: "Streamline rate and inventory distribution across multiple channels. Ideal for properties seeking efficient and centralized management solutions.",
    icon: "",
    categories: ["Distribution", "OTA"]
  },
  {
    id: "40",
    slug: "emerging-travel-group",
    name: "Emerging Travel Group",
    description: "Integrate your PMS with Emerging Travel Group platforms like RateHawk, RoundTrip, and ZenHotels to reach B2B, corporate, and individual travelers all over the world.",
    icon: "/images/integrations/etg-logo.svg",
    categories: ["Europe", "Regional", "OTA"]
  },
  {
    id: "41",
    slug: "opengds-com",
    name: "OpenGDS.com",
    description: "Streamline distribution and connect with local travel agents and OTAs.",
    icon: "/images/integrations/ota-opengds.svg",
    categories: ["Distribution", "B2B", "OTA"]
  },
  {
    id: "42",
    slug: "hrs-australia",
    name: "HRS Australia",
    description: "Seamlessly connect your PMS with HRS Australia to manage bookings, rates, and availability in real-time. Ideal for hotels looking to expand their reach in the Australian market.",
    icon: "",
    categories: ["Australia", "Regional", "OTA"]
  },
  {
    id: "43",
    slug: "moverii",
    name: "Moverii",
    description: "Ideal for properties seeking a user-friendly solution to streamline operations and enhance guest experiences.",
    icon: "/images/integrations/moverii-logo.png",
    categories: ["OTA", "Activities"],
    website: "https://moverii.de/",
  },
  {
    id: "44",
    name: "Booking.com",
    description: "Connect your PMS to Booking.com for seamless management of rates, availability, and reservations. Ideal for all property types aiming for global reach.",
    icon: "/images/integrations/ota-booking-com.webp",
    categories: ["OTA", "Global"],
    slug: "booking-com",
    longDescription: "Booking.com is the world's leading digital travel company, connecting properties with millions of travelers worldwide. Our integration provides real-time synchronization of rates, availability, and reservations, ensuring your property maintains optimal visibility and booking efficiency across this massive platform.",
    features: [
      "Real-time rate and availability sync",
      "Instant booking confirmations",
      "Multi-language support",
      "Mobile-optimized listings",
      "Advanced pricing tools",
      "Guest review management",
      "24/7 technical support",
      "Performance analytics dashboard"
    ],
    useCases: [
      "Hotels seeking maximum global exposure",
      "Properties targeting international travelers",
      "Accommodations looking to increase direct bookings",
      "Businesses wanting comprehensive booking management",
      "Properties needing multi-currency support"
    ],
    apiCapabilities: [
      "RESTful API integration",
      "Real-time XML connectivity",
      "Webhook notifications",
      "Bulk operations support",
      "Rate loading and management",
      "Inventory synchronization",
      "Booking modifications",
      "Cancellation handling"
    ],
    setupSteps: [
      "Create your Booking.com Extranet account",
      "Complete property verification process",
      "Configure your Channex integration settings",
      "Map your room types and rate plans",
      "Test the connection with sample bookings",
      "Go live and monitor performance"
    ],
    website: "https://booking.com",
    screenshots: [
      "",
      "",
      ""
    ],
    pricing: {
      model: "Commission-based",
      details: "No setup fees. You only pay when you receive bookings through our platform.",
      features: [
        "No monthly subscription fees",
        "Commission only on confirmed bookings",
        "Free listing creation and management",
        "Access to global marketing campaigns",
        "24/7 customer support included"
      ]
    },
    integrationFeatures: {
      dataSync: ["Rates", "Availability", "Bookings", "Guest Data", "Property Info"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: true
    }
  },
  {
    id: "45",
    name: "Expedia",
    description: "Integrate your PMS with Expedia to streamline bookings, rates, and availability. Perfect for properties targeting a wide, global audience.",
    icon: "/images/integrations/ota-expedia.webp",
    categories: ["OTA", "Global"],
    slug: "expedia",
    longDescription: "Expedia Group is one of the world's largest online travel companies, reaching over 750 million people annually across its family of brands including Expedia.com, Hotels.com, and Vrbo. Our integration provides seamless connectivity to this massive distribution network, enabling properties to manage rates, availability, and bookings across multiple Expedia Group platforms from a single interface.",
    features: [
      "Multi-brand exposure across Expedia Group portfolio",
      "Real-time rate and inventory synchronization",
      "Advanced revenue management tools",
      "Automated booking confirmations and modifications",
      "Guest review management across platforms",
      "Performance analytics and market insights",
      "Mobile-optimized listings",
      "24/7 technical support",
      "Dynamic packaging opportunities",
      "Group booking capabilities",
      "Last-minute deals promotion",
      "Loyalty program integration"
    ],
    useCases: [
      "Hotels seeking maximum global distribution",
      "Properties targeting North American markets",
      "Accommodations wanting package deal exposure",
      "Hotels looking to increase weekend occupancy",
      "Properties needing comprehensive market data",
      "Businesses targeting corporate travelers",
      "Hotels wanting loyalty program benefits"
    ],
    apiCapabilities: [
      "EQC (Expedia QuickConnect) API",
      "Real-time availability and rate updates",
      "Booking retrieval and management",
      "Property and room type configuration",
      "Rate plan and inventory management",
      "Guest data synchronization",
      "Promotional content management",
      "Performance reporting data"
    ],
    setupSteps: [
      "Apply for Expedia Partner Central account",
      "Complete property verification and quality review",
      "Set up your property profile and photos",
      "Configure rate plans and room inventory",
      "Connect via Channex EQC integration",
      "Test booking flow and data synchronization",
      "Optimize listing content for better visibility",
      "Launch and monitor performance metrics"
    ],
    website: "https://expedia.com",
    screenshots: [
      "",
      "",
      "",
      ""
    ],
    pricing: {
      model: "Commission-based on bookings",
      details: "Pay only when guests book and stay. No upfront costs or monthly fees. Commission rates vary by property type and market.",
      features: [
        "No setup or listing fees",
        "Commission only on completed stays",
        "Free access to marketing campaigns",
        "Complimentary property photos",
        "24/7 customer service support",
        "Performance marketing opportunities",
        "Flexible rate and inventory management"
      ]
    },
    integrationFeatures: {
      dataSync: ["Bookings", "Rates", "Availability", "Guest Data", "Reviews", "Property Content"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: true
    }
  },
  {
    "id": "46",
    "name": "Pricepoint",
    "categories": [
      "RMS"
    ]
  },
  {
    "id": "47",
    "name": "Rategenie",
    "categories": [
      "RMS"
    ]
  },
  {
    "id": "48",
    "name": "Elastic Hotel",
    "categories": [
      "RMS"
    ]
  },
  {
    "id": "49",
    "name": "Room Price Genie",
    "categories": [
      "RMS"
    ]
  },
  {
    "id": "50",
    "name": "Cultbooking",
    "categories": [
      "IBE"
    ]
  },
  {
    "id": "51",
    "name": "GuestTraction",
    "categories": [
      "IBE",
      "Australia"
    ]
  },
  {
    "id": "52",
    "name": "Zapier",
    "categories": [
      "API"
    ]
  },
  {
    "id": "53",
    "name": "Aiosell",
    "icon": "/images/integrations/pms-catalog-aiosell.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "54",
    "name": "ReservationKey",
    "icon": "/images/integrations/pms-catalog-reservationkey.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "56",
    "name": "Ermes Hotels",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "57",
    "name": "FrontDesk Express",
    "aliases": [
      "Front Desk Express"
    ],
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "58",
    "name": "BananaDesk",
    "icon": "/images/integrations/pms-catalog-bananadesk.webp",
    "categories": [
      "PMS",
      "Budget",
      "Latin America"
    ]
  },
  {
    "id": "59",
    "name": "Resmaster",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "60",
    "name": "GuestSmart",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "61",
    "name": "Zavia erp",
    "aliases": [
      "Zavia ERP"
    ],
    "icon": "/images/integrations/pms-catalog-zavia-erp.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "62",
    "name": "Ayrton",
    "icon": "/images/integrations/pms-catalog-ayrton.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "63",
    "name": "Johku Majoitus",
    "aliases": [
      "Johku"
    ],
    "icon": "/images/integrations/pms-catalog-johku-majoitus.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "64",
    "name": "Eksenia",
    "icon": "/images/integrations/pms-catalog-eksenia.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "65",
    "name": "Nokumo",
    "icon": "/images/integrations/pms-catalog-nokumo.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "66",
    "name": "Igloorooms",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "67",
    "name": "MasterYield",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "68",
    "name": "Comando Software",
    "aliases": [
      "Comando"
    ],
    "icon": "/images/integrations/pms-catalog-comando-software.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "69",
    "name": "The Lobby Boy",
    "icon": "/images/integrations/pms-the-lobby-boy.svg",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "70",
    "name": "Booktech / Cloud Booking",
    "aliases": [
      "Booktech"
    ],
    "icon": "/images/integrations/pms-catalog-booktech-cloud-booking.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "71",
    "name": "Desbravador",
    "icon": "/images/integrations/pms-catalog-desbravador.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "72",
    "name": "PAN Hospitality / PANstrat",
    "aliases": [
      "PAN Hospitality"
    ],
    "icon": "/images/integrations/pms-catalog-pan-hospitality-panstrat.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "73",
    "name": "Bookipro",
    "icon": "/images/integrations/pms-catalog-bookipro.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "74",
    "name": "HotelSync",
    "aliases": [
      "OTASync"
    ],
    "icon": "/images/integrations/pms-catalog-hotelsync.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "75",
    "name": "PXSOL",
    "aliases": [
      "Pxsol"
    ],
    "icon": "/images/integrations/pms-catalog-pxsol.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "76",
    "name": "Dtravel",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "77",
    "name": "WinPAX",
    "aliases": [
      "Winpax"
    ],
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "78",
    "name": "Roomsy",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "79",
    "name": "Easy-rez",
    "aliases": [
      "Easy Rez"
    ],
    "icon": "/images/integrations/pms-catalog-easy-rez.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "80",
    "name": "Finner",
    "icon": "/images/integrations/pms-catalog-finner.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "81",
    "name": "TMRW Hotels",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "82",
    "name": "Cortec AG",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "83",
    "name": "Quovai",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "84",
    "name": "Turbo PMS",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "85",
    "name": "Hotelsminder",
    "icon": "/images/integrations/pms-catalog-hotelsminder.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "86",
    "name": "HotelMU",
    "icon": "/images/integrations/pms-catalog-hotelmu.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "87",
    "name": "Guest.Guru",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "88",
    "name": "Lodging System",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "89",
    "name": "Digitelia PMS",
    "aliases": [
      "Digitelia"
    ],
    "icon": "/images/integrations/pms-catalog-digitelia-pms.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "90",
    "name": "HotelPoint",
    "icon": "/images/integrations/pms-catalog-hotelpoint.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "91",
    "name": "OnePlace",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "92",
    "name": "CobberRes Accommodation",
    "aliases": [
      "ResBook"
    ],
    "icon": "/images/integrations/pms-catalog-cobberres-accommodation.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "93",
    "name": "Easy Front Desk by BrattaSoft",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "94",
    "name": "Lodgy",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "95",
    "name": "Sky Arabia PMS",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "96",
    "name": "Bouk / ED Hotels",
    "aliases": [
      "Bouk by Ed Hotels"
    ],
    "icon": "/images/integrations/pms-catalog-bouk-ed-hotels.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "97",
    "name": "Hotelgest",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "98",
    "name": "ResClick",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "99",
    "name": "PetroffSoft",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "100",
    "name": "Orion PMS",
    "aliases": [
      "StarHotelier"
    ],
    "icon": "/images/integrations/pms-catalog-orion-pms.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "101",
    "name": "Bitz Softwares",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "102",
    "name": "GuestPro",
    "icon": "/images/integrations/pms-catalog-guestpro.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "103",
    "name": "NewSoft PMS",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "104",
    "name": "Aurelian",
    "aliases": [
      "Callista"
    ],
    "icon": "/images/integrations/pms-catalog-aurelian.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "105",
    "name": "Wander",
    "categories": [
      "PMS",
      "Luxury",
      "Vacation Rentals"
    ]
  },
  {
    "id": "106",
    "name": "Blue Jay POS",
    "aliases": [
      "Blue Jay PMS"
    ],
    "icon": "/images/integrations/pms-catalog-blue-jay-pos.webp",
    "categories": [
      "PMS",
      "Asia"
    ],
    "slug": "blue-jay-pms"
  },
  {
    "id": "107",
    "name": "Book.World",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "108",
    "name": "GuestPoint",
    "icon": "/images/integrations/pms-catalog-guestpoint.webp",
    "categories": [
      "PMS",
      "Australia"
    ]
  },
  {
    "id": "109",
    "name": "Retreat Guru",
    "icon": "/images/integrations/pms-catalog-retreat-guru.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "110",
    "name": "Aarya Technology & Management",
    "aliases": [
      "Aaryatm"
    ],
    "icon": "/images/integrations/pms-catalog-aarya-technology-management.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "111",
    "name": "Mashvisor",
    "icon": "/images/integrations/pms-catalog-mashvisor.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "112",
    "name": "WebiaBooking",
    "aliases": [
      "Webia"
    ],
    "icon": "/images/integrations/pms-catalog-webiabooking.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "113",
    "name": "Ayenda",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "114",
    "name": "Hotelmeister",
    "aliases": [
      "HotelMeister"
    ],
    "icon": "/images/integrations/pms-catalog-hotelmeister.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "115",
    "name": "Bookelier",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "116",
    "name": "Servo IT Solutions / Xenia PMS",
    "aliases": [
      "Servoit Solutions"
    ],
    "icon": "/images/integrations/pms-catalog-servo-it-solutions-xenia-pms.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "117",
    "name": "Revenatium",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "118",
    "name": "Atlantis Asia",
    "icon": "/images/integrations/pms-catalog-atlantis-asia.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "119",
    "name": "Zaaer",
    "icon": "/images/integrations/pms-catalog-zaaer.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "120",
    "name": "EzyInn",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "121",
    "name": "Big Solutions",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "122",
    "name": "StarRez",
    "icon": "/images/integrations/pms-catalog-starrez.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "123",
    "name": "RoverPass",
    "categories": [
      "PMS",
      "Outdoor",
      "Americas"
    ]
  },
  {
    "id": "124",
    "name": "Firefly Reservations",
    "categories": [
      "PMS",
      "Outdoor"
    ]
  },
  {
    "id": "125",
    "name": "FitsHotel",
    "aliases": [
      "Fitshotel"
    ],
    "icon": "/images/integrations/pms-catalog-fitshotel.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "126",
    "name": "Swen PMS",
    "aliases": [
      "Hiswen"
    ],
    "icon": "/images/integrations/pms-catalog-swen-pms.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "127",
    "name": "Bidrento",
    "icon": "/images/integrations/pms-catalog-bidrento.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "128",
    "name": "Getabed",
    "aliases": [
      "GetaBedSuite"
    ],
    "icon": "/images/integrations/pms-catalog-getabed.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "129",
    "name": "Zimple.Cloud",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "130",
    "name": "The Zenden Group",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "131",
    "name": "ezCloud",
    "aliases": [
      "EZCloud"
    ],
    "icon": "/images/integrations/pms-catalog-ezcloud.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "132",
    "name": "Revivo / Hotel-X",
    "aliases": [
      "RevivoTech"
    ],
    "icon": "/images/integrations/pms-catalog-revivo-hotel-x.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "133",
    "name": "Citrus PMS",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "134",
    "name": "Alojate Pro",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "135",
    "name": "Cakrasoft",
    "aliases": [
      "CakraSoft"
    ],
    "icon": "/images/integrations/pms-catalog-cakrasoft.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "137",
    "name": "Jaras.io",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "138",
    "name": "Host-It",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "139",
    "name": "Sophia PMS",
    "aliases": [
      "Sophia Solution"
    ],
    "icon": "/images/integrations/pms-catalog-sophia-pms.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "140",
    "name": "Hotelzify",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "141",
    "name": "Be Better Hotels",
    "aliases": [
      "BeBetter Hotels"
    ],
    "icon": "/images/integrations/pms-catalog-be-better-hotels.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "142",
    "name": "rezStream",
    "aliases": [
      "RezStream"
    ],
    "icon": "/images/integrations/pms-catalog-rezstream.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "143",
    "name": "Vikey",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "144",
    "name": "DiBooq",
    "aliases": [
      "Dibooq"
    ],
    "icon": "/images/integrations/pms-catalog-dibooq.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "145",
    "name": "EveryLeisure",
    "categories": [
      "PMS",
      "Outdoor"
    ]
  },
  {
    "id": "146",
    "name": "Aplend",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "147",
    "name": "Livedin",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "148",
    "name": "GoHost",
    "icon": "/images/integrations/pms-catalog-gohost.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "149",
    "name": "Beingidly / Alls PMS",
    "aliases": [
      "Beingidly"
    ],
    "icon": "/images/integrations/pms-catalog-beingidly-alls-pms.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "150",
    "name": "Wasimil PMS",
    "aliases": [
      "Wasimil"
    ],
    "icon": "/images/integrations/pms-catalog-wasimil-pms.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "151",
    "name": "StellarStay",
    "icon": "/images/integrations/pms-stellarstay.png",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "152",
    "name": "Diafasol",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "153",
    "name": "Hanz",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "155",
    "name": "Zotel",
    "aliases": [
      "Zotel.ai"
    ],
    "icon": "/images/integrations/pms-catalog-zotel.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "156",
    "name": "SaffronStays",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "157",
    "name": "Halmo",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "158",
    "name": "Rentware",
    "icon": "/images/integrations/rentware-logo.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Global"
    ]
  },
  {
    "id": "159",
    "name": "TodoAlojamiento",
    "icon": "/images/integrations/pms-catalog-todoalojamiento.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "160",
    "name": "Hosroom",
    "icon": "/images/integrations/hosroom.webp",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "161",
    "name": "Twik PMS",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "162",
    "name": "JoodBooking",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "163",
    "name": "Smart Tech Solutions / ORA PMS",
    "aliases": [
      "TrivSmart"
    ],
    "icon": "/images/integrations/pms-catalog-smart-tech-solutions-ora-pms.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "164",
    "name": "HelloHosty",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "165",
    "name": "Appartman HU",
    "aliases": [
      "Appartman.hu"
    ],
    "icon": "/images/integrations/pms-catalog-appartman-hu.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "166",
    "name": "Hububb",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "167",
    "name": "Bookinglayer",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "168",
    "name": "SI Hoteles",
    "aliases": [
      "SIHoteles"
    ],
    "icon": "/images/integrations/pms-catalog-si-hoteles.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "169",
    "name": "PassPass",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "170",
    "name": "Ozin.ai",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "171",
    "name": "SeguriServer",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "172",
    "name": "MyTourist",
    "aliases": [
      "MyTourist Cloud"
    ],
    "icon": "/images/integrations/pms-catalog-mytourist.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "173",
    "name": "ReyHut",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "174",
    "name": "Sojori",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "175",
    "name": "Guestpedia",
    "icon": "/images/integrations/pms-catalog-guestpedia.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "176",
    "name": "Mr Alfred",
    "aliases": [
      "Mr. Alfred"
    ],
    "icon": "/images/integrations/pms-catalog-mr-alfred.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Middle East"
    ]
  },
  {
    "id": "177",
    "name": "Project Bay",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "178",
    "name": "Dolcerent",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "179",
    "name": "Hoone",
    "icon": "/images/integrations/pms-catalog-hoone.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Latin America"
    ]
  },
  {
    "id": "180",
    "name": "B-Company",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "186",
    "name": "Muaroa",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "187",
    "name": "Annwn Stay",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "188",
    "name": "TIC Rural",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "189",
    "name": "Hotelfabrik",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "190",
    "name": "uhotels",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "191",
    "name": "OpenHotel",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "192",
    "name": "BV Trip",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    id: "193",
    slug: "waverick",
    name: "Waverick",
    description: "Waverick Adventures is a platform that allows users to find and compare surf camps and schools across various Moroccan destinations, including Taghazout, Rabat, Imsouane, Dakhla, Casablanca, and Essaouira.",
    icon: "/images/integrations/ota-waverick.webp",
    categories: ["OTA", "Outdoor"]
  },
  {
    "id": "194",
    "name": "Hugo",
    "aliases": [
      "Hugo-hotelsoftware"
    ],
    "icon": "/images/integrations/pms-catalog-hugo.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "195",
    "name": "Pricelabs",
    "icon": "/images/integrations/pricelabs-logo.png",
    "categories": [
      "RMS"
    ]
  },
  {
    "id": "196",
    "name": "ADC Host",
    "aliases": [
      "Adcsystems"
    ],
    "icon": "/images/integrations/pms-catalog-adc-host.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "197",
    "name": "Stayhub",
    "icon": "/images/integrations/pms-catalog-stayhub.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "198",
    "name": "Labuhardilla",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "199",
    "name": "CredenceSoft / BookOnePMS",
    "aliases": [
      "Credencesoft"
    ],
    "icon": "/images/integrations/pms-catalog-credencesoft-bookonepms.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "200",
    "name": "Hotelar PMS",
    "aliases": [
      "Hotelar"
    ],
    "icon": "/images/integrations/pms-catalog-hotelar-pms.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "201",
    "name": "Priceone",
    "icon": "/images/integrations/pms-catalog-priceone.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "202",
    "name": "Homeyhuts",
    "icon": "/images/integrations/pms-catalog-homeyhuts.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "203",
    "name": "Quartoverde",
    "icon": "/images/integrations/pms-catalog-quartoverde.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "204",
    "name": "Reeka",
    "icon": "/images/integrations/pms-catalog-reeka.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "205",
    "name": "Connectingpax",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "206",
    "name": "Zafari",
    "icon": "/images/integrations/pms-catalog-zafari.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "207",
    "name": "Djitu Hospitality Solution",
    "aliases": [
      "Djituhs"
    ],
    "icon": "/images/integrations/pms-catalog-djitu-hospitality-solution.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "208",
    "name": "Bedlygo",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "209",
    "name": "SnapGuest PRO",
    "aliases": [
      "Snapguest"
    ],
    "icon": "/images/integrations/pms-catalog-snapguest-pro.webp",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "210",
    "name": "Staylist",
    "icon": "/images/integrations/pms-staylist.svg",
    "categories": [
      "PMS",
      "Outdoor"
    ],
    "slug": "staylist"
  },
  {
    "id": "211",
    "name": "HotelFriend",
    "icon": "/images/integrations/pms-catalog-hotelfriend.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    id: "212",
    slug: "pitchup",
    name: "Pitchup",
    description: "Pitchup.com is a leading online booking platform specializing in outdoor accommodations such as campsites, glamping sites, and caravan parks.",
    icon: "/images/integrations/ota-pitchup.png",
    categories: ["OTA", "Outdoor"]
  },
    {
    id: "213",
    slug: "tablet-michelin",
    name: "Tablet Michelin",
    description: "Connect with Tablet Hotels to showcase your property on a curated platform for boutique and luxury stays. Ideal for properties offering unique experiences and aiming to attract high-end travelers.",
    icon: "/images/integrations/tablet-michelin-logo.png",
    categories: ["Luxury", "Global", "OTA"]
  },
  {
    id: "214",
    slug: "didatravel",
    name: "Didatravel",
    description: "China's leading B2B travel platform. Ideal for properties targeting travel agents, tour operators, and wholesalers globally.",
    icon: "/images/integrations/ota-didatravel.png",
    categories: ["B2B", "Asia", "Distribution", "OTA"],
    website: "https://www.didatravel.com/",
  },
  {
    id: "215",
    slug: "hoterip",
    name: "Hoterip",
    description: "A leading travel platform in Southeast Asia. Ideal for properties targeting Indonesian travelers and regional markets.",
    icon: "/images/integrations/ota-hoterip.webp",
    categories: ["Asia", "Regional", "OTA"]
  },
  {
    id: "216",
    slug: "mr-and-mrs-smith",
    name: "Mr & Mrs Smith",
    description: "A curated platform for luxury and boutique stays. Ideal for properties offering unique, high-end experiences.",
    icon: "/images/integrations/mrandmrssmith-logo.webp",
    categories: ["Luxury", "Global", "OTA"],
    website: "https://www.mrandmrssmith.com/",
  },
  {
    id: "217",
    slug: "hotel-tonight",
    name: "Hotel Tonight",
    description: "Attract last-minute travelers seeking great deals. Ideal for properties targeting spontaneous, mobile-first bookings.",
    icon: "/images/integrations/hoteltonight-logo.png",
    categories: ["OTA", "Global"]
  },
     {
    id: "218",
    slug: "bookeasy",
    name: "Bookeasy",
    description: "Australia's leading tourism destination management platform. Ideal for properties targeting local and regional travelers.",
    icon: "/images/integrations/ota-bookeasy.png",
    categories: ["Australia", "Distribution", "OTA"],
    website: "https://www.bookeasy.com/",
  },
  {
    "id": "219",
    "name": "HomeinLeonidio",
    "categories": [
      "Regional",
      "Vacation Rentals",
      "Europe",
      "PMS"
    ],
    "slug": "homeinleonidio"
  },
  {
    "id": "220",
    "name": "Rentzz",
    "categories": [
      "PMS",
      "Regional",
      "Europe"
    ],
    "slug": "rentzz"
  },
  {
    "id": "221",
    "name": "RunHotel",
    "categories": [
      "PMS",
      "Distribution",
      "Global"
    ],
    "slug": "runhotel"
  },
  {
    "id": "222",
    "name": "Mini Hotel Man",
    "aliases": [
      "MiniHotelman"
    ],
    "icon": "/images/integrations/pms-catalog-mini-hotel-man.webp",
    "categories": [
      "PMS",
      "Regional",
      "Asia"
    ],
    "slug": "minihotelman"
  },
  {
    "id": "223",
    "name": "Booknpay",
    "icon": "/images/integrations/ibe-booknpay.webp",
    "categories": [
      "IBE",
      "Asia"
    ],
    "slug": "booknpay"
  },
  {
    id: "224",
    name: "Ministry of Villas",
    description: "A luxury villa booking platform specializing in exceptional private villas across Asia-Pacific destinations. Offers personalized service and inspires travelers to experience the privacy and luxury of villa stays over traditional hotels.",
    icon: "/images/integrations/ministryofvillas-logo.webp",
    categories: ["OTA", "Vacation Rentals", "Asia"],
    slug: "ministry-of-villas",
    longDescription: "Ministry of Villas is the quintessential service for travelers seeking luxury villa accommodations across premier destinations including Bali, Thailand, Japan, Philippines, and more. We inspire travelers who would normally book a hotel to experience staying in a private villa, adding a new dimension to their holiday. Our platform makes searching for a villa a pleasure and the booking process painless, connecting guests with exceptional properties while providing villa owners with a premium distribution channel.",
    features: [
      "Curated luxury villa portfolio across Asia-Pacific",
      "Personalized villa matching and recommendation service",
      "Professional photography and marketing support",
      "Multi-language customer support",
      "Secure booking and payment processing",
      "Guest concierge services",
      "Villa owner dashboard and management tools",
      "Partnership with Mastercard Priceless Cities",
      "Detailed villa descriptions and amenities",
      "Guest review and rating system"
    ],
    useCases: [
      "Luxury villa owners seeking premium distribution",
      "High-end vacation rental properties",
      "Boutique villa collections in Asia-Pacific",
      "Properties targeting affluent leisure travelers",
      "Villas offering unique cultural experiences",
      "Multi-bedroom properties for group bookings",
      "Villa management companies expanding reach"
    ],
    apiCapabilities: [
      "Property listing and content management",
      "Real-time availability synchronization",
      "Booking management and notifications",
      "Rate and inventory updates",
      "Guest communication integration",
      "Photo and media content sync",
      "Review and rating management"
    ],
    setupSteps: [
      "Submit villa application with property details",
      "Complete property verification and quality assessment",
      "Professional photography and content creation",
      "Set up rate plans and availability calendar",
      "Configure booking policies and house rules",
      "Integration with existing PMS or channel manager",
      "Launch villa listing on platform"
    ],
    website: "https://www.ministryofvillas.com",
    pricing: {
      model: "Commission-based",
      details: "Competitive commission structure with no upfront fees. Revenue share model that aligns our success with villa owner profitability.",
      features: [
        "No setup or listing fees",
        "Professional marketing support included",
        "Performance-based commission structure",
        "Marketing and promotional opportunities",
        "Partnership benefits and exclusive programs"
      ]
    },
    integrationFeatures: {
      dataSync: ["Reservations", "Availability", "Rates", "Property Content", "Guest Reviews"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: true
    }
  },
  {
    "id": "lodgegate",
    "name": "LodgeGate",
    "icon": "/images/integrations/pms-catalog-lodgegate.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "alaric",
    "name": "Alaric",
    "icon": "/images/integrations/alaric.png",
    "categories": [
      "IBE"
    ]
  },
  {
    "id": "lsi-software",
    "name": "LSI Software",
    "icon": "/images/integrations/lsi-software.svg",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "stripe",
    "name": "Stripe",
    "icon": "/images/integrations/stripe.png",
    "categories": [
      "Payment Gateway"
    ]
  },
  {
    id: "hotelrez",
    slug: "hotelrez",
    name: "HotelREZ",
    description: "A global hotel representation company increasing revenue with GDS, RFPs, Direct Booking tools and unlocking global demand and marketing power.",
    longDescription: "Interface your PMS to our SynXIS CRS for GDS, IDS, OTAs connectivity and Direct Hotel Booking Solutions with demand partnerships, global reach, marketing, account management, support and best in class systems – more business at an attractive cost of sale. Unlock chain-level reach without sacrificing independence. HotelREZ, seamlessly integrated with your Channex PMS, connects you to the most powerful commercial network for independent hotels worldwide. Gain Global Preferred Status and access chain-level deals across GDS (750k agencies), OTAs, corporate RFPs, consortia, TMCs, and direct channels. HotelREZ drives higher-margin business and sustainable growth for independent and small hotel groups. As a Global Partner of Hospitality Solutions (formerly Sabre Hospitality), we use SynXis as our CRS \"pipe\", but the real value goes far beyond connectivity. We help you win more profitable business, not simply additional room nights.",
    icon: "/images/integrations/hotelrez-logo.webp",
    categories: ["OTA", "Distribution", "Global"],
    website: "https://hotelrez.com/",
    features: [
      "Incremental demand, not rebadging - At HotelREZ our aim is to focus your Channex property on delivering new volume and a stronger channel mix rather than simply moving existing bookings from one pipe to another.",
      "Margin-focused economics - Our model prioritises profitability. Smarter OTA deals, stronger direct share and optimised GDS costs all contribute to drive a healthier P&L over time securing higher margins that sticks.",
      "Proactive account management - Named commercial managers drive opportunities, enrol your hotel into global programmes, and support RFP performance, campaign ideas and performance insights, not just technical support."
    ],
    useCases: [
      "Global Platinum & Tier 1 Preferred GDS Connectivity under HO Chain Code - We connect your hotel to more than 750,000+ travel agents worldwide, unlocking visibility across corporate, leisure and consortia markets.",
      "Global Preferred Partnerships Across Key Channels - We secure priority Tier 1 and Platinum placement across more than 100+ OTAs, TMCs, consortia and luxury specialists.",
      "Chain-Level OTA Commercial Agreements - We leverage our buying power to negotiate chain-wide programmes and rate agreements that attract premium travellers.",
      "60 Global Offices Driving Corporate RFP and TMC Programme Access - We manage the full RFP lifecycle, positioning your property for high-value corporate and niche segment production.",
      "Worldwide Network for Global Sales Representation - We actively promote your hotel through our network of 60 international Agency sales offices.",
      "Direct Hotel Bookings Products Suite - We strengthen your direct room revenue through conversion led design, supported by live RateDisplay Widgets, metasearch visibility and continuous digital marketing.",
      "Direct Consumer Marketing via Best Loved Hotels - We showcase your property to an engaged audience of high-value travellers through our lifestyle brand."
    ]
  },
  {
    "id": "wespeak",
    "name": "WeSpeak",
    "icon": "/images/integrations/pms-wespeak.webp",
    "categories": [
      "IBE"
    ]
  },
  {
    "id": "levart",
    "name": "Levart",
    "icon": "/images/integrations/pms-levart.svg",
    "categories": [
      "IBE"
    ]
  },
  {
    "id": "mangobeds",
    "name": "Mangobeds",
    "aliases": [
      "MangoBeds"
    ],
    "icon": "/images/integrations/mangobeds.svg",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "hightide",
    "name": "Hightide",
    "aliases": [
      "HighTide"
    ],
    "icon": "/images/integrations/pms-catalog-hightide.webp",
    "categories": [
      "PMS"
    ]
  },
  {
    id: "klook",
    name: "Klook",
    description: "Leading travel activities and services booking platform in Asia-Pacific, connecting millions of travelers with unique experiences, tours, and accommodations.",
    icon: "/images/integrations/klook-logo.webp",
    categories: ["OTA", "Global", "Asia", "Activities"],
    slug: "klook",
    longDescription: "Klook is Asia-Pacific's leading travel activities and services booking platform, offering travelers instant booking and confirmation for tours, attractions, transportation, and accommodations. With over 400,000 activities across 1,000+ destinations worldwide, Klook has become the go-to platform for travelers seeking unique experiences. Our integration enables properties to tap into Klook's massive user base of experience-seeking travelers, particularly strong in Asian markets.",
    features: [
      "Access to millions of Asian travelers",
      "Real-time rate and availability management",
      "Multi-currency support (20+ currencies)",
      "Instant booking confirmation",
      "Mobile-first platform with high conversion rates",
      "Integrated with activities and experiences",
      "Strong presence in Asia-Pacific markets",
      "Marketing and promotional opportunities",
      "24/7 customer support in multiple languages",
      "Advanced analytics and reporting tools",
      "Flexible cancellation policy management",
      "Klook Credits and loyalty program integration"
    ],
    useCases: [
      "Hotels targeting Asian travelers",
      "Properties near popular attractions and activities",
      "Accommodations seeking experience-driven guests",
      "Hotels in tourist destinations",
      "Properties wanting to reach mobile-savvy travelers",
      "Businesses targeting millennials and Gen Z travelers"
    ],
    apiCapabilities: [
      "Real-time availability and rate synchronization",
      "Booking management and modifications",
      "Property and room type configuration",
      "Guest data and booking details access",
      "Cancellation and refund handling",
      "Marketing content and photo management",
      "Performance analytics and reporting",
      "Multi-language content support"
    ],
    setupSteps: [
      "Register as a Klook accommodation partner",
      "Complete property verification and documentation",
      "Upload high-quality property photos and descriptions",
      "Configure room types, rates, and policies",
      "Set up availability calendar",
      "Connect via Channex API integration",
      "Test booking flow and data synchronization",
      "Go live and start receiving bookings"
    ],
    website: "https://www.klook.com",
    screenshots: [],
    pricing: {
      model: "Commission-based per booking",
      details: "Competitive commission rates with no upfront costs. Commission is only charged on confirmed bookings.",
      features: [
        "No setup or monthly fees",
        "Commission only on successful bookings",
        "Access to marketing campaigns and promotions",
        "Free partner dashboard and analytics",
        "Dedicated partner support team",
        "Regular payment cycles"
      ]
    },
    integrationFeatures: {
      dataSync: ["Reservations", "Rates", "Availability", "Property Data", "Guest Information"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: false
    }
  },
  {
    id: "check24",
    name: "Check24",
    description: "Germany's leading comparison and booking platform for travel, hotels, and accommodations, connecting millions of German-speaking travelers with properties worldwide.",
    icon: "/images/integrations/check24-logo.webp",
    categories: ["OTA", "Europe", "Germany"],
    slug: "check24",
    longDescription: "Check24 is Germany's largest online comparison portal and one of Europe's leading travel booking platforms. With over 15 million customers and a dominant presence in German-speaking markets (Germany, Austria, Switzerland), Check24 provides hotels and accommodations with direct access to high-value European travelers. Known for its comprehensive comparison features and trusted brand reputation, Check24 is essential for properties targeting the lucrative German travel market.",
    features: [
      "Access to 15+ million German customers",
      "Real-time rate and availability management",
      "Multi-currency support (EUR, CHF)",
      "Instant booking confirmation",
      "Strong brand recognition in DACH region",
      "Integrated customer reviews and ratings",
      "Competitive rate comparison visibility",
      "Marketing and promotional opportunities",
      "German-language customer support",
      "Advanced analytics and reporting tools",
      "Flexible cancellation policy management",
      "Check24 loyalty program integration"
    ],
    useCases: [
      "Hotels targeting German-speaking travelers",
      "Properties in popular European destinations",
      "Accommodations seeking high-value guests",
      "Hotels wanting exposure in DACH markets",
      "Properties competing on price and value",
      "Businesses targeting comparison shoppers"
    ],
    apiCapabilities: [
      "Real-time availability and rate synchronization",
      "Booking management and modifications",
      "Property and room type configuration",
      "Guest data and booking details access",
      "Cancellation and refund handling",
      "Marketing content and photo management",
      "Performance analytics and reporting",
      "Multi-language content support"
    ],
    setupSteps: [
      "Register as a Check24 hotel partner",
      "Complete property verification and documentation",
      "Upload high-quality property photos and descriptions",
      "Configure room types, rates, and policies",
      "Set up availability calendar",
      "Connect via Channex API integration",
      "Test booking flow and data synchronization",
      "Go live and start receiving bookings"
    ],
    website: "https://www.check24.de",
    screenshots: [],
    pricing: {
      model: "Commission-based per booking",
      details: "Competitive commission rates for the German market with no upfront costs. Commission is only charged on confirmed bookings.",
      features: [
        "No setup or monthly fees",
        "Commission only on successful bookings",
        "Access to marketing campaigns and promotions",
        "Free partner dashboard and analytics",
        "Dedicated German-speaking partner support",
        "Regular payment cycles"
      ]
    },
    integrationFeatures: {
      dataSync: ["Reservations", "Rates", "Availability", "Property Data", "Guest Information"],
      realTime: true,
      webhooks: true,
      bulkOperations: true,
      customFields: false
    }
  }
,
  {
    "id": "norli",
    "name": "Norli",
    "aliases": ["Norli Stay"],
    "icon": "/images/integrations/pms-catalog-norli.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "nuzul",
    "name": "Nuzul",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "vhp--part-of-sindata",
    "name": "VHP (Sindata)",
    "aliases": [
      "VHP ( Part of Sindata)"
    ],
    "icon": "/images/integrations/pms-catalog-vhp-sindata.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "lejuezgroup-proxy-to-opera",
    "name": "Lejuezgroup (Proxy to Opera)",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "cropsly",
    "name": "Cropsly",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "stellarstay",
    "name": "Stellarstay",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "pumapro",
    "name": "Pumapro PMS",
    "aliases": [
      "Pumapro"
    ],
    "icon": "/images/integrations/pms-catalog-pumapro-pms.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "easyrev",
    "name": "Easyrev",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "baras",
    "name": "Baras",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "rabt",
    "name": "Rabt",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "tranquiloh",
    "name": "Tranquilo H",
    "aliases": [
      "Tranquiloh"
    ],
    "icon": "/images/integrations/pms-catalog-tranquilo-h.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "fortravel",
    "name": "Fortravel",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "semantic",
    "name": "Semantic",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "spylanditalia",
    "name": "Spylanditalia",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "develab",
    "name": "Develab",
    "icon": "/images/integrations/pms-catalog-develab.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "trvmglobal",
    "name": "Trvmglobal",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "tunn3lcom",
    "name": "tunn3l.com",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "etg",
    "name": "Etg",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "iroom",
    "name": "iroom",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "taskbeast",
    "name": "Taskbeast",
    "icon": "/images/integrations/pms-catalog-taskbeast.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "altezza",
    "name": "Altezza",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "viatoratech",
    "name": "Viatora Tech",
    "aliases": [
      "Viatoratech"
    ],
    "icon": "/images/integrations/pms-catalog-viatora-tech.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "rukiyation",
    "name": "Rukiyation",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "digistay",
    "name": "DigiStay",
    "aliases": [
      "Digistay"
    ],
    "icon": "/images/integrations/pms-catalog-digistay.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "fortran-house",
    "name": "Fortran House",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "art2fly",
    "name": "Art2fly",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "abouthotelier",
    "name": "Roomrack by Abouthotelier",
    "aliases": [
      "abouthotelier"
    ],
    "icon": "/images/integrations/pms-catalog-roomrack-by-abouthotelier.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "heyandes",
    "name": "HeyAndes",
    "aliases": [
      "Heyandes"
    ],
    "icon": "/images/integrations/pms-catalog-heyandes.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "zuzu",
    "name": "ZUZU Hospitality",
    "aliases": [
      "Zuzu Hospitality"
    ],
    "icon": "/images/integrations/zuzu-logo.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "cohosting",
    "name": "Cohosting",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "frontdesk-tech-ltda",
    "name": "Frontdesk Tech LTDA",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "frontdesko",
    "name": "Frontdesko",
    "aliases": ["Front Desko"],
    "icon": "/images/integrations/pms-catalog-frontdesko.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "joodlab",
    "name": "Joodlab / Joodbooking",
    "aliases": [
      "Joodlab"
    ],
    "icon": "/images/integrations/pms-catalog-joodlab-joodbooking.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "lsisoftware",
    "name": "LSI Software / Positive Hotel",
    "aliases": [
      "Lsisoftware"
    ],
    "icon": "/images/integrations/pms-catalog-lsi-software-positive-hotel.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "arealy",
    "name": "Arealy",
    "icon": "/images/integrations/pms-catalog-arealy.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "tuzgle",
    "name": "Tuzgle-IT / TuHotel",
    "aliases": [
      "Tuzgle"
    ],
    "icon": "/images/integrations/pms-catalog-tuzgle-it-tuhotel.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "amiqa",
    "name": "Amiqa",
    "icon": "/images/integrations/pms-catalog-amiqa.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "homeit",
    "name": "Homeit",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "hospify",
    "name": "Hospify",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "hemmabo",
    "name": "HemmaBo",
    "aliases": ["Hemma Bo"],
    "icon": "/images/integrations/pms-catalog-hemmabo.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "riadadmin",
    "name": "Riad Admin",
    "aliases": ["RiadAdmin", "Riad Invest"],
    "icon": "/images/integrations/pms-catalog-riadadmin.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "vidimo",
    "name": "Vidimo",
    "aliases": ["Vidimo PMS"],
    "icon": "/images/integrations/pms-catalog-vidimo.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "xcaliber",
    "name": "Xcaliber",
    "aliases": [
      "myXcaliber",
      "Xcaliber Co., Ltd."
    ],
    "icon": "/images/integrations/ibe-catalog-xcaliber.svg",
    "categories": [
      "IBE",
      "Asia"
    ]
  },
  {
    "id": "xlayertechnologies",
    "name": "Xlayertechnologies",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "mettle-tec",
    "name": "Mettle Tec",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "cico-technologies-llc",
    "name": "CICO",
    "aliases": [
      "CICO Technologies LLC"
    ],
    "icon": "/images/integrations/pms-catalog-cico.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "aron-cloud",
    "name": "Aron Cloud",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "gopaddi",
    "name": "Gopaddi",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "sentineltech",
    "name": "SentinelTech",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "digital-solusindo",
    "name": "Digital Solusindo / DSI SISTEM",
    "aliases": [
      "Digital Solusindo"
    ],
    "icon": "/images/integrations/pms-catalog-digital-solusindo-dsi-sistem.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "uno-hotelsde",
    "name": "uno-hotels.de",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "raumschmidede",
    "name": "raumschmide.de",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "visitorappco",
    "name": "Visitor",
    "aliases": [
      "visitorapp.co"
    ],
    "icon": "/images/integrations/pms-catalog-visitor.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "hostmesa",
    "name": "hostme.sa",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "sooninn",
    "name": "Sooninn",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "biloki",
    "name": "Biloki",
    "aliases": [
      "biloki"
    ],
    "icon": "/images/integrations/pms-catalog-biloki.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "atflow",
    "name": "atflow",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "lodgix",
    "name": "Lodgix",
    "aliases": [
      "lodgix"
    ],
    "icon": "/images/integrations/pms-catalog-lodgix.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "servos",
    "name": "servos",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "setapp",
    "name": "Setapp",
    "aliases": [
      "Setapp PMS",
      "setapp.az"
    ],
    "icon": "/images/integrations/pms-catalog-setapp.webp",
    "categories": [
      "PMS",
      "Europe",
      "Asia"
    ]
  },
  {
    "id": "support@imobiznetsinc",
    "name": "Imobiznets",
    "categories": [
      "PMS"
    ],
    "slug": "imobiznets"
  },
  {
    "id": "o-sócio-hoteleiro",
    "name": "O Sócio Hoteleiro",
    "categories": [
      "PMS",
      "Americas"
    ],
    "slug": "o-socio-hoteleiro"
  },
  {
    "id": "lodge-easy-srl",
    "name": "Lodge Easy SRL",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "guestbox-inc",
    "name": "GuestBox Inc.",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "taskyinn",
    "name": "Taskyinn",
    "icon": "/images/integrations/pms-catalog-taskyinn.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "muntadaacom",
    "name": "MUNTADAACOM",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "stayntouch",
    "name": "Stayntouch",
    "icon": "/images/integrations/stayntouch-logo.jpeg",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "sahab-tech",
    "name": "Sahab-Tech",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "rjourney",
    "name": "RJourney",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "hotels-task",
    "name": "Hotels Task",
    "icon": "/images/integrations/pms-catalog-hotels-task.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "turbosuite",
    "name": "Turbosuite",
    "categories": [
      "PMS",
      "RMS",
      "Europe"
    ]
  },
  {
    "id": "resarva-software-&-technology",
    "name": "Resarva Software & Technology",
    "categories": [
      "PMS",
      "Middle East"
    ],
    "slug": "resarva-software-and-technology"
  },
  {
    "id": "resboxcom",
    "name": "resbox.com",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "symple-host",
    "name": "SympleHost",
    "aliases": [
      "Symple Host"
    ],
    "icon": "/images/integrations/pms-catalog-symplehost.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "rushd",
    "name": "Rushd",
    "icon": "/images/integrations/pms-catalog-rushd.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "sedgeosio",
    "name": "sedgeos.io",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "zzzzebracom",
    "name": "ZZZzebra.com",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "kassavo",
    "name": "Kassavo",
    "icon": "/images/integrations/pms-kassavo.png",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "hotelbee",
    "name": "HotelBee",
    "icon": "/images/integrations/pms-hotelbee.webp",
    "categories": [
      "PMS",
      "Hotels",
      "Europe"
    ]
  },
  {
    "id": "mrhewbuc",
    "name": "Mr. Hewbuc",
    "icon": "/images/integrations/pms-mrhewbuc.png",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "balimmo",
    "name": "Balimmo",
    "icon": "/images/integrations/pms-balimmo.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Asia Pacific"
    ]
  },
  {
    "id": "nowistay",
    "name": "nowistay",
    "icon": "/images/integrations/pms-nowistay.png",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "checkedinn",
    "name": "CheckedInn",
    "icon": "/images/integrations/pms-checkedinn.ico",
    "categories": [
      "PMS",
      "Hotels",
      "Europe"
    ]
  },
  {
    "id": "mcontigo",
    "name": "MContigo",
    "icon": "/images/integrations/pms-mcontigo.png",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "guthuegle",
    "name": "Gut Hügle",
    "icon": "/images/integrations/pms-kassavo.png",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    id: "bedandbreakfastitaly",
    name: "Bed-and-Breakfast.it",
    description: "Italy's leading B&B booking portal connecting travellers with thousands of bed and breakfasts, guesthouses, and small accommodations across Italy. One of the most visited Italian travel platforms for independent accommodation.",
    icon: "/images/integrations/ota-bedandbreakfast-it.webp",
    categories: ["OTA", "Europe"],
    slug: "bedandbreakfastitaly",
    website: "https://www.bed-and-breakfast.it/"
  },
  {
    id: "world2meet",
    name: "World2Meet (W2M)",
    description: "One of Europe's leading travel companies and tour operators, part of the Iberostar Group. W2M connects hotels and accommodation providers with a vast network of European travellers through its B2B and B2C distribution channels, specialising in sun and beach, city breaks, and holiday packages.",
    icon: "/images/integrations/ota-world2meet.jpeg",
    categories: ["OTA", "Europe", "B2B"],
    slug: "world2meet",
    website: "https://www.w2m.travel/"
  },
  {
    "id": "uibsplatform",
    "name": "UIBS | hospitality",
    "icon": "/images/integrations/pms-uibs-hospitality.svg",
    "categories": [
      "PMS",
      "IBE",
      "Europe",
      "Global"
    ]
  },
  {
    "id": "gatein",
    "name": "GateIn",
    "icon": "/images/integrations/pms-gatein.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "transitor",
    "name": "Transitor / Comers",
    "aliases": [
      "Transitor (Comers)"
    ],
    "icon": "/images/integrations/pms-transitor.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "roamhome",
    "name": "Roamhome",
    "icon": "/images/integrations/pms-roamhome.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "hostomat",
    "name": "Hostomat",
    "icon": "/images/integrations/pms-hostomat.svg",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "mantavillas",
    "name": "Mantavillas",
    "icon": "/images/integrations/pms-mantavillas.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "hostopus",
    "name": "HOSTOPUS",
    "icon": "/images/integrations/pms-hostopus.ico",
    "categories": [
      "PMS",
      "Europe",
      "Middle East"
    ]
  },
  {
    "id": "eurocompetence",
    "name": "EURO COMPETENCE (Sforhet)",
    "icon": "/images/integrations/pms-eurocompetence.webp",
    "categories": [
      "PMS",
      "Africa",
      "Middle East"
    ]
  },
  {
    "id": "hotelnative",
    "name": "Hotel Native",
    "icon": "/images/integrations/pms-hotelnative.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "emonsite",
    "name": "E-monsite",
    "icon": "/images/integrations/pms-emonsite.webp",
    "categories": [
      "PMS",
      "IBE",
      "Europe"
    ]
  },
  {
    "id": "hotelpalais",
    "name": "Hotel Palais d'Orient",
    "icon": "/images/integrations/pms-hotelpalais.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "4roomsworldwide",
    "name": "4Rooms Worldwide",
    "icon": "/images/integrations/pms-4roomsworldwide.webp",
    "categories": [
      "PMS",
      "IBE",
      "Europe",
      "Global"
    ]
  },
  {
    "id": "alsolutions",
    "name": "AL Solutions",
    "icon": "/images/integrations/pms-alsolutionsdiarzilliluca.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "apar1ments",
    "name": "Apar1Ments Living",
    "icon": "/images/integrations/pms-apar1mentsliving.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "apartx",
    "name": "ApartX",
    "aliases": [
      "Apartx"
    ],
    "icon": "/images/integrations/pms-apartx.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "sisreservas",
    "name": "SistemInternet (Sisreservas)",
    "aliases": [
      "Sisreservas"
    ],
    "icon": "/images/integrations/pms-sisreservas.webp",
    "categories": [
      "PMS",
      "IBE",
      "Latin America"
    ]
  },
  {
    "id": "bluesquareai",
    "name": "BlueSquareAI",
    "icon": "/images/integrations/pms-bluesquareai.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "bookingfwi",
    "name": "Booking FWI",
    "icon": "/images/integrations/pms-bookingfwi.webp",
    "categories": [
      "PMS",
      "IBE",
      "Americas"
    ]
  },
  {
    "id": "hotelgest",
    "name": "HotelGest",
    "icon": "/images/integrations/pms-hotelgest.webp",
    "categories": [
      "PMS",
      "Europe",
      "Americas"
    ]
  },
  {
    "id": "cozzyid",
    "name": "Cozzy.id",
    "icon": "/images/integrations/pms-cozzyid.jpg",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "cruwzo",
    "name": "Cruwzo",
    "icon": "/images/integrations/pms-emonsite.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "deverso",
    "name": "Deverso Srl",
    "icon": "/images/integrations/pms-emonsite.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "elev8suite",
    "name": "ELEV8",
    "aliases": [
      "Elev8"
    ],
    "icon": "/images/integrations/pms-elev8.ico",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "thefinner",
    "name": "The Finner",
    "icon": "/images/integrations/pms-roamhome.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "hostiq",
    "name": "Hostiq",
    "icon": "/images/integrations/pms-hostiq.svg",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "hotelitech",
    "name": "HoteliTech",
    "aliases": [
      "Hotelitech"
    ],
    "icon": "/images/integrations/pms-hotelitech.png",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "innetltda",
    "name": "INNET LTDA",
    "icon": "/images/integrations/pms-innetltda.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "instantbb",
    "name": "INSTANT B&B",
    "icon": "/images/integrations/pms-instantbb.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "jetquid",
    "name": "Jet Quid",
    "icon": "/images/integrations/pms-jetquid.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "easyconcierge",
    "name": "Easy Concierge",
    "icon": "/images/integrations/pms-easyconcierge.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "mediatarget",
    "name": "Media Target",
    "icon": "/images/integrations/pms-emonsite.webp",
    "categories": [
      "PMS",
      "IBE",
      "Europe"
    ]
  },
  {
    "id": "msool",
    "name": "Msool",
    "icon": "/images/integrations/pms-gatein.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "mykratisi",
    "name": "MyKratisi",
    "icon": "/images/integrations/pms-mykratisi.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "novaestate",
    "name": "Nova Estate (NovaSuite)",
    "icon": "/images/integrations/pms-novaestate.ico",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "opentravelone",
    "name": "OpenTravel One",
    "icon": "/images/integrations/pms-opentravelone.png",
    "categories": [
      "PMS",
      "Global"
    ]
  },
  {
    "id": "hobostays",
    "name": "Hobo Stays",
    "icon": "/images/integrations/pms-roamhome.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "raixertech",
    "name": "Raixer Tech",
    "icon": "/images/integrations/pms-raixertechsl.png",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "resavenue",
    "name": "ResAvenue",
    "icon": "/images/integrations/pms-roamhome.webp",
    "categories": [
      "PMS",
      "IBE",
      "Asia"
    ]
  },
  {
    "id": "revbotid",
    "name": "Revbot.id",
    "icon": "/images/integrations/pms-revbotid.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "hotelier101",
    "name": "Hotelier 101",
    "icon": "/images/integrations/pms-hotelier101.png",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "scovietnam",
    "name": "SCO Vietnam",
    "icon": "/images/integrations/pms-scovietnam.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "sirromsolutions",
    "name": "Sirrom / hejGuide",
    "aliases": [
      "Sirrom Solutions"
    ],
    "icon": "/images/integrations/pms-catalog-sirrom-hejguide.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "stay-core",
    "name": "StayCore",
    "aliases": ["Stay Core", "STAYGROUP"],
    "icon": "/images/integrations/pms-catalog-stay-core.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "strabiliare",
    "name": "Strabiliare",
    "icon": "/images/integrations/pms-strabiliaresrlsunipersonale.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "suitespotproperties",
    "name": "SuiteSpot Properties",
    "icon": "/images/integrations/pms-suitespot.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "threenorthclean",
    "name": "Three North Clean",
    "icon": "/images/integrations/pms-threenorthcleaninc.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "uabiluma",
    "name": "UAB Iluma (J14A)",
    "icon": "/images/integrations/pms-uabiluma.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "ydea",
    "name": "Ydea-Tech / Y-Concierge",
    "aliases": [
      "Ydea"
    ],
    "icon": "/images/integrations/pms-ydea.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "maiahost",
    "name": "Maia Host",
    "icon": "/images/integrations/pms-maiahost.svg",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "orclaus",
    "name": "Orclaus",
    "icon": "/images/integrations/pms-raixertechsl.png",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "bedrockresidencies",
    "name": "Bedrock Residencies",
    "icon": "/images/integrations/pms-bedrockresidencies.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "ribat",
    "name": "Ribat",
    "categories": [
      "PMS",
      "Middle East & Africa"
    ]
  },
  {
    "id": "hautrip",
    "name": "Hautrip",
    "icon": "/images/integrations/pms-hautrip.png",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "vayada",
    "name": "Vayada",
    "icon": "/images/integrations/pms-vayada.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "nissiaholidays",
    "name": "Nissiaholidays",
    "icon": "/images/integrations/pms-nissiaholidays.png",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "hubnb",
    "name": "Hubnb",
    "icon": "/images/integrations/pms-hubnb.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "booksuite",
    "name": "Booksuite",
    "icon": "/images/integrations/pms-booksuite.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "plubox",
    "name": "PluBox",
    "icon": "/images/integrations/pms-plubox.svg",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "ecommerceloka",
    "name": "Ecommerceloka",
    "icon": "/images/integrations/pms-ecommerceloka.png",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    id: "ctoutvert",
    name: "Ctoutvert / Secureholiday",
    description: "France-based online booking and distribution platform specializing in outdoor accommodation, camping, and holiday parks. Ctoutvert operates the Secureholiday Platform, providing campsite and holiday park operators with online reservation management, channel distribution, and CRM tools across Europe.",
    icon: "/images/integrations/ota-ctoutvert.webp",
    categories: ["OTA", "Europe", "Outdoor"],
    slug: "ctoutvert",
    website: "https://www.ctoutvert.com/fr"
  },
  {
    id: "resonline",
    name: "Resonline",
    description: "Australia-based channel manager and online distribution platform providing hotels, motels, and accommodation providers with a total solution to expand their online reach globally. Resonline enables properties to manage rooms and rates across multiple booking channels with ease.",
    icon: "/images/integrations/ota-resonline.webp",
    categories: ["OTA", "Asia Pacific"],
    slug: "resonline",
    website: "https://www.resonline.com"
  },
  {
    "id": "oomsi",
    "name": "Oomsi",
    "icon": "/images/integrations/pms-oomsi.svg",
    "categories": [
      "PMS",
      "Vacation Rental",
      "North America"
    ]
  },
  {
    "id": "navthan",
    "name": "Navthan",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "luppa",
    "name": "Luppa",
    "icon": "/images/integrations/pms-luppa.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "azurecorporate",
    "name": "Azure Corporate LLC",
    "icon": "/images/integrations/pms-azurecorporate.webp",
    "categories": [
      "PMS",
      "Vacation Rental",
      "North America"
    ]
  },
  {
    "id": "desata",
    "name": "Desata / HostAI",
    "aliases": [
      "Desata"
    ],
    "icon": "/images/integrations/pms-catalog-desata-hostai.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "varaamokki",
    "name": "Varaamokki",
    "icon": "/images/integrations/pms-varaamokki.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "stellartourism",
    "name": "Xentra",
    "aliases": [
      "Stellar Tourism Innovations"
    ],
    "icon": "/images/integrations/pms-catalog-xentra.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "norrkallan",
    "name": "Norrkällan",
    "icon": "/images/integrations/pms-norrkallan.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "terrahospedagem",
    "name": "Terra Hospedagem",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "macpms",
    "name": "MAC PMS",
    "icon": "/images/integrations/pms-macpms.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "home2share",
    "name": "Home2share",
    "icon": "/images/integrations/pms-home2share.svg",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "rentdari",
    "name": "Rentdari",
    "icon": "/images/integrations/pms-rentdari.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "zerotoone",
    "name": "ZeroToOne",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "haxa",
    "name": "Haxa",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "roamkaro",
    "name": "Roamkaro",
    "icon": "/images/integrations/pms-roamkaro.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "roomnix",
    "name": "Roomnix",
    "icon": "/images/integrations/pms-roomnix.png",
    "categories": [
      "PMS",
      "Europe",
      "Middle East"
    ]
  },
  {
    "id": "yallahost",
    "name": "Yallahost",
    "icon": "/images/integrations/pms-yallahost.webp",
    "categories": [
      "PMS",
      "Middle East",
      "Africa"
    ]
  },
  {
    "id": "aloxame",
    "name": "Alóxame",
    "aliases": [
      "Aloxame",
      "DIXOME",
      "Díxome"
    ],
    "icon": "/images/integrations/pms-catalog-aloxame.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "innexo",
    "name": "innexo",
    "icon": "/images/integrations/pms-innexo.webp",
    "categories": [
      "PMS",
      "North America"
    ]
  },
  {
    "id": "simplyresa",
    "name": "Simply-resa",
    "icon": "/images/integrations/pms-simplyresa.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "zyzsolution",
    "name": "zyz solution",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "naverpms",
    "name": "Naver PMS",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "checkeasy",
    "name": "Check Easy",
    "icon": "/images/integrations/pms-checkeasy.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "genthd",
    "name": "genthd",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "mystay",
    "name": "mystay",
    "icon": "/images/integrations/pms-mystay.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "appsclicks",
    "name": "Appsclicks",
    "icon": "/images/integrations/pms-appsclicks.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "comfortly",
    "name": "Comfortly",
    "icon": "/images/integrations/pms-comfortly.png",
    "categories": [
      "PMS",
      "North America"
    ]
  },
  {
    "id": "hisamichiono",
    "name": "Hisamichi Ono",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "uttkarsh",
    "name": "UTTKARSH",
    "categories": [
      "PMS",
      "North America"
    ]
  },
  {
    "id": "hostport",
    "name": "Host Port",
    "icon": "/images/integrations/pms-hostport.svg",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "epia",
    "name": "EPIA",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "flexglobal",
    "name": "Flex",
    "icon": "/images/integrations/pms-flexglobal.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "kolmex",
    "name": "Kolmex",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "opesuites",
    "name": "OpeSuites",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "hostspilot",
    "name": "Hosts Pilot",
    "icon": "/images/integrations/pms-hostspilot.png",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "stayarc",
    "name": "Stayarc",
    "icon": "/images/integrations/pms-stayarc-fav.png",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "kan2go",
    "name": "Kan2Go",
    "icon": "/images/integrations/pms-kan2go.svg",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "kanha",
    "name": "Kanha",
    "aliases": [
      "Kanha LLC",
      "Garg Reservations"
    ],
    "icon": "/images/integrations/pms-catalog-kanha.svg",
    "categories": [
      "PMS",
      "North America"
    ]
  },
  {
    "id": "tenerifebsl",
    "name": "Tenerife Belgique SL",
    "icon": "/images/integrations/pms-tenerifebsl.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "morphicai",
    "name": "Morphicai",
    "icon": "/images/integrations/pms-morphicai.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "adivor",
    "name": "Adivor",
    "icon": "/images/integrations/pms-adivor.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "insistmx",
    "name": "insist",
    "icon": "/images/integrations/pms-insistmx.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "outhands",
    "name": "Outhands",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    id: "localota",
    name: "LocalOTA",
    description: "LocalOTA is an online travel agency connecting travellers with unique local accommodations, experiences, and destinations, helping property owners reach guests seeking authentic local stays.",
    icon: "/images/integrations/ota-localota.webp",
    categories: ["OTA", "North America"],
    slug: "localota",
    website: "https://www.localota.com"
  },
  {
    id: "kliknbook",
    name: "KliknBook",
    description: "KliknBook is a B2B online travel agency offering travel agencies exclusive access to hotel inventory across key Asian markets including Singapore, Kuala Lumpur, and Bangkok. Focused on speed, accuracy, and efficiency in hotel booking.",
    icon: "/images/integrations/ota-kliknbook.webp",
    categories: ["OTA", "B2B", "Asia"],
    slug: "kliknbook",
    website: "https://www.kliknbook.com",
    longDescription: "KliknBook is a B2B online booking platform that provides travel agencies with exclusive access to competitive hotel rates across Asia's most in-demand markets. With a focus on Singapore, Kuala Lumpur, Bangkok, and other high-demand Asian cities, KliknBook delivers a fast, accurate, and efficient booking experience. The platform is backed by state-of-the-art booking technology and dedicated customer care, making it an ideal channel for properties looking to reach the B2B travel agency market across Asia.",
    features: [
      "Exclusive B2B access for travel agencies",
      "Focus on high-demand Asian city markets",
      "Fast and accurate real-time booking",
      "Competitive preferred rates and channel manager support",
      "Dedicated customer care",
      "Online registration and agency management",
      "Multi-language support"
    ],
    useCases: [
      "Hotels targeting B2B travel agency distribution in Asia",
      "Properties in Singapore, Kuala Lumpur, Bangkok, and other Asian cities",
      "Accommodations seeking preferred rate distribution",
      "Hotels looking to expand into the Asian B2B market"
    ]
  },
  {
    id: "webbeds",
    name: "WebBeds",
    description: "WebBeds is a global B2B marketplace for the travel trade, connecting 500,000+ hotels with over 50,000 online and offline travel buyers across 50+ countries. One of the world's largest B2B hotel distribution platforms with $3.2B+ TTV.",
    icon: "/images/integrations/ota-webbeds.svg",
    categories: ["OTA", "B2B", "Global"],
    slug: "webbeds",
    website: "https://www.webbeds.com",
    longDescription: "WebBeds is one of the world's largest B2B hotel distribution marketplaces, operated by Web Travel Group. It connects global and regional hotel chains, independent hotels, apartments, resorts, and ground travel services with a network of over 50,000 travel buyers — including online travel agencies, retail travel agents, corporate travel managers, tour operators, wholesalers, and airlines. With a team of 1,900+ people in 120+ cities across 50+ countries speaking 50+ languages, WebBeds provides hotels with powerful distribution solutions, enhanced analytics, and inventory optimisation tools to maximise revenue and reach.",
    features: [
      "Access to 50,000+ global B2B travel buyers",
      "500,000+ hotel marketplace with global reach",
      "Robust API connectivity for seamless integration",
      "Trade-only online booking sites",
      "Enhanced analytics and inventory optimisation",
      "1,900+ staff across 120+ cities in 50+ countries",
      "Support for hotels, apartments, resorts, and ground services",
      "Multi-language support (50+ languages)"
    ],
    useCases: [
      "Hotels seeking global B2B distribution to travel agencies and tour operators",
      "Properties targeting corporate travel managers and wholesalers",
      "Hotel chains wanting API connectivity to a large B2B buyer network",
      "Accommodations looking to optimise inventory across global B2B channels",
      "Properties in all major global markets seeking trade distribution"
    ]
  },
  {
    id: "nuitee",
    name: "Nuitee",
    description: "Nuitee is an AI-driven B2B hotel distribution and API platform, providing developers and travel businesses with modular APIs for hotel search, rates, booking, and branded site deployment. Poised to disrupt the $75B B2B hotel market.",
    icon: "/images/integrations/ota-nuitee.svg",
    categories: ["OTA", "B2B", "Global"],
    slug: "nuitee",
    website: "https://nuitee.com",
    longDescription: "Nuitee is an AI-powered B2B hotel distribution platform designed for developers, travel businesses, and hoteliers. It offers modular APIs and agentic workflows that power hotel search, pricing, booking, and distribution at scale. With OpenAPI specs, SDKs, and a sandbox environment, Nuitee enables startups and enterprises to build and deploy travel products rapidly. For hoteliers, Nuitee provides tools to manage distribution, bookings, payments, and content optimisation through a proprietary AI mapping engine that standardises hotel identity, rooms, and media across providers. Backed by leading venture capital and described as poised to disrupt the $75B B2B hotel market.",
    features: [
      "AI-driven APIs for hotel search, rates, and booking",
      "Agentic workflows for automated travel distribution",
      "OpenAPI specs, SDKs, and developer sandbox",
      "Proprietary AI mapping and content enhancement engine",
      "Modular architecture for startups and enterprises",
      "Branded site deployment in a single sprint",
      "Distribution, booking, and payment management for hoteliers",
      "Clean hotel data standardisation across all channels"
    ],
    useCases: [
      "Travel tech companies building hotel booking products via API",
      "Hotels seeking AI-powered distribution and content optimisation",
      "Enterprises needing scalable B2B hotel connectivity",
      "Developers wanting fast hotel API integration with sandbox testing",
      "Businesses looking to standardise hotel data across multiple channels"
    ]
  },
  {
    id: "yatra",
    name: "Yatra",
    description: "Yatra is one of India's leading online travel companies, offering real-time bookings for 103,000+ hotels in India and 1.5M+ hotels worldwide. A top corporate travel services provider with 700+ corporate customers and multiple national tourism awards.",
    icon: "/images/integrations/ota-yatra.svg",
    categories: ["OTA", "Asia", "Global"],
    slug: "yatra",
    website: "https://www.yatra.com",
    longDescription: "Yatra (Yatra Online Limited) is one of India's leading online travel companies and the country's top corporate travel services provider. Founded in August 2006 and headquartered in Gurugram, India, Yatra provides real-time bookings for over 103,000 hotels in India and more than 1,500,000 hotels worldwide. The platform covers domestic and international air travel, hotel bookings, holiday packages, buses, trains, in-city activities, cabs, homestays, and cruises. With 700+ corporate customers and recognition as the Most Trusted E-Commerce Travel Brand in India (Economic Times Brand Equity Survey), Yatra is an essential distribution channel for hotels targeting the Indian market and corporate travel segment.",
    features: [
      "Real-time bookings for 103,000+ hotels in India",
      "1,500,000+ hotel inventory worldwide",
      "India's leading corporate travel services platform",
      "700+ corporate customers",
      "Domestic and international travel coverage",
      "Multi-product platform: flights, hotels, holidays, buses, trains",
      "B2B portal for travel agents",
      "Multiple national tourism award winner"
    ],
    useCases: [
      "Hotels targeting the Indian domestic travel market",
      "Properties seeking corporate travel distribution in India",
      "International hotels wanting access to Indian outbound travelers",
      "Accommodations looking to reach India's growing online travel segment",
      "Hotels targeting B2B travel agents in India"
    ]
  },
  {
    "id": "minedata",
    "name": "MineData (Hostera)",
    "icon": "/images/integrations/pms-minedata.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "arpon",
    "name": "Arpón Enterprise",
    "aliases": [
      "Arpón Enterprise"
    ],
    "icon": "/images/integrations/pms-arpon.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "pmspilot",
    "name": "PMSPilot",
    "icon": "/images/integrations/pms-pmspilot.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "pmsconciergerie",
    "name": "PMS Conciergerie",
    "aliases": [
      "Corbineau Digital"
    ],
    "icon": "/images/integrations/pms-catalog-pmsconciergerie.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "lodgingos",
    "name": "LodgingOs",
    "icon": "/images/integrations/pms-lodgingos.svg",
    "categories": [
      "PMS",
      "North America"
    ]
  },
  {
    "id": "onepms",
    "name": "OnePMS",
    "icon": "/images/integrations/pms-onepms.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "hostpilot",
    "name": "HostPilot",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    // Logo is their own mark, lifted verbatim from the inline <svg> in their
    // site header — same path data and same #166534 green, with only the 36px
    // width/height dropped so it scales into the slot. OutReserve publishes no
    // logo file: their favicon.svg wraps the same mark in an opaque white
    // 1000x1000 rect, and the only lockup with the wordmark is the one baked
    // into their Open Graph banner, which is the white-on-dark variant and
    // would have vanished on our tiles. Mark alone is fine here — the channel
    // card prints the name beside the logo anyway.
    //
    // North America is carried by their own copy, not inferred: they describe
    // themselves as a North American platform, browse by US state across all
    // fifty, and offer the RV rental side in Canada.
    id: "outreserve",
    slug: "outreserve",
    name: "OutReserve",
    description: "Outdoor booking platform for the United States, covering campgrounds, RV parks, cabins, yurts and glamping sites alongside peer-to-peer RV rentals. Guests search by national park, city or state across all fifty states and filter by site type and RV class. Hosts either claim an existing listing or build a new one from scratch, then run reservations, distribution, payments and analytics from a host dashboard, with availability syncing in real time. Free to list, with no card required to start, and more than 6,000 properties on the platform by their own count.",
    icon: "/images/integrations/ota-outreserve.svg",
    categories: ["Outdoor", "Vacation Rentals", "OTA", "North America"],
    website: "https://outreserve.com"
  },
  {
    "id": "santara-ai",
    "name": "Santara AI",
    "icon": "/images/integrations/pms-santara-ai.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Asia"
    ]
  },
  {
    // Logo is their own /assets/images/header/ascendtravel-logo.svg, byte for
    // byte as they serve it — a coloured wordmark that needs no light/dark
    // variant. 17 KB, in line with the other wordmark SVGs in this directory.
    //
    // Asia is carried by the data, not inferred: Ascend Travel Co., Ltd. lists
    // a Bangkok head office at True Digital Park and publishes Thai tourism
    // authority licence 11/08384.
    //
    // The two-million and fifty-thousand figures come from their own Thai meta
    // description and are attributed as such. Their "Thailand's leading budget
    // accommodation platform" line is left out: budget focus is factual and in
    // the page title, "leading" is a claim nothing supports.
    id: "ascendtravel",
    slug: "ascendtravel",
    name: "Ascend Travel",
    description: "Thai booking platform aimed at the budget end of the market, listing more than two million properties worldwide and over fifty thousand in Thailand by its own count. Sells to leisure travellers and to companies from the same inventory: the corporate side sets spend limits per employee grade, routes bookings through automatic approval, and issues tax invoices to Thai requirements. Search filters run to the practical rather than the aspirational — breakfast included, EV charging. Beyond rooms it books co-working space and runs a full MICE arm covering seminars, team building, incentive and group tours, staff and private events, CSR activities, private jet charter, car rental and ticketing and visa services. Operated by Ascend Travel Co., Ltd. of Bangkok under Thai tourism authority licence 11/08384, trading since 2016.",
    icon: "/images/integrations/ota-ascendtravel.svg",
    categories: ["OTA", "Asia"],
    website: "https://hotel.ascendtravel.com"
  },
  {
    // The five entries below are Szallas Group sister brands, added together
    // with the existing Szallas entry. Three of them (Travelminit, Noclegi,
    // Hotely) serve their header logo from the same /wsngo/ path szallas.hu
    // uses, and RevNGo serves its logo and OG image straight off szalas.hu,
    // which corroborates the grouping independently of anyone telling us.
    //
    // Note on ownership: travelminit.ro's own cookie notice says it is part of
    // the Wirtualna Polska holding, so Szallas Group itself appears to sit
    // under WP rather than being the top of the tree. Described here as
    // Szallas Group brands, which is what the shared platform evidences.
    id: "travelminit",
    slug: "travelminit",
    name: "Travelminit",
    description: "Romanian accommodation channel in the Szallas Group, listing hotels, guesthouses, apartments and wellness packages across Romania. Runs the group's book-here-pay-at-the-property model, so the guest reserves online and settles with the hotel on arrival, and offers members up to 25% off through a VIP account.",
    icon: "/images/integrations/ota-travelminit.webp",
    categories: ["Regional", "Europe", "OTA"],
    website: "https://travelminit.ro"
  },
  {
    id: "noclegi",
    slug: "noclegi",
    name: "Noclegi.pl",
    description: "Polish accommodation channel in the Szallas Group, trading as Noclegi.pl by Nocowanie.pl. Covers hotels, apartments, private rooms and wellness packages, listing roughly 86,900 offers across 175 countries with more than 3.2 million guest reviews by its own count. Guests book online and pay the property on arrival.",
    icon: "/images/integrations/ota-noclegi.svg",
    categories: ["Regional", "Europe", "OTA"],
    website: "https://noclegi.pl"
  },
  {
    id: "nocowanie",
    slug: "nocowanie",
    name: "Nocowanie.pl",
    description: "Polish accommodation channel in the Szallas Group and the parent brand behind Noclegi.pl, listing around 100,000 properties in Poland and abroad. Sells Polish domestic stays alongside the outbound destinations Polish travellers book most — Croatia, Hungary, Czechia, Slovakia and Romania.",
    icon: "/images/integrations/ota-nocowanie.webp",
    categories: ["Regional", "Europe", "OTA"],
    website: "https://www.nocowanie.pl"
  },
  {
    id: "hotely",
    slug: "hotely",
    name: "Hotely.cz",
    description: "Czech accommodation channel in the Szallas Group, covering hotels, pensions, apartments and wellness stay packages. Runs the same book-here-pay-at-the-hotel model as its sister brands, with channel-specific discounts applied at booking.",
    icon: "/images/integrations/ota-hotely.svg",
    categories: ["Regional", "Europe", "OTA"],
    website: "https://www.hotely.cz"
  },
  {
    id: "revngo",
    slug: "revngo",
    name: "RevNGo.com",
    description: "The Szallas Group's cross-border brand, pooling the inventory its national sites sell separately and putting it in front of travellers moving between Central and Eastern European markets. Sells in eight languages — English, Czech, Hungarian, Romanian, Slovak, German, Polish and Croatian — and prices in seven currencies including EUR, HUF, PLN, RON, CZK, GBP and USD. Same book-here-pay-at-the-hotel model, with rates shown inclusive of taxes and fees.",
    icon: "/images/integrations/ota-revngo.svg",
    categories: ["Regional", "Europe", "OTA"],
    website: "https://revngo.com"
  },
  {
    // Tagged OTA, so this one has a detail page. Everything here is from
    // hoteltrader.com (home, /hotels, /about-us, /our-difference); none of
    // their traction figures are carried. Channex lists it as channel code HDR.
    //
    // Logo is the dark wordmark their own header serves as the "black-logo"
    // (Group.svg), committed byte for byte. Their newer white-logo-ht.svg is
    // near-white (#EEF3F8) and would vanish on our tiles.
    id: "hoteltrader",
    slug: "hoteltrader",
    name: "Hotel Trader",
    description: "B2B hotel distribution exchange connecting hotels directly with travel buyers through one connection and one agreement. Hotels choose which buyers sell their rooms, manage community and exclusive rates in one place, and see how each buyer performs, with payments processed and reconciled on the platform.",
    longDescription: "Hotel Trader runs The Exchange, a marketplace that connects hotels with travel buyers directly, without a wholesaler sitting between them. It positions itself as neither a channel manager nor a wholesaler: rates and availability come from the hotel's own systems, and the hotel decides which travel buyers get access to its inventory. One agreement covers distribution, payments, rate setup and support. Hotels can offer community rates open to the network alongside exclusive rates for chosen partners, see booking and pricing behaviour for each buyer, and use the platform's rate-governance tools to catch leaks and undercutting. Hotel Trader says a hotel can be onboarded in under eight minutes, and it works with independents, hotel groups and global chains.",
    icon: "/images/integrations/ota-hoteltrader.svg",
    categories: ["B2B", "Global", "Distribution", "OTA"],
    features: [
      "Direct connections to travel buyers, with no wholesaler in between",
      "One agreement for distribution, payments, rate setup and support",
      "Community and exclusive rates managed in one place",
      "Hotel chooses which travel buyers sell its rooms",
      "Per-buyer visibility into bookings and price sensitivity",
      "Rate governance and leak detection",
      "Automated payment processing and reconciliation",
      "Onboarding in under eight minutes, by Hotel Trader's account"
    ],
    useCases: [
      "Hotels adding B2B demand without signing individual wholesaler contracts",
      "Properties that want control over which resellers carry their rates",
      "Hotel groups and chains protecting rate parity in B2B channels",
      "Independent hotels reaching travel buyers worldwide"
    ],
    website: "https://www.hoteltrader.com/"
  },
  {
    // Everything here is from tboholidays.com and tbo.com, the parent brand's
    // site; both carry the same "159,000 buyers / 1 million+ hotels / 100+
    // countries" line, which is attributed to them rather than stated as fact.
    // Channex lists it as channel code TBO (TBO India is a separate code, TIN).
    //
    // Named "TBO Holidays" to match the site linked and the Channex channel
    // list, so the logo is the tboholidays.com wordmark rather than the tbo.com
    // one. They only publish it as a 247x48 PNG; converted losslessly to WebP.
    id: "tboholidays",
    slug: "tboholidays",
    name: "TBO Holidays",
    description: "B2B travel distribution platform from TBO, selling hotel inventory to travel agencies, independent travel advisors, tour operators, travel management companies and online travel companies. By its own count it connects over 159,000 travel buyers across more than 100 countries, and it settles transactions in local currencies for both buyers and suppliers.",
    icon: "/images/integrations/ota-tboholidays.webp",
    categories: ["B2B", "Global", "Distribution", "OTA"],
    features: [
      "Hotel inventory sold to retail and API travel buyers",
      "Real-time inventory and booking management for suppliers",
      "Transactions in local currencies for buyers and suppliers",
      "Promotions marketed to travel agents through the TBO+ programme",
      "Agent portal in 16 languages"
    ],
    website: "https://www.tboholidays.com/"
  },
  {
    // From hotelspecials.nl (home + /about/over-hotelspecials). Operated by
    // Hotel Booker B.V., which the footer says is part of BookerZzz, trading
    // since 2002. The 6,500-offers figure is theirs and attributed as such;
    // their customer-count claim is left out. Channex channel code HOS.
    //
    // Logo is the "default" symbol from their header sprite (logo.svg#default),
    // lifted out into a standalone SVG with the paths untouched. The sprite's
    // other symbol, #dark, is the white-text version for dark backgrounds.
    id: "hotelspecials",
    slug: "hotelspecials",
    name: "HotelSpecials",
    description: "Dutch hotel-deals site selling stays packaged with extras such as dinner, wellness, late check-out and 3-for-2 nights, with more than 6,500 offers by its own count. Covers hotels in the Netherlands, Belgium, Germany and further across Europe, and runs sister sites in Belgium, Germany, Austria, Denmark and France. Operated by Hotel Booker B.V., part of BookerZzz.",
    icon: "/images/integrations/ota-hotelspecials.svg",
    categories: ["Regional", "Europe", "OTA"],
    website: "https://www.hotelspecials.nl/"
  },
  {
    // From glampinghub.com (home + /who-we-are). Listing counts are from the
    // homepage's destination totals on 2026-09-30 and attributed as theirs.
    // Channex channel code GHB.
    //
    // Logo is the inline SVG from their header (svg.brand-img). It paints with
    // CSS variables from their stylesheet, so those were resolved to the values
    // their page computes (#0eb56a, #242727, #00665f, #6bbe45, #00908c); the
    // paths are untouched.
    id: "glampinghub",
    slug: "glampinghub",
    name: "Glamping Hub",
    description: "Booking platform for glamping and unique stays in nature — cabins, safari tents, domes, yurts, treehouses and tiny homes. Launched in 2013 with headquarters in Denver and Seville, it lists roughly 18,600 accommodations across six continents by its own homepage count, most of them in North America, and prices in USD, EUR, GBP, CAD, AUD and NZD.",
    icon: "/images/integrations/ota-glampinghub.svg",
    categories: ["Outdoor", "Vacation Rentals", "Global", "OTA"],
    website: "https://glampinghub.com/"
  },
  {
    // From heytripgo.com. Its supply figures are attributed as theirs.
    // Channex channel code HTG ("Heytrip"); styled "HeyTrip" by the vendor.
    //
    // Logo is the monkey mark only, cropped from their header PNG (256x60,
    // served as a data URI) to its ink bounds and padded square; pixels are
    // untouched. The wordmark beside it is white and would vanish on our
    // tiles, and they publish no dark version.
    id: "heytrip",
    slug: "heytrip",
    name: "HeyTrip",
    description: "Hong Kong-based B2B travel distribution platform, established in 2007, selling hotel, flight and car inventory to travel agencies, wholesalers and travel management companies through a booking portal and an API. By its own count it offers more than a million hotels, around 78,000 of them contracted directly, with supply across Greater China, Asia-Pacific, Europe, North America and the Middle East.",
    icon: "/images/integrations/ota-heytrip.webp",
    categories: ["B2B", "Asia", "Distribution", "OTA"],
    website: "https://www.heytripgo.com/"
  },
  {
    // From 7-beds.com (home page, incl. its B2B and FAQ sections). 7beds SH.P.K,
    // Tirana. It sells to travel companies only, not to travellers. Hotel and
    // partner counts are attributed as theirs. No Channex channel code was
    // published in the docs when this was added.
    //
    // Logo is the 1024x1024 brand tile supplied by the partner (white wordmark
    // on navy), cropped to a 960x600 landscape so the wordmark is readable in
    // our tiles; pixels are untouched.
    id: "7beds",
    slug: "7beds",
    name: "7beds",
    aliases: ["7-beds", "7 beds", "7beds Hotel Collection"],
    description: "Albanian B2B accommodation provider and destination management company based in Tirana. It contracts hotels directly and supplies them to tour operators, wholesalers, OTAs and travel agencies through one contract, by booking-engine connection or partner portal. By its own count it offers more than 150 hotels, from the Ionian Riviera to Tirana, Berat and Gjirokastër.",
    icon: "/images/integrations/ota-7beds.webp",
    categories: ["Regional", "Europe", "B2B", "OTA"],
    website: "https://7-beds.com/"
  },
  {
    // From tripaffiliates.com (home, About Us, Hotel Switch). Trip Affiliates
    // Network (TA Network), established 2014, headquartered in Singapore,
    // operating in 12+ countries. Channex adapter code "TripAffiliates"
    // (docs.channex.io/channel-api-examples/trip-affiliates): hotel_code
    // connection, bookings pushed to Channex. Their partner and inventory
    // counts (200,000 hotels etc.) are attributed rather than carried.
    //
    // Logo is the cube mark alone, cropped losslessly to its ink box from
    // their header logo.png (666x209); the two-line wordmark beside it is too
    // small to read in a tile.
    id: "tripaffiliates",
    slug: "tripaffiliates",
    name: "Trip Affiliates",
    aliases: ["Trip Affiliates Network", "TA Network", "TripAffiliates", "TAN"],
    description: "Singapore-based B2B travel distribution network, established in 2014, connecting hotels with travel agents, wholesalers and DMCs. Its Hotel Switch lets a hotel reach the network's buyers through one connection, moving static agent and corporate channels online. Active across Asia-Pacific, including Singapore, China, Japan and Southeast Asia.",
    icon: "/images/integrations/ota-tripaffiliates.webp",
    categories: ["B2B", "Asia", "Distribution", "OTA"],
    website: "https://www.tripaffiliates.com/"
  },
  {
    // From switzerlandtravelcentre.com (home, About us, Travel trade, Tourism
    // industry suppliers) and the swisshotels.com imprint, which names
    // Switzerland Travel Centre AG, Zurich, as the operator of that site.
    // Hotel count is attributed as theirs. Channex adapter and channel code
    // STC (docs: channel-api-examples/switzerland-travel-centre).
    //
    // Logo is the Swiss-cross mark cropped from their stc_logo.png (2523x619);
    // the two-line wordmark beside it is too small to read in a tile.
    id: "switzerland-travel-centre",
    slug: "switzerland-travel-centre",
    name: "Switzerland Travel Centre",
    aliases: ["STC", "Switzerland Travel Center", "SwissHotels.com"],
    description: "Zurich-based tour operator specialising in holidays in Switzerland, owned by HotellerieSuisse, Switzerland Tourism, SBB and several regional railways. It sells hotels, rail passes, train journeys and tours to individual travellers, tour operators and travel agencies, and runs the hotel booking site SwissHotels.com. By its own count it offers more than 2,000 hotels and other places to stay across Switzerland.",
    icon: "/images/integrations/ota-switzerland-travel-centre.webp",
    categories: ["Regional", "Europe", "OTA"],
    website: "https://switzerlandtravelcentre.com/en"
  },
  {
    // From kizan.com.sa (home page; the site has no separate About page). The
    // Jeddah address and the TBO joint venture are from its footer, which
    // links tbo.com. Its testimonials are generic and are not carried.
    // Channex channel code KZT ("Kizan Tourism").
    //
    // Logo is their header PNG (192x60, served as a data URI in their JS
    // bundle), committed byte for byte: dark wordmark on transparent, so it
    // reads on our tiles, and they publish no larger version.
    id: "kizan",
    slug: "kizan",
    name: "Kizan Tourism",
    description: "Saudi Arabian tourism platform based in Jeddah, selling hotels, apartments and villas alongside tours and airport transfers across the Kingdom's destinations, to both travel trade and direct guests. Presents itself as a joint venture with TBO, and serves customers in Arabic and English.",
    icon: "/images/integrations/ota-kizan.png",
    categories: ["Regional", "Middle East", "B2B", "OTA"],
    website: "https://www.kizan.com.sa/"
  },
  {
    // From feratel.at (/our-company, /our-solutions/destination-management-
    // system). feratel.com, the site linked, is their consumer webcam and
    // booking portal; the channel itself is Deskline, so that is what the
    // description covers. Their customer-count claim is left out; the
    // partner-portal and PMS-interface figures are attributed as theirs.
    // Channex channel code FER ("Feratel Deskline"), hence the aliases.
    // Styled "feratel" in lower case by the vendor throughout.
    //
    // Logo is the inline header SVG from feratel.com. Paths and fills are
    // untouched; only the Astro class/data attributes were dropped and xmlns
    // added. The tagline paths carry no fill and render black, as on their
    // site.
    id: "feratel",
    slug: "feratel",
    name: "feratel",
    aliases: ["Feratel Deskline", "Deskline"],
    description: "Destination management system from feratel media technologies AG of Innsbruck, Austria, used by tourism organisations to run the accommodation, experiences and packages of a whole region. Its Deskline database powers the one-stop booking shops on destination websites and the reservation centres behind them, and by feratel's own count it passes that inventory on to more than 30 partner booking portals. Also behind the feratel.com webcam portal, with offices in eight European countries.",
    icon: "/images/integrations/ota-feratel.svg",
    categories: ["Regional", "Europe", "Distribution", "OTA"],
    website: "https://www.feratel.com/en"
  },
  {
    // From crewdogs.com (home page, /blog/about, /help/howitworks). Founded
    // in 2020 by US military veterans; the 15% average military discount,
    // the 2% host fee and the ID.me verification are all from their own
    // pages. The home page's running savings and charity totals are left
    // out. Channex channel code DOG ("Crewdogs").
    //
    // Logo is their header SVG (cdn.crewdogsconnect.com/assets/
    // Crewdogs_withDog1.svg), committed byte for byte: blue wordmark with
    // the dog mark, which reads on our light tiles.
    id: "crewdogs",
    slug: "crewdogs",
    name: "Crewdogs",
    description: "Veteran-founded US booking platform for the military community, listing vacation rentals, rooms and longer stays for service members, veterans and military families. Every user is verified through ID.me, listings carry a military discount Crewdogs puts at 15% on average, and hosts pay a 2% fee per booking. Supports government travel with per diem pricing and itemised PCS/TDY receipts, and supports veteran causes.",
    icon: "/images/integrations/ota-crewdogs.svg",
    categories: ["Vacation Rentals", "North America", "OTA"],
    website: "https://www.crewdogs.com/"
  },
  {
    // From hosts.hopper.com, Hopper's sign-up page for vacation-rental hosts
    // (a client-rendered SPA, read in the browser). The 120M+ installs, the
    // $1M damage guarantee and the 4,000 property managers are attributed
    // as theirs. Separate from the Hopper record above: that is the hotel
    // channel (HOP), this is the homes channel, Channex code HPH
    // ("HopperHomes"), which trades in USD only.
    //
    // Logo is the hopper wordmark from the Hopper Homes header. The path is
    // copied from their JS bundle; the outer Sketch groups (whose transforms
    // cancel out) were dropped, and the coral the page applies through CSS,
    // rgb(250, 104, 102), is set as the fill. "HOMES" beside it on their
    // header is plain text, not part of the logo.
    id: "hopper-homes",
    slug: "hopper-homes",
    name: "Hopper Homes",
    aliases: ["HopperHomes"],
    description: "Vacation rental marketplace inside the Hopper travel app, which Hopper describes as the leading travel app for Millennial and Gen Z travellers in North America, with more than 120 million installs. Lists homes from property managers alongside Hopper's flights and hotels, with a $1M damage guarantee per booking. Rates are sent in US dollars.",
    icon: "/images/integrations/ota-hopper-homes.svg",
    categories: ["Vacation Rentals", "North America", "OTA"],
    website: "https://hosts.hopper.com/"
  },
  {
    // From bookd.direct/llms.txt and partners.bookd.direct (home page FAQ
    // and /llms.txt). The partner FAQ names the Channex channel code BDK
    // ("Bookd (channel code BDK) can be switched on in Channex itself");
    // BDK is not yet in the docs.channex.io channel-codes list, and BKD
    // there is BookDirect, a different channel. Operated by Caius Data LLC,
    // Sheridan, Wyoming. The partner-hotel results (Trip.com, Stay22) that
    // Bookd shows when it has no property of its own are left out.
    //
    // Logo is the SVG Evan supplied, committed byte for byte: navy "book"
    // with a green "d" and tick, which reads on our light tiles.
    id: "bookd",
    slug: "bookd",
    name: "Bookd",
    aliases: ["Bookd.direct", "BDK"],
    description: "Direct-booking marketplace for independent hotels, B&Bs, inns, guesthouses and vacation rentals, bookable on bookd.direct and from inside AI assistants such as ChatGPT, Claude, Gemini and Grok through Bookd's MCP connector. Guests send a booking request that the property confirms, and they pay the property directly: Bookd never holds guest money, and the stay contract is between the guest and the property. No setup or monthly fees and no exclusivity; Bookd takes a 5% commission on the room price of bookings it generates.",
    icon: "/images/integrations/ota-bookd.svg",
    categories: ["Vacation Rentals", "Global", "OTA"],
    website: "https://bookd.direct/"
  },
  {
    // From mandiratravel.com (About Us, Contact Us, register-agent). Channex
    // changelog 2026-12-22; no channel code published when added. Logo is their
    // header mandira.png, trimmed.
    id: "mandira-abadi",
    slug: "mandira-abadi",
    name: "Mandira Abadi",
    aliases: ["Mandira Travel", "MandiraTravel.com", "MDA"],
    description: "B2B hotel reservation company based in Surabaya, Indonesia, and established in 2001. Travel agents book hotels for their clients in real time through its Mandira Travel portal.",
    icon: "/images/integrations/ota-mandira-abadi.webp",
    categories: ["OTA", "B2B", "Asia"],
    website: "https://www.mandiratravel.com/"
  },
  {
    // From unpaqd.com (home, About us) and host.unpaqd.com. Formerly
    // BidYourStay. Channex changelog 2026-12-16; no channel code published when
    // added. Logo from their unpaqd_logo.svg.
    id: "unpaqd",
    slug: "unpaqd",
    name: "Unpaqd",
    aliases: ["BidYourStay"],
    description: "Indian booking platform for villas, homestays and hotels, where travellers book directly with hosts. Unpaqd says it charges hosts no commission per booking.",
    icon: "/images/integrations/ota-unpaqd.webp",
    categories: ["OTA", "Asia", "Hotels", "Vacation Rentals"],
    website: "https://unpaqd.com/"
  },
  {
    // From sval.ee (About us, For hotels, and the 2026-11-24 post announcing the
    // rename from Metsa.ai, which names Channex). Channex adapter Metsa (docs:
    // channel-api-examples/metsa). Logo from their favicon.svg.
    id: "sval",
    slug: "sval",
    name: "Sval",
    aliases: ["Metsa", "Metsa.ai", "Sval Travel"],
    description: "Curated collection of independent, nature-focused hotels across Europe, formerly called Metsa. Travellers start with an activity such as hiking, cycling or skiing and find a stay that fits.",
    icon: "/images/integrations/ota-sval.webp",
    categories: ["OTA", "Europe"],
    website: "https://sval.ee/"
  },
  {
    // From nomadstudent.co (home, Terms). Nomad Student Ltd, London. Channex
    // adapter NomadStudent, code NST (docs: channel-api-examples/nomad-student).
    // Logo is their SVG favicon.
    id: "nomad-student",
    slug: "nomad-student",
    name: "Nomad Student",
    aliases: ["NomadStudents", "NomadStudent", "NST"],
    description: "Marketplace where verified students book short stays in student-only accommodation across the UK and Europe. Accommodation operators list rooms and studios that would otherwise sit empty.",
    icon: "/images/integrations/ota-nomad-student.webp",
    categories: ["OTA", "Europe", "Vacation Rentals"],
    website: "https://nomadstudent.co/"
  },
  {
    // From offer2stay.co.uk (home, About). Channex adapter Offer2Stay, code O2S
    // (docs: channel-api-examples/offer2stay). Logo is their icon-512.png.
    id: "offer2stay",
    slug: "offer2stay",
    name: "Offer2Stay",
    aliases: ["Offer 2 Stay", "Offer to Stay", "O2S"],
    description: "UK booking platform for holiday lets, serviced apartments and contractor stays. Guests can book at the listed price, make an offer, or post a request and let hosts send offers.",
    icon: "/images/integrations/ota-offer2stay.webp",
    categories: ["OTA", "Europe", "Vacation Rentals"],
    website: "https://www.offer2stay.co.uk/"
  },
  {
    // From stayinto.com (home, About, How it works, Legal notice). Channex
    // changelog 2026-09-08, code SYT. Logo is their icon.svg; the wordmark is
    // too wide for a tile.
    id: "stayinto",
    slug: "stayinto",
    name: "Stayinto",
    aliases: ["Stay Into", "SYT"],
    description: "Paris-based OTA for hotels, villas and apartments, which travellers can combine with yacht charters and local experiences. Booking and payment take place on Stayinto.",
    icon: "/images/integrations/ota-stayinto.webp",
    categories: ["OTA", "Global", "Hotels", "Vacation Rentals"],
    website: "https://stayinto.com/en"
  },
  {
    // From book.julian-alps.com (accommodations page and FAQ). Channex adapter
    // JulianAlpsBooking, code JAB (docs:
    // channel-api-examples/julian-alps-booking). Logo from their
    // Logo-JA-BOOK-ENG.svg.
    id: "julian-alps-booking",
    slug: "julian-alps-booking",
    name: "Julian Alps Booking",
    aliases: ["JA Book", "JABook", "JulianAlpsBooking", "JAB"],
    description: "Official accommodation booking platform of the Julian Alps Association in Slovenia, branded JA Book. It lists hotels, apartments, tourist farms and campsites, and travellers can combine stays in several destinations in one cart.",
    icon: "/images/integrations/ota-julian-alps-booking.webp",
    categories: ["OTA", "Europe", "Hotels", "Vacation Rentals", "Outdoor"],
    website: "https://book.julian-alps.com/en/accommodations"
  },
  {
    // From vibelobby.com (home page). Channex adapter VibeLobby, code VLB (docs:
    // channel-api-examples/vibe-lobby). Logo is their favicon.png, also used in
    // the header.
    id: "vibelobby",
    slug: "vibelobby",
    name: "VibeLobby",
    aliases: ["Vibe Lobby", "VLB"],
    description: "Hotel booking app for solo travellers and digital nomads, with hotels worldwide. Guests can join their hotel's group chat before they arrive and meet other travellers in the same city.",
    icon: "/images/integrations/ota-vibelobby.webp",
    categories: ["OTA", "Global"],
    website: "https://vibelobby.com/"
  },
  {
    // From padelbound.com (home, Contact). Channex changelog 2026-03-09, code
    // PBD. No logo: their thin, wide wordmark is hard to read in a tile.
    id: "padelbound",
    slug: "padelbound",
    name: "PadelBound",
    aliases: ["Padel Bound", "PBD"],
    description: "Belgium-based booking platform for padel holidays. It lists villas and hotels with padel courts, along with padel camps and clinics.",
    categories: ["OTA", "Global", "Hotels", "Vacation Rentals"],
    website: "https://www.padelbound.com/"
  },
  {
    "id": "keyspms",
    "name": "KeysPMS",
    "icon": "/images/integrations/pms-keyspms.svg",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "syncfaro",
    "name": "Syncfaro",
    "icon": "/images/integrations/pms-syncfaro.webp",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "estada",
    "name": "Estada",
    "icon": "/images/integrations/pms-estada.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "1day-pms",
    "name": "1day PMS",
    "icon": "/images/integrations/pms-catalog-1day-pms.webp",
    "categories": [
      "PMS",
      "Australia"
    ]
  },
  {
    "id": "accommador",
    "name": "Accommador",
    "icon": "/images/integrations/pms-catalog-accommador.webp",
    "categories": [
      "PMS",
      "Australia"
    ]
  },
  {
    "id": "aetheriaos",
    "name": "Aetheriaos",
    "icon": "/images/integrations/pms-catalog-aetheriaos.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "aicilabs",
    "name": "AIciLabs",
    "icon": "/images/integrations/pms-catalog-aicilabs.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "alojando",
    "name": "Alojando",
    "icon": "/images/integrations/pms-catalog-alojando.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "anpira",
    "name": "Anpira",
    "icon": "/images/integrations/pms-catalog-anpira.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "aperfectstay",
    "name": "aPerfectStay",
    "icon": "/images/integrations/pms-catalog-aperfectstay.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "aspixr",
    "name": "Aspixr",
    "icon": "/images/integrations/pms-catalog-aspixr.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "autonomya",
    "name": "Autonomya",
    "icon": "/images/integrations/pms-catalog-autonomya.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "baanhost",
    "name": "BaanHost",
    "aliases": [
      "Baan Host"
    ],
    "icon": "/images/integrations/pms-catalog-baanhost.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Asia"
    ]
  },
  {
    "id": "bayabotech-xenia",
    "name": "BayaboTech / Xenia",
    "icon": "/images/integrations/pms-catalog-bayabotech-xenia.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "bedlink",
    "name": "Bedlink",
    "icon": "/images/integrations/pms-catalog-bedlink.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "bedmerge",
    "name": "Bedmerge",
    "icon": "/images/integrations/pms-catalog-bedmerge.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "bergpms",
    "name": "bergPMS",
    "aliases": ["berg PMS", "Van den Berg Holding"],
    "icon": "/images/integrations/pms-catalog-bergpms.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "bindroom",
    "name": "Bindroom",
    "icon": "/images/integrations/pms-catalog-bindroom.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "blawby",
    "name": "Blawby",
    "icon": "/images/integrations/pms-catalog-blawby.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "North America"
    ]
  },
  {
    "id": "bookmatrix",
    "name": "Bookmatrix.com",
    "aliases": [
      "Bookmatrix"
    ],
    "icon": "/images/integrations/pms-catalog-bookmatrix.svg",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "casotel",
    "name": "Casotel",
    "icon": "/images/integrations/pms-catalog-casotel.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "checkinbuddy",
    "name": "CheckinBuddy",
    "icon": "/images/integrations/pms-catalog-checkinbuddy.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "checkinn",
    "name": "Checkinn",
    "icon": "/images/integrations/pms-catalog-checkinn.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "chevalier",
    "name": "Chevalier",
    "icon": "/images/integrations/pms-catalog-chevalier.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "chexta",
    "name": "Chexta",
    "icon": "/images/integrations/pms-catalog-chexta.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "chiara-software-chilloso",
    "name": "Chiara Software / Chilloso",
    "icon": "/images/integrations/pms-catalog-chiara-software-chilloso.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "cobijo",
    "name": "Cobijo",
    "icon": "/images/integrations/pms-catalog-cobijo.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "cuvanti",
    "name": "Cuvanti",
    "icon": "/images/integrations/pms-catalog-cuvanti.webp",
    "categories": [
      "PMS",
      "Vacation Rentals"
    ]
  },
  {
    "id": "deplino",
    "name": "Deplino",
    "icon": "/images/integrations/pms-catalog-deplino.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "dint",
    "name": "Dint+",
    "aliases": [
      "Dint",
      "Dint Plus",
      "Dint+ Inc"
    ],
    "icon": "/images/integrations/pms-catalog-dint.webp",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "doorling",
    "name": "Doorling",
    "icon": "/images/integrations/pms-catalog-doorling.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "doorloom",
    "name": "Doorloom",
    "icon": "/images/integrations/pms-catalog-doorloom.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "easybnb",
    "name": "Easybnb",
    "icon": "/images/integrations/pms-catalog-easybnb.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "easyrural",
    "name": "Easyrural",
    "icon": "/images/integrations/pms-catalog-easyrural.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "easyvermieten",
    "name": "easyVermieten",
    "aliases": [
      "easy Vermieten",
      "NOVA Partners",
      "NOVA Succession"
    ],
    "icon": "/images/integrations/pms-catalog-easyvermieten.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "escale",
    "name": "Escale",
    "icon": "/images/integrations/pms-catalog-escale.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "facility-hotel",
    "name": "Facility Hotel",
    "icon": "/images/integrations/pms-catalog-facility-hotel.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "fades-management-bedflow",
    "name": "Fades Management / BedFlow",
    "icon": "/images/integrations/pms-catalog-fades-management-bedflow.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "finestar-hospira",
    "name": "FinestAR / Hospira",
    "icon": "/images/integrations/pms-catalog-finestar-hospira.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "flowhub",
    "name": "FlowHub",
    "icon": "/images/integrations/pms-catalog-flowhub.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "foli",
    "name": "Foli",
    "icon": "/images/integrations/pms-catalog-foli.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "fom",
    "name": "Fom",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "gerenhotel",
    "name": "GerenHotel",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "gohosty",
    "name": "GoHosty",
    "icon": "/images/integrations/pms-catalog-gohosty.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "guestfix",
    "name": "Guestfix",
    "icon": "/images/integrations/pms-catalog-guestfix.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "hamnsystem",
    "name": "Hamnsystem",
    "icon": "/images/integrations/pms-catalog-hamnsystem.webp",
    "categories": [
      "PMS",
      "Europe",
      "Outdoor"
    ]
  },
  {
    "id": "happybooking",
    "name": "HappyBooking",
    "icon": "/images/integrations/pms-catalog-happybooking.webp",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "heroespms",
    "name": "Heroes PMS",
    "aliases": [
      "Heroes",
      "Agence Cinquante5"
    ],
    "icon": "/images/integrations/pms-catalog-heroespms.webp",
    "categories": [
      "PMS",
      "Europe",
      "Asia"
    ]
  },
  {
    "id": "heytia",
    "name": "HeyTia",
    "aliases": [
      "Hey Tia"
    ],
    "icon": "/images/integrations/pms-catalog-heytia.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "hostalio",
    "name": "Hostalio",
    "icon": "/images/integrations/pms-catalog-hostalio.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "hostemi",
    "name": "Hostemi",
    "aliases": [
      "Kiss Industries"
    ],
    "icon": "/images/integrations/pms-catalog-hostemi.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "hosteo",
    "name": "Hosteo",
    "icon": "/images/integrations/pms-catalog-hosteo.svg",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "hostflowlab",
    "name": "Hostflowlab",
    "icon": "/images/integrations/pms-catalog-hostflowlab.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "hostieboard",
    "name": "HostieBoard",
    "aliases": ["Hostie"],
    "icon": "/images/integrations/pms-catalog-hostieboard.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "hostlio-pro",
    "name": "Hostlio Pro",
    "icon": "/images/integrations/pms-catalog-hostlio-pro.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "hostmanager",
    "name": "Hostmanager",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "hoteliya",
    "name": "Hoteliya",
    "categories": [
      "PMS",
      "Australia"
    ]
  },
  {
    "id": "hotelsystem",
    "name": "Hotelsystem",
    "icon": "/images/integrations/pms-catalog-hotelsystem.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "hotpilot",
    "name": "Hotpilot",
    "icon": "/images/integrations/pms-catalog-hotpilot.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "igumbi",
    "name": "Igumbi",
    "icon": "/images/integrations/pms-catalog-igumbi.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "imperahost",
    "name": "Imperahost",
    "icon": "/images/integrations/pms-catalog-imperahost.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "innexia-opm",
    "name": "Innexia OPM",
    "icon": "/images/integrations/pms-catalog-innexia-opm.webp",
    "categories": [
      "PMS"
    ]
  },
  {
    "id": "innflowbr",
    "name": "Innflowbr",
    "icon": "/images/integrations/pms-catalog-innflowbr.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "innsyst-presidium-services",
    "name": "InnSyst (Presidium Services)",
    "icon": "/images/integrations/pms-catalog-innsyst-presidium-services.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "rezerva-tatrabyte",
    "name": "Rezerva by TatraByte",
    "aliases": ["Rezerva", "TatraByte", "Tatra Byte"],
    "icon": "/images/integrations/pms-catalog-rezerva-tatrabyte.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "keyhotel",
    "name": "KeyHotel PMS",
    "aliases": ["KeyHotel", "Query Soft", "QuerySoft"],
    "icon": "/images/integrations/pms-catalog-keyhotel.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "keylo",
    "name": "Keylo",
    "icon": "/images/integrations/pms-catalog-keylo.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "kimisuite",
    "name": "KIMISUITE",
    "icon": "/images/integrations/pms-catalog-kimisuite.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "kimchee-pms",
    "name": "Kimchee PMS",
    "icon": "/images/integrations/pms-catalog-kimchee-pms.webp",
    "categories": [
      "PMS",
      "Asia Pacific"
    ]
  },
  {
    "id": "koopsdesk",
    "name": "KoopsDesk",
    "icon": "/images/integrations/pms-catalog-koopsdesk.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "kunjey",
    "name": "Kunjey",
    "icon": "/images/integrations/pms-catalog-kunjey.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "lodgepedia",
    "name": "Lodgepedia",
    "icon": "/images/integrations/pms-catalog-lodgepedia.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "lyra",
    "name": "Lyra",
    "icon": "/images/integrations/pms-catalog-lyra.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "magisolution-magotel",
    "name": "MagiSolution / MAGOTEL",
    "icon": "/images/integrations/pms-catalog-magisolution-magotel.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "mer-yaz-l-m-hoteluter",
    "name": "Mer Yazılım / Hoteluter",
    "icon": "/images/integrations/pms-catalog-mer-yaz-l-m-hoteluter.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "merrsaah",
    "name": "Merrsaah",
    "icon": "/images/integrations/pms-catalog-merrsaah.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "minical",
    "name": "miniCal",
    "icon": "/images/integrations/pms-catalog-minical.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "mintc-stay",
    "name": "MintC Stay",
    "icon": "/images/integrations/pms-catalog-mintc-stay.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "moobi-hotel",
    "name": "Moobi Hotel",
    "icon": "/images/integrations/pms-catalog-moobi-hotel.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "moya-sync-pms",
    "name": "MOYA SYNC PMS",
    "icon": "/images/integrations/pms-catalog-moya-sync-pms.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "multistay",
    "name": "MultiStay",
    "icon": "/images/integrations/pms-catalog-multistay.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "mybooking",
    "name": "Mybooking",
    "icon": "/images/integrations/pms-catalog-mybooking.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "naya-people",
    "name": "Naya People",
    "icon": "/images/integrations/pms-catalog-naya-people.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "neosuite",
    "name": "Neosuite",
    "icon": "/images/integrations/pms-catalog-neosuite.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "nestor",
    "name": "Nestor Enterprise PMS",
    "aliases": [
      "Nestor",
      "Manaphon Logistics"
    ],
    "icon": "/images/integrations/pms-catalog-nestor.svg",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "newbyte",
    "name": "Newbyte",
    "icon": "/images/integrations/pms-catalog-newbyte.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "node",
    "name": "Node",
    "aliases": [
      "Node Groupe",
      "nodegroupe",
      "Daryma Partners"
    ],
    "icon": "/images/integrations/pms-catalog-node.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe",
      "Africa"
    ]
  },
  {
    "id": "nuru",
    "name": "Nuru",
    "icon": "/images/integrations/pms-catalog-nuru.webp",
    "categories": [
      "PMS",
      "Australia"
    ]
  },
  {
    "id": "odabed",
    "name": "Odabed",
    "icon": "/images/integrations/pms-catalog-odabed.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "okmystay",
    "name": "OKmystay",
    "icon": "/images/integrations/pms-catalog-okmystay.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "otizi",
    "name": "Otizi",
    "icon": "/images/integrations/pms-catalog-otizi.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "packxgen-simplestay-room",
    "name": "PackXGen / SimpleStay Room+",
    "icon": "/images/integrations/pms-catalog-packxgen-simplestay-room.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "patelhms",
    "name": "PatelHMS",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "pina",
    "name": "Pina",
    "aliases": ["Pina PMS", "pinapina"],
    "icon": "/images/integrations/pms-catalog-pina.webp",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Europe"
    ]
  },
  {
    "id": "propool",
    "name": "Propool",
    "aliases": [
      "ProPool",
      "Teknikoz"
    ],
    "icon": "/images/integrations/pms-catalog-propool.svg",
    "categories": [
      "PMS",
      "Vacation Rentals",
      "Asia"
    ]
  },
  {
    "id": "quarto-studio",
    "name": "Quarto Studio",
    "icon": "/images/integrations/pms-catalog-quarto-studio.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "quller",
    "name": "Quller",
    "icon": "/images/integrations/pms-catalog-quller.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "qvision-roomzy-pms",
    "name": "QVision / Roomzy PMS",
    "icon": "/images/integrations/pms-catalog-qvision-roomzy-pms.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "recama",
    "name": "Recama",
    "icon": "/images/integrations/pms-catalog-recama.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "rently",
    "name": "Rently",
    "icon": "/images/integrations/pms-catalog-rently.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "revchill",
    "name": "RevChill",
    "icon": "/images/integrations/pms-catalog-revchill.webp",
    "categories": [
      "PMS",
      "IBE",
      "Middle East"
    ]
  },
  {
    "id": "revpilot",
    "name": "RevPilot",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "rmos",
    "name": "RMOS",
    "icon": "/images/integrations/pms-catalog-rmos.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "roomconnect",
    "name": "Roomconnect",
    "icon": "/images/integrations/pms-catalog-roomconnect.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "roompanda",
    "name": "Roompanda",
    "icon": "/images/integrations/pms-catalog-roompanda.svg",
    "categories": [
      "IBE"
    ]
  },
  {
    "id": "roomrise",
    "name": "Roomrise",
    "icon": "/images/integrations/pms-catalog-roomrise.png",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "roomspilot",
    "name": "RoomsPilot",
    "icon": "/images/integrations/pms-catalog-roomspilot.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "rotamundos-r2-os",
    "name": "Rotamundos / R2-OS",
    "icon": "/images/integrations/pms-catalog-rotamundos-r2-os.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "runset-pms",
    "name": "Runset PMS",
    "icon": "/images/integrations/pms-catalog-runset-pms.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "saam-pms",
    "name": "Saam PMS",
    "icon": "/images/integrations/pms-catalog-saam-pms.webp",
    "categories": [
      "PMS",
      "Africa"
    ]
  },
  {
    "id": "silbeck",
    "name": "Silbeck",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "skl",
    "name": "SKL",
    "icon": "/images/integrations/pms-catalog-skl.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "smartsuite",
    "name": "SmartSuite",
    "icon": "/images/integrations/pms-catalog-smartsuite.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "soraso",
    "name": "SORASO",
    "aliases": [
      "Soraso",
      "Smart Finder"
    ],
    "icon": "/images/integrations/pms-catalog-soraso.webp",
    "categories": [
      "PMS",
      "IBE",
      "Asia"
    ]
  },
  {
    "id": "stayax",
    "name": "Stayax",
    "icon": "/images/integrations/pms-catalog-stayax.webp",
    "categories": [
      "PMS",
      "Middle East"
    ]
  },
  {
    "id": "staycore",
    "name": "Staycore",
    "icon": "/images/integrations/pms-catalog-staycore.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "stayreo",
    "name": "Stayreo",
    "icon": "/images/integrations/pms-catalog-stayreo.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "staytric",
    "name": "Staytric",
    "icon": "/images/integrations/pms-catalog-staytric.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "tribii",
    "name": "Tribii",
    "icon": "/images/integrations/pms-catalog-tribii.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "unihotel360",
    "name": "UniHotel360",
    "icon": "/images/integrations/pms-catalog-unihotel360.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "unozero",
    "name": "UNOZERO",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "vacant",
    "name": "Vacant",
    "icon": "/images/integrations/pms-catalog-vacant.webp",
    "categories": [
      "PMS",
      "Americas"
    ]
  },
  {
    "id": "vectorguest",
    "name": "VectorGuest",
    "icon": "/images/integrations/pms-catalog-vectorguest.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "vive",
    "name": "Vive",
    "icon": "/images/integrations/pms-catalog-vive.webp",
    "categories": [
      "PMS",
      "Latin America"
    ]
  },
  {
    "id": "voyando",
    "name": "Voyando",
    "icon": "/images/integrations/pms-catalog-voyando.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "wacheckin",
    "name": "WACheckin",
    "icon": "/images/integrations/pms-catalog-wacheckin.webp",
    "categories": [
      "PMS",
      "Europe"
    ]
  },
  {
    "id": "welasync",
    "name": "Welasync",
    "icon": "/images/integrations/pms-catalog-welasync.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  },
  {
    "id": "wowstay",
    "name": "WowStay",
    "icon": "/images/integrations/pms-catalog-wowstay.webp",
    "categories": [
      "PMS",
      "Asia"
    ]
  }
];
