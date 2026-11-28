import {
  HOURS_CONFIG,
  SEASONAL_HOURS_DATA,
  getCurrentSeason,
  getLiveStoreStatus,
  DaySchedule,
  Season,
} from "./hours-config";

export const BUSINESS_INFO = {
  name: "Kelly's Ice Cream",
  legalName: "Kelly's Ice Cream LLC",
  tagline: "Homemade here. Worth the stop.",
  motto: "Serving sundaes and smiles!",
  established: "1990",
  descriptor:
    "Part ice cream destination, part family gathering place, and part gateway to the Delaware River, Water Gap, and Slate Belt.",
  address: {
    street: "3416 S Delaware Dr",
    corridor: "Route 611",
    city: "Mount Bethel",
    state: "PA",
    zip: "18343",
    full: "3416 S Delaware Dr, Mount Bethel, PA 18343",
    neighborhood: "Delaware River Valley / Slate Belt",
  },
  geo: {
    latitude: 40.9087,
    longitude: -75.1278,
  },
  // Official phone matching the circular parlor logo badge
  phone: "570-897-7681",
  phoneFormatted: "(570) 897-7681",
  phoneRaw: "+15708977681",
  alternatePhone: "(570) 243-1673",
  email: "hello@kellysicecream.com",
  directionsUrl:
    "https://maps.google.com/?q=3416+S+Delaware+Dr,+Mount+Bethel,+PA+18343",
  appleMapsUrl:
    "https://maps.apple.com/?q=Kelly's+Ice+Cream&address=3416+S+Delaware+Dr,+Mount+Bethel,+PA+18343",
  wazeUrl:
    "https://waze.com/ul?q=3416+S+Delaware+Dr,+Mount+Bethel,+PA+18343",
  socials: {
    facebook: "https://facebook.com/kellysicecreampa",
    instagram: "https://instagram.com/kellysicecreampa",
  },
  lastMenuUpdate: "October 12, 2026",
  navLinks: [
    { name: "Menu", href: "/menu" },
    { name: "Flavors", href: "/flavors" },
    { name: "Cakes", href: "/cakes" },
    { name: "Visit", href: "/visit" },
    { name: "Explore", href: "/explore" },
    { name: "Our Story", href: "/story" },
  ],
};

export {
  HOURS_CONFIG,
  SEASONAL_HOURS_DATA,
  getCurrentSeason,
  getLiveStoreStatus,
};
export type { DaySchedule, Season };
