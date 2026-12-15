/* =====================================================================
   Stayora - backend/data.js
   ---------------------------------------------------------------------
   The starting data of the database. It is used ONLY by seed.js
   (npm run seed), which empties the collections and inserts these
   documents again. The server itself never reads this file: it always
   reads and writes MongoDB.

   Everything here is FICTIONAL demo data. Photos are Unsplash photo
   ids (see frontend/docs/image-sources.md).

   - destinations : 6 countries      -> "destinations" collection
   - stays        : 12 properties    -> "stays" collection (MAIN)
   - reviews      : 43 guest reviews -> "reviews" collection

   The stays and their rooms have FIXED _id values, so running the seed
   again keeps the same ids. Links such as details.html?id=... and the
   favorites saved in the browser keep working after a reset.
   ===================================================================== */

const destinations = [
  {
    slug: "egypt",
    name: "Egypt",
    region: "Africa & Middle East",
    currency: "EGP",
    usdRate: 0.02,
    timeZone: "Africa/Cairo",
    cities: [
      "Alexandria",
      "Cairo",
      "Hurghada",
      "Sharm El Sheikh"
    ],
    image: "1539768942893-daf53e448371",
    imageAlt: "Camel riders crossing the desert beside the Giza pyramids",
    description: "From the Mediterranean breeze of Alexandria to the coral reefs of the Red Sea, Egypt mixes five thousand years of history with relaxed beach living.",
    order: 1
  },
  {
    slug: "france",
    name: "France",
    region: "Europe",
    currency: "EUR",
    usdRate: 1.08,
    timeZone: "Europe/Paris",
    cities: [
      "Paris",
      "Nice"
    ],
    image: "1509439581779-6298f75bf6e5",
    imageAlt: "The Arc de Triomphe in Paris",
    description: "Boulevards, museums and café terraces in Paris, then the turquoise coastline of the French Riviera in Nice.",
    order: 2
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    region: "Africa & Middle East",
    currency: "AED",
    usdRate: 0.27,
    timeZone: "Asia/Dubai",
    cities: [
      "Dubai",
      "Abu Dhabi"
    ],
    image: "1518684079-3c830dcef090",
    imageAlt: "A sail-shaped tower on the Dubai coastline",
    description: "Futuristic skylines, desert adventures and calm Arabian Gulf beaches, with world-class dining in Dubai and Abu Dhabi.",
    order: 3
  },
  {
    slug: "maldives",
    name: "Maldives",
    region: "Asia & Indian Ocean",
    currency: "MVR",
    usdRate: 0.065,
    timeZone: "Indian/Maldives",
    cities: [
      "Baa Atoll"
    ],
    image: "1586495985096-787fb4a54ac0",
    imageAlt: "A wooden jetty over clear blue water in the Maldives",
    description: "Overwater villas, white sandbanks and some of the clearest water on the planet - the classic island escape.",
    order: 4
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    region: "Europe",
    currency: "CHF",
    usdRate: 1.12,
    timeZone: "Europe/Zurich",
    cities: [
      "Interlaken",
      "Zurich"
    ],
    image: "1527668752968-14dc70a27c95",
    imageAlt: "Alpine houses below a snowy Swiss mountain",
    description: "Alpine lakes, mountain railways and elegant lakeside cities, with fresh air in every season.",
    order: 5
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    region: "Asia & Indian Ocean",
    currency: "IDR",
    usdRate: 0.000062,
    timeZone: "Asia/Makassar",
    cities: [
      "Bali"
    ],
    image: "1544644181-1484b3fdfc62",
    imageAlt: "Pura Ulun Danu Bratan temple on a lake in Bali",
    description: "Rice terraces, jungle valleys and temple-lined coastlines on the island of Bali.",
    order: 6
  }
];

const stays = [
  {
    _id: "675a00000000000000000001",
    code: "stay-01",
    name: "Azure Bay Hotel",
    type: "Hotel",
    country: "Egypt",
    city: "Alexandria",
    area: "Corniche, Stanley",
    address: "Approx. location: Corniche Road near Stanley Bridge, Alexandria",
    coordinates: {
      lat: 31.235,
      lng: 29.95
    },
    currency: "EGP",
    priceFrom: 4800,
    popularity: 88,
    featured: true,
    maxGuests: 4,
    checkInTime: "14:00",
    checkOutTime: "12:00",
    timeZone: "Africa/Cairo",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (14:00 local time).",
    shortDescription: "A bright seafront hotel on the Alexandria Corniche with Mediterranean views.",
    description: "Azure Bay Hotel sits on the Alexandria Corniche, a short walk from Stanley Bridge and the city's seafood restaurants. Rooms are decorated in soft sand and sea-blue tones, many with balconies facing the Mediterranean. Start the day with an Egyptian breakfast on the terrace, spend the afternoon by the rooftop pool and finish with a sunset walk along the bay.",
    amenities: [
      "Free Wi-Fi",
      "Swimming pool",
      "Restaurant",
      "Breakfast",
      "Air conditioning",
      "Sea view",
      "Parking"
    ],
    image: "1520250497591-112f2f40a3f4",
    imageAlt: "Sun loungers beside a hotel swimming pool",
    gallery: [
      {
        photo: "1618773928121-c32242e63f39",
        alt: "Hotel bed with white linen and throw pillows"
      },
      {
        photo: "1621293954908-907159247fc8",
        alt: "Modern hotel lobby with designer furniture"
      },
      {
        photo: "1502640403806-cf2ac7a5d37a",
        alt: "A white sailboat on calm blue water"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000101",
        name: "Classic City Room",
        bed: "1 queen bed",
        maxGuests: 2,
        price: 4800,
        inventory: 4,
        image: "1631049307264-da0ec9d70304",
        description: "A calm 24 m² room facing the city, with a work desk and rain shower.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning",
          "Breakfast"
        ]
      },
      {
        _id: "675b00000000000000000102",
        name: "Deluxe Sea View Room",
        bed: "1 king bed",
        maxGuests: 2,
        price: 6200,
        inventory: 2,
        image: "1618773928121-c32242e63f39",
        description: "A 30 m² room with a private balcony looking over the Mediterranean.",
        amenities: [
          "Free Wi-Fi",
          "Sea view",
          "Balcony",
          "Breakfast"
        ]
      },
      {
        _id: "675b00000000000000000103",
        name: "Family Corner Suite",
        bed: "1 king bed + 2 single beds",
        maxGuests: 4,
        price: 8900,
        inventory: 1,
        image: "1578683010236-d716f9a3f461",
        description: "A 48 m² corner suite with a separate lounge, ideal for families.",
        amenities: [
          "Free Wi-Fi",
          "Sea view",
          "Family rooms",
          "Breakfast"
        ]
      }
    ]
  },
  {
    _id: "675a00000000000000000002",
    code: "stay-02",
    name: "Nile Crown Suites",
    type: "Hotel",
    country: "Egypt",
    city: "Cairo",
    area: "Zamalek",
    address: "Approx. location: Nile riverside, Zamalek, Cairo",
    coordinates: {
      lat: 30.06,
      lng: 31.22
    },
    currency: "EGP",
    priceFrom: 6500,
    popularity: 92,
    featured: true,
    maxGuests: 3,
    checkInTime: "15:00",
    checkOutTime: "12:00",
    timeZone: "Africa/Cairo",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (15:00 local time).",
    shortDescription: "Elegant suites on Zamalek island with views across the Nile.",
    description: "Nile Crown Suites is a calm address on Zamalek island, close to galleries, cafés and the Cairo Opera House. Spacious suites look over the river, and the hotel can help arrange early-morning visits to the Giza pyramids and the Egyptian Museum. In the evening, the riverside restaurant serves modern Egyptian dishes.",
    amenities: [
      "Free Wi-Fi",
      "Gym",
      "Spa",
      "Restaurant",
      "Breakfast",
      "Air conditioning",
      "Airport shuttle"
    ],
    image: "1621293954908-907159247fc8",
    imageAlt: "Modern hotel lobby with wood walls and designer seating",
    gallery: [
      {
        photo: "1631049552057-403cdb8f0658",
        alt: "Bedroom with white linen and soft light"
      },
      {
        photo: "1719659018185-8a239c35fb4a",
        alt: "A felucca sailing on the Nile with Cairo Tower behind"
      },
      {
        photo: "1572252009286-268acec5ca0a",
        alt: "Historic mosques in Cairo"
      }
    ],
    blockedDates: [
      {
        from: "2027-02-01",
        to: "2027-02-03",
        reason: "Private event"
      }
    ],
    rooms: [
      {
        _id: "675b00000000000000000201",
        name: "Junior Nile Suite",
        bed: "1 king bed",
        maxGuests: 2,
        price: 6500,
        inventory: 3,
        image: "1631049552057-403cdb8f0658",
        description: "A 40 m² suite with a sitting area and partial Nile view.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning",
          "Breakfast"
        ]
      },
      {
        _id: "675b00000000000000000202",
        name: "Executive River Suite",
        bed: "1 king bed + sofa bed",
        maxGuests: 3,
        price: 9400,
        inventory: 1,
        image: "1583847268964-b28dc8f51f92",
        description: "A 62 m² suite with floor-to-ceiling windows over the river and lounge access.",
        amenities: [
          "Free Wi-Fi",
          "Spa",
          "Breakfast",
          "Airport shuttle"
        ]
      }
    ]
  },
  {
    _id: "675a00000000000000000003",
    code: "stay-03",
    name: "Coral Haven Resort",
    type: "Resort",
    country: "Egypt",
    city: "Hurghada",
    area: "Sahl Hasheesh",
    address: "Approx. location: Sahl Hasheesh bay, south of Hurghada",
    coordinates: {
      lat: 27.05,
      lng: 33.88
    },
    currency: "EGP",
    priceFrom: 7200,
    popularity: 85,
    featured: true,
    maxGuests: 5,
    checkInTime: "14:00",
    checkOutTime: "11:00",
    timeZone: "Africa/Cairo",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (14:00 local time).",
    shortDescription: "A Red Sea beach resort with a private reef and lagoon pools.",
    description: "Coral Haven Resort stretches along a quiet bay in Sahl Hasheesh. Snorkel straight from the jetty onto the house reef, relax in one of three lagoon pools, or join a day trip to the Giftun islands. Rooms open onto gardens or the sea, and the kids' club keeps younger guests busy.",
    amenities: [
      "Free Wi-Fi",
      "Swimming pool",
      "Beach access",
      "Restaurant",
      "Breakfast",
      "Family rooms",
      "Spa",
      "Air conditioning"
    ],
    image: "1540541338287-41700207dee6",
    imageAlt: "Resort swimming pool overlooking the sea",
    gallery: [
      {
        photo: "1582623838120-455da222cdc7",
        alt: "A school of fish over a reef"
      },
      {
        photo: "1629140727571-9b5c6f6267b4",
        alt: "White bed with grey pillows"
      },
      {
        photo: "1568575621216-ca74d9a8c687",
        alt: "Calm turquoise sea water"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000301",
        name: "Garden Room",
        bed: "1 king bed or 2 single beds",
        maxGuests: 2,
        price: 7200,
        inventory: 5,
        image: "1629140727571-9b5c6f6267b4",
        description: "A ground-floor room opening onto tropical gardens.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning",
          "Breakfast"
        ]
      },
      {
        _id: "675b00000000000000000302",
        name: "Sea View Room",
        bed: "1 king bed",
        maxGuests: 3,
        price: 8600,
        inventory: 3,
        image: "1611892440504-42a792e24d32",
        description: "Upper-floor room with a terrace facing the Red Sea.",
        amenities: [
          "Free Wi-Fi",
          "Sea view",
          "Beach access",
          "Breakfast"
        ]
      },
      {
        _id: "675b00000000000000000303",
        name: "Family Lagoon Suite",
        bed: "1 king bed + bunk beds",
        maxGuests: 5,
        price: 11800,
        inventory: 2,
        image: "1578683010236-d716f9a3f461",
        description: "Two connected rooms with direct steps into the lagoon pool.",
        amenities: [
          "Free Wi-Fi",
          "Family rooms",
          "Swimming pool",
          "Breakfast"
        ]
      }
    ]
  },
  {
    _id: "675a00000000000000000004",
    code: "stay-04",
    name: "Sapphire Beach Resort",
    type: "Resort",
    country: "Egypt",
    city: "Sharm El Sheikh",
    area: "Naama Bay",
    address: "Approx. location: Naama Bay beachfront, Sharm El Sheikh",
    coordinates: {
      lat: 27.91,
      lng: 34.33
    },
    currency: "EGP",
    priceFrom: 8900,
    popularity: 80,
    featured: false,
    maxGuests: 4,
    checkInTime: "14:00",
    checkOutTime: "12:00",
    timeZone: "Africa/Cairo",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (14:00 local time).",
    shortDescription: "Palm-shaded pools and a sandy beach on Naama Bay.",
    description: "Sapphire Beach Resort combines a lively beachfront with peaceful palm gardens. Dive centres, the Naama Bay promenade and Ras Mohammed day trips are all close by. After a day in the water, enjoy the spa's hammam or a dinner of fresh fish on the sand.",
    amenities: [
      "Free Wi-Fi",
      "Swimming pool",
      "Beach access",
      "Spa",
      "Gym",
      "Restaurant",
      "Airport shuttle",
      "Air conditioning"
    ],
    image: "1549294413-26f195200c16",
    imageAlt: "Wooden lounge chairs by a pool under palm trees",
    gallery: [
      {
        photo: "1554190914-99eb5365e613",
        alt: "A wooden dock over the sea"
      },
      {
        photo: "1631049552057-403cdb8f0658",
        alt: "Bedroom with white linen"
      },
      {
        photo: "1602002418816-5c0aeef426aa",
        alt: "Two lounge chairs on white sand under palm trees"
      }
    ],
    blockedDates: [
      {
        from: "2027-03-10",
        to: "2027-03-14",
        reason: "Pool renovation"
      }
    ],
    rooms: [
      {
        _id: "675b00000000000000000401",
        name: "Palm Garden Room",
        bed: "1 queen bed",
        maxGuests: 2,
        price: 8900,
        inventory: 4,
        image: "1631049552057-403cdb8f0658",
        description: "A bright room surrounded by palm gardens, steps from the pool.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning",
          "Swimming pool"
        ]
      },
      {
        _id: "675b00000000000000000402",
        name: "Beachfront Junior Suite",
        bed: "1 king bed + sofa bed",
        maxGuests: 4,
        price: 12500,
        inventory: 2,
        image: "1583847268964-b28dc8f51f92",
        description: "A suite with a lounge and terrace directly on the beach.",
        amenities: [
          "Free Wi-Fi",
          "Beach access",
          "Sea view",
          "Breakfast"
        ]
      }
    ]
  },
  {
    _id: "675a00000000000000000005",
    code: "stay-05",
    name: "Maison Lumière Hotel",
    type: "Hotel",
    country: "France",
    city: "Paris",
    area: "7th arrondissement",
    address: "Approx. location: near the Champ de Mars, Paris 7e",
    coordinates: {
      lat: 48.856,
      lng: 2.3
    },
    currency: "EUR",
    priceFrom: 320,
    popularity: 97,
    featured: true,
    maxGuests: 3,
    checkInTime: "15:00",
    checkOutTime: "11:00",
    timeZone: "Europe/Paris",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (15:00 local time).",
    shortDescription: "A boutique Parisian hotel a few streets from the Eiffel Tower.",
    description: "Maison Lumière is a small boutique hotel in a classic Haussmann building. Rooms combine parquet floors and marble bathrooms with modern comforts, and several look towards the Eiffel Tower. Breakfast is served with fresh pastries from the bakery next door.",
    amenities: [
      "Free Wi-Fi",
      "Breakfast",
      "Air conditioning",
      "Restaurant",
      "Airport shuttle"
    ],
    image: "1502602898657-3e91760cbb34",
    imageAlt: "The Eiffel Tower above Parisian rooftops",
    gallery: [
      {
        photo: "1578683010236-d716f9a3f461",
        alt: "Bedroom with sofa and white mattress"
      },
      {
        photo: "1711059985570-4c32ed12a12c",
        alt: "Bed with white sheets and pillows"
      },
      {
        photo: "1499856871958-5b9627545d1a",
        alt: "Pont Alexandre III bridge illuminated at night"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000501",
        name: "Chambre Classique",
        bed: "1 double bed",
        maxGuests: 2,
        price: 320,
        inventory: 3,
        image: "1711059985570-4c32ed12a12c",
        description: "A cosy 18 m² room overlooking the inner courtyard.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning"
        ]
      },
      {
        _id: "675b00000000000000000502",
        name: "Chambre Tour Eiffel",
        bed: "1 king bed",
        maxGuests: 2,
        price: 480,
        inventory: 1,
        image: "1618773928121-c32242e63f39",
        description: "A 25 m² room with a small balcony and a view of the tower.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning",
          "Breakfast"
        ]
      },
      {
        _id: "675b00000000000000000503",
        name: "Suite Lumière",
        bed: "1 king bed + sofa bed",
        maxGuests: 3,
        price: 690,
        inventory: 1,
        image: "1583847268964-b28dc8f51f92",
        description: "A 40 m² suite with a living room and tall windows.",
        amenities: [
          "Free Wi-Fi",
          "Breakfast",
          "Air conditioning"
        ]
      }
    ]
  },
  {
    _id: "675a00000000000000000006",
    code: "stay-06",
    name: "Riviera Pearl Apartments",
    type: "Apartment",
    country: "France",
    city: "Nice",
    area: "Promenade des Anglais",
    address: "Approx. location: two streets behind the Promenade des Anglais, Nice",
    coordinates: {
      lat: 43.695,
      lng: 7.26
    },
    currency: "EUR",
    priceFrom: 210,
    popularity: 78,
    featured: false,
    maxGuests: 6,
    checkInTime: "16:00",
    checkOutTime: "10:00",
    timeZone: "Europe/Paris",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (16:00 local time).",
    shortDescription: "Light-filled serviced apartments steps from the Riviera seafront.",
    description: "Riviera Pearl offers serviced apartments with fully equipped kitchens, ideal for longer stays on the Côte d'Azur. The beach, the flower market of the old town and the tram to the airport are all within walking distance.",
    amenities: [
      "Free Wi-Fi",
      "Air conditioning",
      "Family rooms",
      "Parking",
      "Sea view"
    ],
    image: "1643914729809-4aa59fdc4c17",
    imageAlt: "Aerial view of a coastal city next to the sea",
    gallery: [
      {
        photo: "1522708323590-d24dbb6b0267",
        alt: "Tidy apartment living room"
      },
      {
        photo: "1484154218962-a197022b5858",
        alt: "Modern apartment kitchen"
      },
      {
        photo: "1503696967350-ad1874122058",
        alt: "Beach next to a seaside road"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000601",
        name: "Studio Apartment",
        bed: "1 double bed",
        maxGuests: 2,
        price: 210,
        inventory: 3,
        image: "1502672260266-1c1ef2d93688",
        description: "An open-plan 32 m² studio with kitchenette. The whole apartment is yours.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning"
        ]
      },
      {
        _id: "675b00000000000000000602",
        name: "One-Bedroom Apartment",
        bed: "1 king bed + sofa bed",
        maxGuests: 4,
        price: 290,
        inventory: 2,
        image: "1522708323590-d24dbb6b0267",
        description: "A 55 m² apartment with a separate bedroom and full kitchen.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning",
          "Family rooms"
        ]
      },
      {
        _id: "675b00000000000000000603",
        name: "Two-Bedroom Sea View Apartment",
        bed: "1 king bed + 2 single beds + sofa bed",
        maxGuests: 6,
        price: 420,
        inventory: 1,
        image: "1560448204-e02f11c3d0e2",
        description: "An 85 m² apartment with a balcony looking towards the sea.",
        amenities: [
          "Free Wi-Fi",
          "Sea view",
          "Family rooms",
          "Parking"
        ]
      }
    ]
  },
  {
    _id: "675a00000000000000000007",
    code: "stay-07",
    name: "Golden Horizon Hotel",
    type: "Hotel",
    country: "United Arab Emirates",
    city: "Dubai",
    area: "Downtown Dubai",
    address: "Approx. location: Downtown Dubai, near the Dubai Fountain",
    coordinates: {
      lat: 25.197,
      lng: 55.274
    },
    currency: "AED",
    priceFrom: 1450,
    popularity: 95,
    featured: true,
    maxGuests: 4,
    checkInTime: "15:00",
    checkOutTime: "12:00",
    timeZone: "Asia/Dubai",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (15:00 local time).",
    shortDescription: "A high-rise hotel in Downtown Dubai with skyline views.",
    description: "Golden Horizon Hotel rises above Downtown Dubai with views of the city's most famous skyline. Guests enjoy an infinity pool on the 40th floor, a full spa and direct access to the mall and metro. The concierge can arrange desert safaris and dhow dinner cruises.",
    amenities: [
      "Free Wi-Fi",
      "Swimming pool",
      "Gym",
      "Spa",
      "Restaurant",
      "Parking",
      "Airport shuttle",
      "Air conditioning"
    ],
    image: "1512453979798-5ea266f8880c",
    imageAlt: "Dubai skyline with a tall tower above a highway",
    gallery: [
      {
        photo: "1583847268964-b28dc8f51f92",
        alt: "Living room with a large window"
      },
      {
        photo: "1546412414-e1885259563a",
        alt: "A sail-shaped tower on the Dubai coast during the day"
      },
      {
        photo: "1580674684081-7617fbf3d745",
        alt: "High-rise buildings beside the water"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000701",
        name: "Deluxe Skyline Room",
        bed: "1 king bed",
        maxGuests: 2,
        price: 1450,
        inventory: 5,
        image: "1611892440504-42a792e24d32",
        description: "A 38 m² room with floor-to-ceiling windows over the city.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning",
          "Gym"
        ]
      },
      {
        _id: "675b00000000000000000702",
        name: "Fountain View Suite",
        bed: "1 king bed + sofa bed",
        maxGuests: 4,
        price: 2600,
        inventory: 2,
        image: "1583847268964-b28dc8f51f92",
        description: "A 70 m² suite facing the fountain, with a dining area.",
        amenities: [
          "Free Wi-Fi",
          "Breakfast",
          "Spa",
          "Family rooms"
        ]
      }
    ]
  },
  {
    _id: "675a00000000000000000008",
    code: "stay-08",
    name: "Oasis Residence",
    type: "Apartment",
    country: "United Arab Emirates",
    city: "Abu Dhabi",
    area: "Corniche",
    address: "Approx. location: Abu Dhabi Corniche, near the public beach",
    coordinates: {
      lat: 24.47,
      lng: 54.34
    },
    currency: "AED",
    priceFrom: 980,
    popularity: 72,
    featured: false,
    maxGuests: 6,
    checkInTime: "15:00",
    checkOutTime: "11:00",
    timeZone: "Asia/Dubai",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (15:00 local time).",
    shortDescription: "Spacious serviced apartments on the Abu Dhabi Corniche.",
    description: "Oasis Residence offers serviced apartments with kitchens and Gulf views, popular with families and business travellers. The Corniche beach is across the road, and the Sheikh Zayed Grand Mosque and Louvre Abu Dhabi are a short drive away.",
    amenities: [
      "Free Wi-Fi",
      "Swimming pool",
      "Gym",
      "Parking",
      "Family rooms",
      "Air conditioning"
    ],
    image: "1603565095944-2a6f33bb517c",
    imageAlt: "City skyline across the sea during the day",
    gallery: [
      {
        photo: "1502672260266-1c1ef2d93688",
        alt: "Grey loveseat beside a wooden table"
      },
      {
        photo: "1560448204-e02f11c3d0e2",
        alt: "Beige couch and armchair"
      },
      {
        photo: "1512632578888-169bbbc64f33",
        alt: "Sheikh Zayed Grand Mosque reflected in a pool"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000801",
        name: "One-Bedroom Residence",
        bed: "1 king bed",
        maxGuests: 3,
        price: 980,
        inventory: 3,
        image: "1560448204-e02f11c3d0e2",
        description: "A 65 m² apartment with living room and kitchen. The whole unit is yours.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning"
        ]
      },
      {
        _id: "675b00000000000000000802",
        name: "Two-Bedroom Gulf View Residence",
        bed: "1 king bed + 2 single beds + sofa bed",
        maxGuests: 6,
        price: 1520,
        inventory: 2,
        image: "1564078516393-cf04bd966897",
        description: "A 110 m² apartment with Gulf views and two bathrooms.",
        amenities: [
          "Free Wi-Fi",
          "Sea view",
          "Family rooms",
          "Parking"
        ]
      }
    ]
  },
  {
    _id: "675a00000000000000000009",
    code: "stay-09",
    name: "Ocean Bliss Villas",
    type: "Villa",
    country: "Maldives",
    city: "Baa Atoll",
    area: "Baa Atoll",
    address: "Approx. location: private island in Baa Atoll (seaplane transfer from Malé)",
    coordinates: {
      lat: 5.2,
      lng: 73
    },
    currency: "MVR",
    priceFrom: 14500,
    popularity: 90,
    featured: true,
    maxGuests: 4,
    checkInTime: "14:00",
    checkOutTime: "12:00",
    timeZone: "Indian/Maldives",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (14:00 local time).",
    shortDescription: "Overwater and beach villas on a private island lagoon.",
    description: "Ocean Bliss Villas is a collection of thatched villas spread over a calm lagoon. Each villa has its own deck with steps into the water, and the house reef is home to turtles and reef sharks. Dine on the sandbank, take a sunset dolphin cruise or simply do nothing at all.",
    amenities: [
      "Free Wi-Fi",
      "Private pool",
      "Beach access",
      "Spa",
      "Restaurant",
      "Breakfast",
      "Sea view",
      "Airport shuttle"
    ],
    image: "1514282401047-d79a71a590e8",
    imageAlt: "Overwater bungalows connected by wooden walkways",
    gallery: [
      {
        photo: "1573843981267-be1999ff37cd",
        alt: "Aerial view of resort villas and an island"
      },
      {
        photo: "1590523277543-a94d2e4eb00b",
        alt: "Wooden cottage over blue water"
      },
      {
        photo: "1547528114-f4daa226e256",
        alt: "Coconut palms leaning over the shore"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000901",
        name: "Beach Villa",
        bed: "1 king bed",
        maxGuests: 2,
        price: 14500,
        inventory: 3,
        image: "1547528114-f4daa226e256",
        description: "A private villa on the sand with an outdoor shower. The whole villa is yours.",
        amenities: [
          "Beach access",
          "Breakfast",
          "Free Wi-Fi"
        ]
      },
      {
        _id: "675b00000000000000000902",
        name: "Overwater Pool Villa",
        bed: "1 king bed + daybed",
        maxGuests: 3,
        price: 21800,
        inventory: 2,
        image: "1590523277543-a94d2e4eb00b",
        description: "An overwater villa with a plunge pool and glass floor panel.",
        amenities: [
          "Private pool",
          "Sea view",
          "Breakfast",
          "Free Wi-Fi"
        ]
      },
      {
        _id: "675b00000000000000000903",
        name: "Two-Bedroom Family Villa",
        bed: "2 king beds",
        maxGuests: 4,
        price: 29500,
        inventory: 1,
        image: "1573843981267-be1999ff37cd",
        description: "A beachfront villa with two bedrooms and a large private pool.",
        amenities: [
          "Private pool",
          "Family rooms",
          "Beach access",
          "Breakfast"
        ]
      }
    ]
  },
  {
    _id: "675a0000000000000000000a",
    code: "stay-10",
    name: "Alpine Serenity Lodge",
    type: "Hotel",
    country: "Switzerland",
    city: "Interlaken",
    area: "Bernese Oberland",
    address: "Approx. location: hillside above Interlaken, Bernese Oberland",
    coordinates: {
      lat: 46.686,
      lng: 7.86
    },
    currency: "CHF",
    priceFrom: 390,
    popularity: 86,
    featured: true,
    maxGuests: 4,
    checkInTime: "15:00",
    checkOutTime: "11:00",
    timeZone: "Europe/Zurich",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (15:00 local time).",
    shortDescription: "A wooden mountain lodge with views of the Jungfrau peaks.",
    description: "Alpine Serenity Lodge is a timber chalet-style hotel between Lake Thun and Lake Brienz. Wake up to views of the Jungfrau, take the train into the mountains, then warm up by the fireplace or in the panoramic sauna. Breakfast features Swiss cheese, bread and local honey.",
    amenities: [
      "Free Wi-Fi",
      "Spa",
      "Restaurant",
      "Breakfast",
      "Parking",
      "Family rooms"
    ],
    image: "1568605114967-8130f3a36994",
    imageAlt: "A brown and black wooden house",
    gallery: [
      {
        photo: "1527095655060-4026c4af2b25",
        alt: "Oeschinensee lake surrounded by snowy mountains"
      },
      {
        photo: "1594069758873-e79e9075eb7d",
        alt: "Wooden houses below a mountain"
      },
      {
        photo: "1512918728675-ed5a9ecdebfd",
        alt: "Wooden bed frame with white cover"
      }
    ],
    blockedDates: [
      {
        from: "2027-04-20",
        to: "2027-04-25",
        reason: "Seasonal maintenance"
      }
    ],
    rooms: [
      {
        _id: "675b00000000000000000a01",
        name: "Alpine Double Room",
        bed: "1 double bed",
        maxGuests: 2,
        price: 390,
        inventory: 4,
        image: "1512918728675-ed5a9ecdebfd",
        description: "A warm pine-panelled room with a mountain-facing window.",
        amenities: [
          "Free Wi-Fi",
          "Breakfast"
        ]
      },
      {
        _id: "675b00000000000000000a02",
        name: "Jungfrau Balcony Suite",
        bed: "1 king bed + sofa bed",
        maxGuests: 4,
        price: 640,
        inventory: 1,
        image: "1564078516393-cf04bd966897",
        description: "A suite with a large balcony facing the Jungfrau massif.",
        amenities: [
          "Free Wi-Fi",
          "Breakfast",
          "Spa",
          "Family rooms"
        ]
      }
    ]
  },
  {
    _id: "675a0000000000000000000b",
    code: "stay-11",
    name: "Lakeview Residence",
    type: "Apartment",
    country: "Switzerland",
    city: "Zurich",
    area: "Seefeld",
    address: "Approx. location: Seefeld district, near the lake promenade, Zurich",
    coordinates: {
      lat: 47.36,
      lng: 8.55
    },
    currency: "CHF",
    priceFrom: 280,
    popularity: 74,
    featured: false,
    maxGuests: 4,
    checkInTime: "15:00",
    checkOutTime: "10:00",
    timeZone: "Europe/Zurich",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (15:00 local time).",
    shortDescription: "Design apartments near Lake Zurich's promenade.",
    description: "Lakeview Residence offers calm, design-led apartments in the leafy Seefeld district. Walk to the lake for a swim in summer, or take the tram into the old town in ten minutes. Each apartment has a kitchen, washing machine and fast Wi-Fi for remote work.",
    amenities: [
      "Free Wi-Fi",
      "Air conditioning",
      "Parking",
      "Family rooms"
    ],
    image: "1573137785546-9d19e4f33f87",
    imageAlt: "Zurich riverside buildings under a white sky",
    gallery: [
      {
        photo: "1564078516393-cf04bd966897",
        alt: "Grey chaise couch beside a window"
      },
      {
        photo: "1586023492125-27b2c045efd7",
        alt: "Yellow padded chair in a living room"
      },
      {
        photo: "1515488764276-beab7607c1e6",
        alt: "City landscape by the water"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000b01",
        name: "City Studio",
        bed: "1 queen bed",
        maxGuests: 2,
        price: 280,
        inventory: 2,
        image: "1586023492125-27b2c045efd7",
        description: "A 35 m² studio with kitchenette and work corner. The whole studio is yours.",
        amenities: [
          "Free Wi-Fi",
          "Air conditioning"
        ]
      },
      {
        _id: "675b00000000000000000b02",
        name: "Lake View Apartment",
        bed: "1 king bed + sofa bed",
        maxGuests: 4,
        price: 410,
        inventory: 1,
        image: "1628592102751-ba83b0314276",
        description: "A 70 m² apartment with a lake-facing balcony.",
        amenities: [
          "Free Wi-Fi",
          "Family rooms",
          "Parking"
        ]
      }
    ]
  },
  {
    _id: "675a0000000000000000000c",
    code: "stay-12",
    name: "Emerald Jungle Villas",
    type: "Villa",
    country: "Indonesia",
    city: "Bali",
    area: "Ubud",
    address: "Approx. location: Ayung river valley, near Ubud, Bali",
    coordinates: {
      lat: -8.5,
      lng: 115.26
    },
    currency: "IDR",
    priceFrom: 4200000,
    popularity: 89,
    featured: true,
    maxGuests: 6,
    checkInTime: "14:00",
    checkOutTime: "12:00",
    timeZone: "Asia/Makassar",
    taxRate: 0.1,
    serviceFeeRate: 0.05,
    cancellationPolicy: "Free cancellation up to 24 hours before check-in (14:00 local time).",
    shortDescription: "Private pool villas in the jungle valleys of Ubud.",
    description: "Emerald Jungle Villas hides above the Ayung river valley, surrounded by rice terraces and rainforest. Every villa has its own pool and open-air living space. Join a morning yoga class, explore Ubud's temples and markets, or book a Balinese massage at the riverside spa.",
    amenities: [
      "Free Wi-Fi",
      "Private pool",
      "Spa",
      "Breakfast",
      "Airport shuttle",
      "Restaurant",
      "Air conditioning"
    ],
    image: "1582268611958-ebfd161ef9cf",
    imageAlt: "Modern villa with glass walls beside a swimming pool",
    gallery: [
      {
        photo: "1555400038-63f5ba517a47",
        alt: "Green rice terraces with palm trees"
      },
      {
        photo: "1537996194471-e657df975ab4",
        alt: "Temple reflected in a calm lake"
      },
      {
        photo: "1613977257365-aaae5a9817ff",
        alt: "White villa with a swimming pool"
      }
    ],
    blockedDates: [],
    rooms: [
      {
        _id: "675b00000000000000000c01",
        name: "One-Bedroom Pool Villa",
        bed: "1 king bed",
        maxGuests: 2,
        price: 4200000,
        inventory: 3,
        image: "1613977257365-aaae5a9817ff",
        description: "A private villa with plunge pool and outdoor bathtub. The whole villa is yours.",
        amenities: [
          "Private pool",
          "Breakfast",
          "Free Wi-Fi"
        ]
      },
      {
        _id: "675b00000000000000000c02",
        name: "Two-Bedroom Valley Villa",
        bed: "2 king beds",
        maxGuests: 4,
        price: 6900000,
        inventory: 2,
        image: "1600596542815-ffad4c1539a9",
        description: "A villa with two pavilions and an infinity pool over the valley.",
        amenities: [
          "Private pool",
          "Family rooms",
          "Breakfast"
        ]
      },
      {
        _id: "675b00000000000000000c03",
        name: "Three-Bedroom Family Estate",
        bed: "3 king beds",
        maxGuests: 6,
        price: 9800000,
        inventory: 1,
        image: "1580587771525-78b9dba3b914",
        description: "A large estate with garden, private chef on request and a 15 m pool.",
        amenities: [
          "Private pool",
          "Family rooms",
          "Airport shuttle"
        ]
      }
    ]
  }
];

const reviews = [
  {
    stay: "675a00000000000000000001",
    author: "Mariam K.",
    rating: 5,
    comment: "The sea view from our balcony was beautiful and breakfast on the terrace was a great start to every day.",
    date: "2026-10-14"
  },
  {
    stay: "675a00000000000000000001",
    author: "Daniel R.",
    rating: 4,
    comment: "Friendly staff and a perfect location on the Corniche. Traffic noise at night on the city side.",
    date: "2026-09-02"
  },
  {
    stay: "675a00000000000000000001",
    author: "Hana S.",
    rating: 5,
    comment: "Spotless rooms and the rooftop pool is lovely at sunset.",
    date: "2026-07-21"
  },
  {
    stay: "675a00000000000000000001",
    author: "Omar F.",
    rating: 4,
    comment: "Good value for Alexandria. Seafood restaurants within walking distance.",
    date: "2026-05-30"
  },
  {
    stay: "675a00000000000000000002",
    author: "Laura M.",
    rating: 5,
    comment: "Waking up to the Nile was unforgettable. The concierge organised a perfect pyramids morning.",
    date: "2026-11-01"
  },
  {
    stay: "675a00000000000000000002",
    author: "Youssef A.",
    rating: 5,
    comment: "Very quiet for central Cairo, and the suite was huge.",
    date: "2026-08-18"
  },
  {
    stay: "675a00000000000000000002",
    author: "Chen W.",
    rating: 4,
    comment: "Excellent restaurant. The gym is small but well equipped.",
    date: "2026-06-09"
  },
  {
    stay: "675a00000000000000000003",
    author: "Sophie L.",
    rating: 5,
    comment: "The house reef is amazing - we saw a turtle on our first snorkel!",
    date: "2026-10-27"
  },
  {
    stay: "675a00000000000000000003",
    author: "Ahmed N.",
    rating: 4,
    comment: "Great for families, the kids loved the lagoon pools. Buffet could have more variety.",
    date: "2026-09-15"
  },
  {
    stay: "675a00000000000000000003",
    author: "Petra V.",
    rating: 4,
    comment: "Calm bay and very helpful dive centre.",
    date: "2026-04-04"
  },
  {
    stay: "675a00000000000000000003",
    author: "James T.",
    rating: 5,
    comment: "Our sea view room had the best sunrise view I have ever seen.",
    date: "2026-02-19"
  },
  {
    stay: "675a00000000000000000004",
    author: "Nour E.",
    rating: 4,
    comment: "Lovely gardens and the beach is right there. Rooms are a little dated.",
    date: "2026-11-11"
  },
  {
    stay: "675a00000000000000000004",
    author: "Marco P.",
    rating: 5,
    comment: "The spa hammam was the highlight of our trip.",
    date: "2026-08-23"
  },
  {
    stay: "675a00000000000000000004",
    author: "Emily J.",
    rating: 4,
    comment: "Easy airport shuttle and very kind staff.",
    date: "2026-03-12"
  },
  {
    stay: "675a00000000000000000005",
    author: "Isabelle D.",
    rating: 5,
    comment: "Charming hotel, and the view of the Eiffel Tower from our room was magical.",
    date: "2026-10-05"
  },
  {
    stay: "675a00000000000000000005",
    author: "Kareem H.",
    rating: 5,
    comment: "Best croissants in Paris at breakfast! Small rooms but beautifully designed.",
    date: "2026-09-19"
  },
  {
    stay: "675a00000000000000000005",
    author: "Anna B.",
    rating: 5,
    comment: "Quiet street, excellent service, perfect location for walking.",
    date: "2026-06-28"
  },
  {
    stay: "675a00000000000000000005",
    author: "Tom G.",
    rating: 4,
    comment: "Lovely stay. The lift is tiny, so pack light.",
    date: "2026-03-03"
  },
  {
    stay: "675a00000000000000000005",
    author: "Salma R.",
    rating: 5,
    comment: "The suite felt like a real Parisian apartment.",
    date: "2026-01-17"
  },
  {
    stay: "675a00000000000000000006",
    author: "Lukas F.",
    rating: 4,
    comment: "Spacious apartment and a five-minute walk to the beach.",
    date: "2026-09-08"
  },
  {
    stay: "675a00000000000000000006",
    author: "Rana M.",
    rating: 5,
    comment: "Kitchen had everything we needed for a two-week family stay.",
    date: "2026-07-14"
  },
  {
    stay: "675a00000000000000000006",
    author: "Giulia C.",
    rating: 4,
    comment: "Bright and clean. Street parking can be difficult.",
    date: "2026-05-02"
  },
  {
    stay: "675a00000000000000000007",
    author: "Fatima Z.",
    rating: 5,
    comment: "Infinity pool with the skyline view is incredible at night.",
    date: "2026-11-20"
  },
  {
    stay: "675a00000000000000000007",
    author: "Michael O.",
    rating: 5,
    comment: "Seamless check-in and great access to the metro.",
    date: "2026-10-02"
  },
  {
    stay: "675a00000000000000000007",
    author: "Priya S.",
    rating: 4,
    comment: "Excellent spa. The restaurant is pricey but very good.",
    date: "2026-07-30"
  },
  {
    stay: "675a00000000000000000007",
    author: "Hassan B.",
    rating: 5,
    comment: "We watched the fountain show from our suite. Highly recommended.",
    date: "2026-04-26"
  },
  {
    stay: "675a00000000000000000008",
    author: "Sara L.",
    rating: 4,
    comment: "Great for a family - two bathrooms made life easy.",
    date: "2026-10-19"
  },
  {
    stay: "675a00000000000000000008",
    author: "Ibrahim K.",
    rating: 4,
    comment: "Comfortable apartment for a business trip, quiet and well located.",
    date: "2026-06-21"
  },
  {
    stay: "675a00000000000000000008",
    author: "Olivia N.",
    rating: 5,
    comment: "Beach across the road and a lovely pool.",
    date: "2026-02-08"
  },
  {
    stay: "675a00000000000000000009",
    author: "Leila A.",
    rating: 5,
    comment: "Paradise. We swam with turtles right from our villa deck.",
    date: "2026-11-03"
  },
  {
    stay: "675a00000000000000000009",
    author: "Ryan C.",
    rating: 5,
    comment: "Perfect honeymoon. The sandbank dinner was unforgettable.",
    date: "2026-08-12"
  },
  {
    stay: "675a00000000000000000009",
    author: "Mei T.",
    rating: 5,
    comment: "Staff remembered our names from the first day.",
    date: "2026-05-25"
  },
  {
    stay: "675a00000000000000000009",
    author: "Karim S.",
    rating: 4,
    comment: "Stunning, although the seaplane transfer depends on the weather.",
    date: "2026-01-30"
  },
  {
    stay: "675a0000000000000000000a",
    author: "Eva K.",
    rating: 5,
    comment: "Waking up to the Jungfrau from bed - wonderful.",
    date: "2026-10-10"
  },
  {
    stay: "675a0000000000000000000a",
    author: "Mostafa E.",
    rating: 4,
    comment: "Cosy lodge and excellent breakfast. Steep walk up from the station.",
    date: "2026-08-04"
  },
  {
    stay: "675a0000000000000000000a",
    author: "Chloe W.",
    rating: 5,
    comment: "The sauna after a day of skiing was perfect.",
    date: "2026-02-14"
  },
  {
    stay: "675a0000000000000000000b",
    author: "Jonas H.",
    rating: 4,
    comment: "Quiet, stylish apartment, close to the lake.",
    date: "2026-09-27"
  },
  {
    stay: "675a0000000000000000000b",
    author: "Aya M.",
    rating: 4,
    comment: "Good base for exploring Zurich. Compact studio.",
    date: "2026-07-07"
  },
  {
    stay: "675a0000000000000000000b",
    author: "Ben S.",
    rating: 5,
    comment: "Fast Wi-Fi - ideal for working remotely for a week.",
    date: "2026-03-19"
  },
  {
    stay: "675a0000000000000000000c",
    author: "Nadia F.",
    rating: 5,
    comment: "Our private pool overlooked the jungle. Pure peace.",
    date: "2026-11-15"
  },
  {
    stay: "675a0000000000000000000c",
    author: "Lucas M.",
    rating: 5,
    comment: "The morning yoga and riverside spa were highlights.",
    date: "2026-09-01"
  },
  {
    stay: "675a0000000000000000000c",
    author: "Ayesha R.",
    rating: 4,
    comment: "Beautiful villa, but expect a few insects - it is the jungle after all.",
    date: "2026-06-16"
  },
  {
    stay: "675a0000000000000000000c",
    author: "Tim D.",
    rating: 5,
    comment: "The staff arranged a great driver for the temples tour.",
    date: "2026-04-11"
  }
];

module.exports = { destinations, stays, reviews };
