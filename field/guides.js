function getDemoBlogs() {
  return [
    {
      slug: "serengeti-migration",
      title: "Witnessing the Great Wildebeest Migration",
      createdAt: "2024-01-15",
      category: "Safari",
      destinations: "Serengeti, Tanzania",
      intro:
        "Experience one of nature's greatest spectacles as millions of wildebeest cross the Serengeti plains...",
      author: "Safari Guides",
      readTime: 7,
    },
    {
      slug: "zanzibar-escape",
      title: "The Perfect Island Escape - Zanzibar",
      createdAt: "2024-01-10",
      category: "Honeymoon",
      destinations: "Zanzibar",
      intro:
        "Discover the white-sand beaches and cultural treasures of this tropical paradise...",
      author: "Travel Writers",
      readTime: 6,
    },
    {
      slug: "kilimanjaro-guide",
      title: "Climbing Kilimanjaro: The Ultimate Guide",
      createdAt: "2024-01-05",
      category: "Trekking",
      destinations: "Kilimanjaro, Tanzania",
      intro:
        "Everything you need to know about climbing Africa's highest peak...",
      author: "Adventure Team",
      readTime: 8,
    },
    {
      slug: "safari-packing",
      title: "Ultimate Safari Packing List",
      createdAt: "2024-01-02",
      category: "Destination",
      destinations: "Tanzania & Kenya",
      intro:
        "Pack smart for your African safari adventure with our expert packing guide...",
      author: "Destination Experts",
      readTime: 5,
    },
    {
      slug: "ngorongoro-crater",
      title: "Ngorongoro Crater: Nature's Amphitheater",
      createdAt: "2023-12-28",
      category: "Safari",
      destinations: "Ngorongoro Crater, Tanzania",
      intro:
        "Descend into the world's largest intact volcanic crater and discover incredible wildlife...",
      author: "Safari Guides",
      readTime: 6,
    },
    {
      slug: "honeymoon-safari",
      title: "Planning Your Honeymoon Safari",
      createdAt: "2023-12-20",
      category: "Honeymoon",
      destinations: "Tanzania & Zanzibar",
      intro:
        "Create the perfect romantic African adventure with our honeymoon safari guide...",
      author: "Romance Specialists",
      readTime: 8,
    },
  ].map((item, i) => ({
    ...item,
    image: `field/${[19, 36, 30, 32, 8, 26][i]}.webp`,
    content: [
      "Ask your guide where the herds are moving before fixing a camp. In early months the southern plains can be rich with calves. In the north, a river crossing can take hours to develop, or not happen at all. Build in several drives and leave room for a change of direction.",
      "Begin with a walk through Stone Town before the hottest part of the day. Leave time for a spice farm on the way north and stay near Nungwi for unhurried mornings by the sea. Ask your host about the local tides before arranging a boat trip.",
      "Compare routes by the number of days available for acclimatization, not only the distance. Ask your operator about altitude planning and what equipment is supplied. Break in boots before departure and pack layers for wet forest paths and cold summit conditions.",
      "Pack in a soft bag and confirm the baggage allowance for every bush flight. Bring light layers, a warm fleece for dawn drives and a hat. Keep your binoculars, camera batteries, reusable water bottle and sun protection in a small day bag.",
      "Spend a night near the highlands for an early descent. The rim can be cool and misty even when the crater floor is warm. Look across open grassland for grazing herds and check the lake margins for water birds.",
      "Balance the early starts of a private safari with a slower coastal stay. Choose fewer camps to reduce transfers and discuss room locations with your planner. Before booking an island connection, compare flight times against the length of the final game drive.",
    ][i],
  }));
}
