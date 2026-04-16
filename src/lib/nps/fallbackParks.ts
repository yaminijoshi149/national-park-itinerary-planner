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
    officialUrl: "https://www.nps.gov/grsm/index.htm",
  },
];
