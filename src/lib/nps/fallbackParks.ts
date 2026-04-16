import type { Park } from "@/lib/types";

export const fallbackParks: Park[] = [
  {
    id: "yellowstone",
    code: "yell",
    name: "Yellowstone",
    fullName: "Yellowstone National Park",
    description:
      "Geothermal basins, wildlife valleys, waterfalls, and wide-open mountain scenery.",
    states: ["WY", "MT", "ID"],
    latitude: 44.5982,
    longitude: -110.5472,
    imageUrl:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80",
    officialUrl: "https://www.nps.gov/yell/index.htm",
  },
  {
    id: "yosemite",
    code: "yose",
    name: "Yosemite",
    fullName: "Yosemite National Park",
    description:
      "Granite cliffs, waterfalls, giant sequoias, and classic Sierra Nevada trails.",
    states: ["CA"],
    latitude: 37.8651,
    longitude: -119.5383,
    imageUrl:
      "https://images.unsplash.com/photo-1562310503-a918c4c61e38?auto=format&fit=crop&w=1200&q=80",
    officialUrl: "https://www.nps.gov/yose/index.htm",
  },
  {
    id: "grand-canyon",
    code: "grca",
    name: "Grand Canyon",
    fullName: "Grand Canyon National Park",
    description:
      "Layered desert overlooks, rim walks, river views, and deep canyon geology.",
    states: ["AZ"],
    latitude: 36.2679,
    longitude: -112.3535,
    imageUrl:
      "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=1200&q=80",
    officialUrl: "https://www.nps.gov/grca/index.htm",
  },
  {
    id: "zion",
    code: "zion",
    name: "Zion",
    fullName: "Zion National Park",
    description:
      "Sandstone canyons, river corridors, desert overlooks, and iconic hiking routes.",
    states: ["UT"],
    latitude: 37.2982,
    longitude: -113.0263,
    imageUrl:
      "https://images.unsplash.com/photo-1533777324565-a040eb52fac1?auto=format&fit=crop&w=1200&q=80",
    officialUrl: "https://www.nps.gov/zion/index.htm",
  },
  {
    id: "great-smoky-mountains",
    code: "grsm",
    name: "Great Smoky Mountains",
    fullName: "Great Smoky Mountains National Park",
    description:
      "Forested ridges, historic valleys, waterfalls, and some of the East's richest biodiversity.",
    states: ["NC", "TN"],
    latitude: 35.6118,
    longitude: -83.4895,
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    officialUrl: "https://www.nps.gov/grsm/index.htm",
  },
];
