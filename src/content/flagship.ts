import { club } from "./club";

/**
 * Upcoming flagship event configuration.
 * Update date, venue, and registrationUrl here once announced.
 */
export const flagshipEvent = {
  slug: "spice-of-bharuch",
  name: "Spice of Bharuch",
  edition: "6.0",
  fullName: "Spice of Bharuch 6.0",
  eyebrow: "Flagship Event",
  status: "Dec 25–27",
  tagline:
    "Three unforgettable days of food, culture, music, and fellowship at the 6th edition of Rotaract Club of Bharuch's signature flagship festival.",
  description:
    "Hosted by the Rotaract Club of Bharuch (RI District 3060), Spice of Bharuch returns for its landmark 6th edition on 25, 26 & 27 December at Dudhara Dairy Ground, Bharuch — bringing together the city's energy, culture, and fellowship under one flagship stage.",
  dateLabel: "25–27 Dec 2026",
  dateShort: "25–27 Dec",
  venueLabel: "Dudhara Dairy Ground, Bharuch",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Dudhara+Dairy+Ground+Bharuch+Gujarat",
  presenter: `${club.name} · RI District ${club.riDistrict}`,
  video:
    "/projects/SOB6.0/AQOYi28cZAM8A_NJGuMGw9Xd6agZWVIlcukrgoBiY2sy4IxA22JTDuWa12HDwMcUsnRMpO02Ft9uGErPyxmnyuL7Tv67mdpdmo0FGQk.mp4",
  updatesUrl: club.socials.instagram,
} as const;
