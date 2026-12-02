// Centralized Property Database for EstateHub
const ESTATE_PROPERTIES = {
  "prop-1": {
    id: "prop-1",
    title: "Luxury Villa",
    type: "Villa",
    category: "Residential",
    statusBadge: { text: "Available", class: "available" },
    price: "₹4.5 Cr",
    estimatedEMI: "₹3,45,000 / month (approx. 20 yrs)",
    city: "Gurugram",
    location: "Sector 48, Golf Course Ext Road, Gurugram, Haryana",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    specs: {
      beds: "5 Bedrooms",
      baths: "4 Bathrooms",
      area: "4,200 sq ft (Super Area)",
      carpetArea: "3,650 sq ft (Carpet)",
      furnishing: "Fully Furnished",
      facing: "North-East Facing",
      floor: "Ground + 2 Floors",
      parking: "3 Covered Car Parking",
      possession: "Ready to Move",
      yearBuilt: "2023"
    },
    about: "Step into ultra-luxury living with this opulent 5 BHK architectural masterpiece in prime Gurugram. Designed with soaring double-height ceilings, Italian marble flooring, and panoramic glass walls that overlook private landscaped lawns. Features an expansive open-concept modular kitchen with German fittings, a temperature-controlled infinity swimming pool, personal home theater, and an elevator connecting all three levels. Ideally located within 10 minutes of Cyber City and top international schools.",
    amenities: [
      { name: "Private Swimming Pool", icon: "🏊" },
      { name: "24/7 Multi-tier Security", icon: "🛡️" },
      { name: "Home Automation & Smart Locks", icon: "📱" },
      { name: "Designer Modular Kitchen", icon: "🍳" },
      { name: "100% Power Backup", icon: "⚡" },
      { name: "Private Landscaped Lawn", icon: "🌿" },
      { name: "Dedicated Home Theater", icon: "🎬" },
      { name: "EV Vehicle Charger", icon: "🔋" }
    ],
    agent: {
      name: "Rohan Mehta",
      role: "Senior Luxury Consultant",
      phone: "+91 98765 43210",
      email: "rohan.mehta@estatehub.com",
      avatarText: "RM",
      experience: "8+ Years in Gurugram High-End Real Estate"
    }
  },

  "prop-2": {
    id: "prop-2",
    title: "Modern Apartment",
    type: "Apartment",
    category: "Residential",
    statusBadge: { text: "Under Negotiation", class: "negotiation" },
    price: "₹85 Lakh",
    estimatedEMI: "₹65,000 / month (approx. 20 yrs)",
    city: "Noida",
    location: "Sector 137, Expressway Corridor, Noida, Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    specs: {
      beds: "3 Bedrooms",
      baths: "2 Bathrooms",
      area: "1,450 sq ft",
      carpetArea: "1,180 sq ft",
      furnishing: "Semi-Furnished",
      facing: "East Facing",
      floor: "14th of 24 Floors",
      parking: "1 Reserved Basement",
      possession: "Ready to Move",
      yearBuilt: "2022"
    },
    about: "A sunlight-drenched 3 BHK premium apartment situated directly on the Noida-Greater Noida Expressway. Offers three spacious balconies providing unobstructed green skyline views, wooden flooring in the master suite, modular wardrobes, and high-efficiency double-glazed windows for peace and sound insulation. Part of a luxury gated community featuring Olympic-grade sports amenities, an expansive clubhouse, and 2-minute walk to the Sector 137 metro station.",
    amenities: [
      { name: "Clubhouse & Banquet", icon: "🏛️" },
      { name: "Olympic Size Pool", icon: "🏊" },
      { name: "Fully Equipped Gym", icon: "🏋️" },
      { name: "Children Play Park", icon: "🎠" },
      { name: "High-Speed Elevators", icon: "🛗" },
      { name: "Jogging & Cycling Track", icon: "🏃" },
      { name: "Intercom & CCTV System", icon: "📹" },
      { name: "Piped Gas (PNG)", icon: "🔥" }
    ],
    agent: {
      name: "Priya Sharma",
      role: "Residential Property Specialist",
      phone: "+91 98111 22334",
      email: "priya.sharma@estatehub.com",
      avatarText: "PS",
      experience: "6+ Years in Noida Sector Developments"
    }
  },

  "prop-3": {
    id: "prop-3",
    title: "Premium Penthouse",
    type: "Penthouse",
    category: "Residential",
    statusBadge: { text: "Pending", class: "pending" },
    price: "₹3.8 Cr",
    estimatedEMI: "₹2,90,000 / month (approx. 20 yrs)",
    city: "Pune",
    location: "Koregaon Park Annexe, Pune, Maharashtra",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    specs: {
      beds: "4 Bedrooms",
      baths: "4 Bathrooms",
      area: "3,600 sq ft",
      carpetArea: "2,950 sq ft",
      furnishing: "Fully Furnished Designer",
      facing: "North-West Facing",
      floor: "Top Floor (28th of 28)",
      parking: "2 Covered Stilt",
      possession: "Ready to Move",
      yearBuilt: "2024"
    },
    about: "The pinnacle of urban elegance, this duplex penthouse spans the 27th and 28th floors overlooking the Koregaon Park canopy and riverfront. Features private rooftop terrace deck with Jacuzzi, floor-to-ceiling glass panoramic facades, imported Italian marble, custom acoustic walls, walk-in closets, and an integrated smart home ecosystem. Complete privacy with keyed direct elevator access.",
    amenities: [
      { name: "Private Rooftop Deck & Jacuzzi", icon: "🛁" },
      { name: "Keyed Direct Elevator Access", icon: "🔑" },
      { name: "Concierge & Valet Service", icon: "🛎️" },
      { name: "Infinity Sky Pool", icon: "🌊" },
      { name: "Fitness & Yoga Studio", icon: "🧘" },
      { name: "24/7 Power Backup", icon: "⚡" },
      { name: "Wine Chiller & Wet Bar", icon: "🍷" },
      { name: "Smart Climate Control", icon: "❄️" }
    ],
    agent: {
      name: "Rohan Mehta",
      role: "Senior Luxury Consultant",
      phone: "+91 98765 43210",
      email: "rohan.mehta@estatehub.com",
      avatarText: "RM",
      experience: "8+ Years in Gurugram & Pune Penthouses"
    }
  },

  "prop-4": {
    id: "prop-4",
    title: "Family Heritage House",
    type: "House",
    category: "Residential",
    statusBadge: { text: "Sold", class: "sold" },
    price: "₹1.6 Cr",
    estimatedEMI: "₹1,22,000 / month",
    city: "Jaipur",
    location: "C-Scheme, Near Central Park, Jaipur, Rajasthan",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
    specs: {
      beds: "4 Bedrooms",
      baths: "3 Bathrooms",
      area: "2,400 sq ft",
      carpetArea: "2,100 sq ft",
      furnishing: "Furnished",
      facing: "East Facing",
      floor: "Independent G+1 Bungalow",
      parking: "2 Car Driveway",
      possession: "Immediate Possession",
      yearBuilt: "2021"
    },
    about: "A charming independent bungalow fusing Rajasthani jharokha craftsmanship with contemporary interior comforts. Set on an independent plot in Jaipur's prestigious C-Scheme area. Boasts sunlit verandas, teakwood cabinetry, solar water heating, a lush rooftop garden, and private groundwater borewell with water softening unit.",
    amenities: [
      { name: "Independent Plot & Boundary", icon: "🏡" },
      { name: "Rooftop Terrace Garden", icon: "🌺" },
      { name: "Solar Water Heating System", icon: "☀️" },
      { name: "Borewell & Water Treatment", icon: "💧" },
      { name: "Teakwood Finishings", icon: "🪵" },
      { name: "Security Perimeter & Gates", icon: "🔒" }
    ],
    agent: {
      name: "Amit Verma",
      role: "Independent Estates Lead",
      phone: "+91 99222 33445",
      email: "amit.verma@estatehub.com",
      avatarText: "AV",
      experience: "10+ Years in Rajasthan Heritage & Plots"
    }
  },

  "prop-5": {
    id: "prop-5",
    title: "Commercial Corporate Office",
    type: "Commercial",
    category: "Commercial",
    statusBadge: { text: "Rented", class: "rented" },
    price: "₹1.2 Lakh / month",
    estimatedEMI: "Long-term 5-year lease available",
    city: "Mumbai",
    location: "Bandra Kurla Complex (BKC), G Block, Mumbai",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    specs: {
      beds: "Open Office Layout",
      baths: "4 Executive Washrooms",
      area: "3,800 sq ft",
      carpetArea: "3,100 sq ft",
      furnishing: "Grade A Plug & Play",
      facing: "South-East Facing",
      floor: "8th of 16 Floors",
      parking: "4 Reserved Basement Spots",
      possession: "Immediate Lease",
      yearBuilt: "2023"
    },
    about: "Prime corporate commercial workspace in Mumbai's financial capital BKC. Designed for multinational IT, BFSI, or consulting firms. Includes 45 ergonomic workstations, 3 executive cabins, a 16-seater board room with AV teleconferencing, high-speed CAT-6 cabling, server room with precision AC, and an expansive cafeteria lounge.",
    amenities: [
      { name: "High-Speed Fiber & Server Room", icon: "🌐" },
      { name: "16-Seater Board Room", icon: "👔" },
      { name: "Central HVAC Air Conditioning", icon: "❄️" },
      { name: "Biometric Access Control", icon: "🔐" },
      { name: "4 High-Speed Elevators", icon: "🛗" },
      { name: "Food Court & Coffee Lounge", icon: "☕" }
    ],
    agent: {
      name: "Neha Kapoor",
      role: "Commercial Real Estate Advisor",
      phone: "+91 98333 44556",
      email: "neha.kapoor@estatehub.com",
      avatarText: "NK",
      experience: "7+ Years Corporate Real Estate in Mumbai & Pune"
    }
  },

  "prop-6": {
    id: "prop-6",
    title: "Residential Premium Plot",
    type: "Plot",
    category: "Land / Plot",
    statusBadge: { text: "Available", class: "available" },
    price: "₹45 Lakh",
    estimatedEMI: "₹34,000 / month (plot loan)",
    city: "Agra",
    location: "Fatehabad Road Greenfield Enclave, Agra",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    specs: {
      beds: "Construct up to G+3",
      baths: "Independent",
      area: "2,000 sq ft (222 sq yards)",
      carpetArea: "100% Usable",
      furnishing: "Clear Title / Freehold",
      facing: "North Facing (40ft wide road)",
      floor: "Ground Ready",
      parking: "Open / Private buildable",
      possession: "Immediate Registration",
      yearBuilt: "2024 (RERA Approved)"
    },
    about: "RERA-registered freehold residential land plot located inside a secure, gated community on prime Fatehabad Road. Comes with underground electrical conduits, sewage connection, LED street lighting, paved 40-foot avenues, and perimeter security with boundary walls. Ready for building your dream villa or multi-story independent residence.",
    amenities: [
      { name: "Gated Society with Guard", icon: "🛡️" },
      { name: "40 Ft Wide Concrete Roads", icon: "🛣️" },
      { name: "Underground Power & Sewage", icon: "⚡" },
      { name: "Water Supply Line Ready", icon: "🚰" },
      { name: "Community Green Parks", icon: "🌳" },
      { name: "Clear Title Freehold Land", icon: "📜" }
    ],
    agent: {
      name: "Amit Verma",
      role: "Independent Estates Lead",
      phone: "+91 99222 33445",
      email: "amit.verma@estatehub.com",
      avatarText: "AV",
      experience: "10+ Years in Northern India Plots & Land"
    }
  }
};
