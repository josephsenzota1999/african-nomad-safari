const stories = [
  [
    "Leo Jenkins",
    "June 2026",
    "My father and I went on a 9-day Safari trip with African Nomad. Our guide, George, was absolutely brilliant. He had an incredible ability to spot animals and possessed vast knowledge of the national parks and wildlife. We saw the Big Five within our first two days in the Serengeti, including a rare black rhino! He even drove us out at 6 am to catch the sunrise feeding of a lioness and her cubs near our camp. Truly a once-in-a-lifetime adventure, exceptionally organized from arrival to departure. Highly recommend this company to anyone!",
    "Google",
  ],
  [
    "Jenna Zanki",
    "May 2026",
    "My honeymoon split between the safari and Zanzibar beaches was completely flawless. Everything was incredibly well organized, smooth, and comfortable. Our guide Makalo was a gem \u2014 extremely knowledgeable and fun to spend 6 days with. The lodges we stayed at exceeded expectations, and the food was delicious. Zanzibar Sunrise at Bandas hotel was a gorgeous beach paradise to finish our trip. We will definitely use Wild African Nomad again when we return with our family!",
    "Google",
  ],
  [
    "Paul Walton",
    "May 2026",
    "We just came back from 2 weeks in Tanzania and Zanzibar. The service from Wild African Nomad Safari was outstanding from first inquiry to departure. Our driver Spear was exceptional. He knew history, animal behaviors, and was an excellent safe driver. The Serengeti Sounds of Silence camp was a huge standout\u2014luxury tents, private decks, and great service. Booking a hot air balloon ride over the Serengeti was worth every single penny. Flawless honeymoon experience!",
    "TripAdvisor",
  ],
  [
    "Nikolay Angelov",
    "Dec 2025",
    "What an adventure! We went to Tanzania on our honeymoon and had such a positive experience! Albert from the office took a personal approach to look into all our requirements and booked us in promptly as per our wishes, adding useful recommendations. Our guide Frank was a brilliant companion\u2014his competence about all species was outstanding. The beach resort in Zanzibar (Fun Beach Resort) was gorgeous with a huge pool. A reliable and highly professional team.",
    "Google",
  ],
];
const journeys = [
  [
    "11 Days Safari &amp; Zanzibar",
    "$2,850",
    "Combine 6 days of exciting wildlife game drives in Serengeti and Ngorongoro with 5 days of absolute relaxation in tropical Zanzibar.",
  ],
  [
    "7 Days Serengeti Safari",
    "$1,690",
    "Discover the massive herds of Tarangire, descend into the Ngorongoro Crater, and track predators across the Serengeti savannah plains.",
  ],
  [
    "9 Days Great Migration",
    "$2,350",
    "A dedicated safari focused on the world-famous Great Wildebeest Migration, with dramatic river crossings and action-packed game drives.",
  ],
  [
    "Climbing Kilimanjaro",
    "$2,290",
    "Stand on Uhuru Peak (5,895m). The Machame route offers great acclimatization, scenic mountain vistas, and ethical porter treatment.",
  ],
  [
    "10 Days Zanzibar Escape",
    "$890",
    "Immerse yourself in history in Stone Town, visit spice plantations, and sink your toes in white sands at Nungwi beach.",
  ],
  [
    "12 Days Southern Wilds",
    "$3,400",
    "For seasoned travelers who want untouched wilderness. Spot rare wild dogs, boat along Nyerere rivers, and explore Ruaha's baobabs.",
  ],
];

// Adventor-style homepage sections
const ideas = [
  [
    "Safari Game Drives",
    34,
    "Track big cats and elephant herds across the Serengeti plains on a private game drive.",
    "tours",
  ],
  [
    "Kilimanjaro Trekking",
    30,
    "Stand on the roof of Africa — choose from six scenic routes to Uhuru Peak.",
    "trek",
  ],
  [
    "Zanzibar Escape",
    36,
    "Unwind on white-sand beaches after your safari, with Stone Town and spice tours.",
    "zanzibar",
  ],
  [
    "Cultural Encounters",
    22,
    "Meet Maasai communities and share stories from the heart of East Africa.",
    "about",
  ],
];
const extras = [
  [
    "Serengeti Balloon Safari",
    "From $550",
    "Aerial Adventure",
    "Float over the migration at dawn, ending with a bush breakfast.",
    29,
  ],
  [
    "Private Bush Dinner",
    "From $90",
    "Dining Under Stars",
    "A lantern-lit dinner in the wilderness, arranged on any safari.",
    23,
  ],
  [
    "Stone Town & Spice Tour",
    "From $45",
    "Zanzibar Experience",
    "History, flavours and bazaars on a private guided day tour.",
    36,
  ],
  [
    "Maasai Village Visit",
    "From $25",
    "Cultural Encounter",
    "Spend a morning with a Maasai community near the parks.",
    22,
  ],
];
const features = [
  [
    "Various Adventures",
    "Safaris, treks, beaches and cultural journeys across Tanzania and Kenya.",
    '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11z"/></svg>',
  ],
  [
    "Trained Guides",
    "Professional local guides with deep wildlife knowledge and fair wages.",
    '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5"/></svg>',
  ],
  [
    "Custom Packages",
    "Every journey is tailored to your dates, pace, interests and budget.",
    '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 7 9 4z"/><path d="M9 4v13M15 7v12.5"/></svg>',
  ],
  [
    "Adventurous Trails",
    "From crater floors to Uhuru Peak — routes for every level of explorer.",
    '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m2 20 6.5-11 4 6.5 3-4.5L22 20H2z"/><circle cx="17" cy="6" r="2"/></svg>',
  ],
  [
    "Family Trips",
    "Private vehicles and family-friendly lodges that suit all ages.",
    '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19L12 3z"/><path d="M12 9v6M9.5 18l2.5-3 2.5 3"/></svg>',
  ],
  [
    "Complete Guide",
    "One dedicated specialist plans your trip from arrival to departure.",
    '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5.5C6 4 8.5 3.5 12 4c3.5-.5 6 0 8 1.5v13c-2-1.5-4.5-2-8-1.5-3.5-.5-6 0-8 1.5v-13z"/><path d="M12 4v13"/></svg>',
  ],
];
const stats = [
  [9, "+", "National Parks"],
  [2, "", "Countries"],
  [4500, "+", "Happy Travellers"],
];
const locations = [
  "Serengeti & Zanzibar, Tanzania",
  "Serengeti National Park, Tanzania",
  "Northern Serengeti, Tanzania",
  "Kilimanjaro, Tanzania",
  "Zanzibar, Tanzania",
  "Nyerere & Ruaha, Tanzania",
];
